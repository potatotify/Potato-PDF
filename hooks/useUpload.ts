"use client";

import { db } from "@/firebase";
import { useUser } from "@clerk/nextjs";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { upload } from '@vercel/blob/client';
import { generateEmbeddings } from "@/actions/generateEmbeddings";


export enum StatusText {
  UPLOADING = "Uploading file...",
  SAVING = "Saving file to database...",
  GENERATING = "Generating AI Embeddings, This will only take a few seconds...",
  COMPLETED = "Upload completed successfully",
}

export type Status = StatusText[keyof StatusText];

function useUpload() {
  const [progress, setProgress] = useState<number>(0);
  const [fileId, setFileId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const { user } = useUser();
  const router = useRouter();

  const handleUpload = async (file: File) => {
    if (!file || !user) return;

    const fileIdToUploadTo = uuidv4();
    
    try {
      setStatus(StatusText.UPLOADING);
      setProgress(0);

      // Upload to Vercel Blob with progress tracking
      const blob = await upload(`${user.id}/${fileIdToUploadTo}/${file.name}`, file, {
        access: 'public',
        handleUploadUrl: '/api/upload-url',
        onUploadProgress: ({ percentage }) => {
          // Map upload progress to 0-90% of total progress
          const uploadProgress = Math.floor(percentage * 0.9);
          setProgress(uploadProgress);
        },
      });

      // Upload completed, now saving metadata
      setStatus(StatusText.SAVING);
      setProgress(90); // Show 90% when starting Firestore save

      // Save metadata to Firestore
      await setDoc(doc(db, "users", user.id, "files", fileIdToUploadTo), {
        name: file.name,
        size: file.size,
        type: file.type,
        downloadUrl: blob.url,
        pathname: blob.pathname,
        createdAt: new Date(),
      });

      // Metadata saved, now generating embeddings
      setStatus(StatusText.GENERATING);
      setProgress(95);

      // Simulate embedding generation delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      await generateEmbeddings(fileIdToUploadTo);

      // Everything completed
      setStatus(StatusText.COMPLETED);
      setProgress(100);
      setFileId(fileIdToUploadTo);

    } catch (error) {
      console.error('Upload error:', error);
      setStatus(null);
      setProgress(0);
      // You might want to add error status here
    }
  };

  return { progress, status, fileId, handleUpload };
}

export default useUpload;
