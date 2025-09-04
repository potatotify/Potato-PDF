"use client";

import { MessageCircle, FileText, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Potato-PDF</h1>
          </div>
          <Link href={"/dashboard"} className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all">
            Try Now
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-5">
        <div className="text-center mb-10">
          <h2 className="text-6xl font-bold text-gray-800 mb-6">
            Chat with Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">PDFs</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Upload any PDF document and start asking questions. Get instant answers 
            from your documents with AI-powered conversations.
          </p>
          <div className="flex justify-center">
            <Link href="/dashboard" className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-semibold text-lg flex items-center space-x-2 shadow-lg hover:shadow-xl">
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-lg transition-all border border-blue-100/50">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Easy Upload</h3>
            <p className="text-gray-600">
              Simply drag and drop your PDF or click to upload. 
              Supports documents up to 50MB.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-lg transition-all border border-blue-100/50">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Smart Chat</h3>
            <p className="text-gray-600">
              Ask questions in natural language and get accurate answers 
              from your document content.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-lg transition-all border border-blue-100/50">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Instant Results</h3>
            <p className="text-gray-600">
              Get immediate responses powered by advanced AI. 
              No waiting, no complexity.
            </p>
          </div>
        </div>

        {/* Demo Preview */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-10 max-w-4xl mx-auto border border-blue-100/50">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            See It In Action
          </h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100/50">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                    Q
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 text-lg">
                      {`"What are the main conclusions of this research paper?"`}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-5 border border-indigo-100/50">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    A
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 text-lg">
                      {`"Based on the document, the main conclusions are: 1) The proposed method shows 15% improvement in accuracy..."`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="w-40 h-52 bg-gradient-to-b from-blue-50 via-white to-indigo-50 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg border border-blue-100/50">
                <FileText className="w-20 h-20 text-blue-400" />
              </div>
              <p className="text-gray-600 text-lg font-medium">Your PDF Document</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-6 pb-12">
        <div className="text-center text-gray-500">
          <p>&copy; 2025 Potato-PDF. Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}
