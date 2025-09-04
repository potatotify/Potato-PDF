import Link from 'next/link';
import { Upload, FileText, Plus } from 'lucide-react';
import DocumentCard from '@/Components/DocumentCard';
import { getUserDocuments } from '@/lib/getDocuments';

export default async function Dashboard() {
  // Fetch documents on the server side
  const documents = await getUserDocuments();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="container mx-auto max-w-6xl">
        
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Dashboard</h1>
          <p className="text-gray-600 text-lg">Upload and manage your PDF documents</p>
        </div>

        {/* Upload Section */}
        <div className="mb-12">
          <Link href="/dashboard/upload" className="block">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50 p-12 text-center group cursor-pointer">
              <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform">
                <Upload className="w-16 h-16 text-blue-600 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                Upload New Document
              </h2>
              <p className="text-gray-600 text-lg">
                Click here to upload a PDF and start chatting with it
              </p>
              <div className="mt-6">
                <span className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg group-hover:from-blue-600 group-hover:to-indigo-700 transition-all">
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">Add Document</span>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* My Documents Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-blue-100/50 p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">My Documents</h2>
            </div>
            
            {documents.length > 0 && (
              <div className="text-sm text-gray-500">
                {documents.length} document{documents.length !== 1 ? 's' : ''}
              </div>
            )}
          </div>

          {/* Documents Grid or Empty State */}
          {documents.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-3">No documents yet</h3>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                Upload your first PDF document to get started with AI-powered conversations
              </p>
              <Link 
                href="/dashboard/upload"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all"
              >
                <Upload className="w-5 h-5" />
                <span>Upload First Document</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
