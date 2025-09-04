import { adminDb } from '@/firebaseAdmin';
import { auth } from '@clerk/nextjs/server';
import React from 'react';
import PdfViewer from '@/Components/PdfViewer';
import Chat from '@/Components/Chat';

async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>; // Updated type to reflect Promise
}) {
  const { id } = await params;
  const { userId } = await auth();

  if (!userId) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center">Please log in to access this page.</div>
      </div>
    );
  }

  const ref = await adminDb
    .collection("users")
    .doc(userId)
    .collection("files")
    .doc(id)
    .get();

  const url = ref.data()?.downloadUrl;

  if (!ref.exists || !url) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center">Document not found or no URL available.</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row">
        
      {/* PDF Viewer Section */}
      <div className="flex-1 bg-gray-50 min-h-0">
        <PdfViewer url={url} />
      </div>

      {/* Chat Section */}
      <div className="w-full lg:w-1/3 bg-white border-t lg:border-t-0 lg:border-l border-gray-300 flex flex-col h-1/2 lg:h-full">
        <div className="p-3 lg:p-4 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-base lg:text-lg font-semibold">Chat with PDF</h2>
        </div>
        <div className="flex-1 min-h-0">
          <Chat id={id} />
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
