"use server";

import { adminDb } from "@/firebaseAdmin";
import { auth } from "@clerk/nextjs/server";
import { getStorage } from "firebase-admin/storage";
import { revalidatePath } from "next/cache";

export async function deleteDocument(docId: string) {
  const { userId } = await auth();
  
  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    // Get document data first to get the file path/URL
    const docRef = adminDb
      .collection("users")
      .doc(userId)
      .collection("files")
      .doc(docId);

    const doc = await docRef.get();
    
    if (!doc.exists) {
      throw new Error("Document not found");
    }

    const docData = doc.data();
    
    // Delete from Firestore
    await docRef.delete();

    

    // Also delete chat history for this document
    const chatRef = adminDb
      .collection("users")
      .doc(userId)
      .collection("files")
      .doc(docId)
      .collection("chat");

    const chatSnapshot = await chatRef.get();
    const batch = adminDb.batch();

    chatSnapshot.docs.forEach((chatDoc) => {
      batch.delete(chatDoc.ref);
    });

    if (!chatSnapshot.empty) {
      await batch.commit();
      console.log('Chat history deleted');
    }

    // Revalidate the dashboard page to reflect changes
    revalidatePath('/dashboard');

    return { success: true, message: "Document deleted successfully" };

  } catch (error) {
    console.error("Error deleting document:", error);
    return { 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to delete document" 
    };
  }
}
