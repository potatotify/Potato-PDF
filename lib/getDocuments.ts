import { adminDb } from '@/firebaseAdmin';
import { auth } from '@clerk/nextjs/server';

export async function getUserDocuments() {
  const { userId } = await auth();
  
  if (!userId) {
    throw new Error('User not authenticated');
  }

  try {
    const filesCollection = adminDb
      .collection('users')
      .doc(userId)
      .collection('files')
      .orderBy('createdAt', 'desc');
    
    const snapshot = await filesCollection.get();
    
    const documents = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        downloadUrl: data.downloadUrl,
        createdAt: data.createdAt.toDate(),
        size: data.size || null,
      };
    });

    return documents;
  } catch (error) {
    console.error('Error fetching user documents:', error);
    return [];
  }
}
