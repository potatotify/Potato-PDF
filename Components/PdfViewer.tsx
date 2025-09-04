"use client";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Document, Page, pdfjs } from "react-pdf";
import { useEffect, useState } from "react";
import { Loader2Icon, RotateCw, ZoomInIcon, ZoomOutIcon, ChevronLeft, ChevronRight } from "lucide-react";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerProps {
  url: string;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ url }) => {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [file, setFile] = useState<Blob | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchFile = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        const file = await response.blob();
        setFile(file);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching PDF:', error);
        setLoading(false);
      }
    };
    
    if (url) {
      fetchFile();
    }
  }, [url]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }): void => {
    setNumPages(numPages);
  };

  return (
    <div className="h-full flex flex-col">
      {/* PDF Controls - Mobile-Responsive Header */}
      <div className="sticky top-0 z-50 bg-gray-100 border-b shadow-sm">
        {/* Mobile Layout */}
        <div className="block lg:hidden p-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <button
                className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={pageNumber === 1}
                onClick={() => {
                  if (pageNumber > 1) {
                    setPageNumber(pageNumber - 1);
                  }
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="text-sm font-medium px-2">
                {pageNumber} / {numPages || 0}
              </span>
              
              <button
                className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={pageNumber === numPages}
                onClick={() => {
                  if (numPages && pageNumber < numPages) {
                    setPageNumber(pageNumber + 1);
                  }
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-1">
              <button
                className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                onClick={() => setRotation((rotation + 90) % 360)}
              >
                <RotateCw className="w-4 h-4" />
              </button>
              
              <button
                className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={scale <= 0.75}
                onClick={() => setScale(scale / 1.2)}
              >
                <ZoomOutIcon className="w-4 h-4" />
              </button>
              
              <button
                className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={scale >= 1.5}
                onClick={() => setScale(scale * 1.2)}
              >
                <ZoomInIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block p-2">
          <div className="max-w-6xl px-2 grid grid-cols-6 gap-2">
            <button
              className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              disabled={pageNumber === 1}
              onClick={() => {
                if (pageNumber > 1) {
                  setPageNumber(pageNumber - 1);
                }
              }}
            >
              Previous
            </button>
            
            <p className="flex items-center justify-center text-sm font-medium">
              {pageNumber} of {numPages || 0}
            </p>
            
            <button
              className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              disabled={pageNumber === numPages}
              onClick={() => {
                if (numPages && pageNumber < numPages) {
                  setPageNumber(pageNumber + 1);
                }
              }}
            >
              Next
            </button>
            
            <button
              className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 flex items-center justify-center"
              onClick={() => setRotation((rotation + 90) % 360)}
            >
              <RotateCw className="w-4 h-4" />
            </button>
            
            <button
              className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={scale >= 1.5}
              onClick={() => setScale(scale * 1.2)}
            >
              <ZoomInIcon className="w-4 h-4" />
            </button>
            
            <button
              className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              disabled={scale <= 0.75}
              onClick={() => setScale(scale / 1.2)}
            >
              <ZoomOutIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* PDF Document Container */}
      <div className="flex-1 overflow-auto">
        <div className="flex flex-col justify-center items-center p-2 lg:p-4">
          {loading || !file ? (
            <div className="flex items-center justify-center h-32 lg:h-64">
              <Loader2Icon className="animate-spin h-12 w-12 lg:h-20 lg:w-20 text-indigo-600" />
            </div>
          ) : (
            <Document
              loading={null}
              file={file}
              rotate={rotation}
              onLoadSuccess={onDocumentLoadSuccess}
              className="overflow-scroll"
            >
              <Page 
                className="shadow-lg max-w-full" 
                scale={scale} 
                pageNumber={pageNumber}
                renderTextLayer={true}
                renderAnnotationLayer={true}
                width={window?.innerWidth < 1024 ? Math.min(window.innerWidth - 32, 600) : undefined}
              />
            </Document>
          )}
        </div>
      </div>
    </div>
  );
};

export default PdfViewer;
