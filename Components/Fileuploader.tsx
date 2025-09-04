"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone, FileRejection } from 'react-dropzone';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';
import useUpload from '@/hooks/useUpload';
import { useRouter } from 'next/navigation';

interface FileUploaderProps {
  onFileUpload?: (fileId: string) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  onFileUpload
}) => {
  const router = useRouter();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  
  // Use the upload hook
  const { progress, status, fileId, handleUpload } = useUpload();

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      setUploadError(null);

      // Handle rejected files
      if (rejectedFiles.length > 0) {
        const error = rejectedFiles[0].errors[0];
        if (error.code === 'file-too-large') {
          setUploadError('File is too large. Maximum size is 10MB');
        } else if (error.code === 'file-invalid-type') {
          setUploadError('Only PDF files are allowed');
        } else {
          setUploadError('File upload failed');
        }
        return;
      }

      // Handle accepted files
      if (acceptedFiles.length > 0) {
        setUploadedFile(acceptedFiles[0]);
      }
    },
    []
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
  });

  const removeFile = () => {
    setUploadedFile(null);
    setUploadError(null);
  };

  const handleProcessDocument = async () => {
    if (!uploadedFile) return;
    
    try {
      await handleUpload(uploadedFile);
      // Call the callback with the fileId when upload is complete
      if (fileId && onFileUpload) {
        onFileUpload(fileId);
      }
    } catch (uploadError) {
      console.error('Upload failed:', uploadError);
      setUploadError('Upload failed. Please try again.');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Show progress bar when uploading
  const isUploading = status !== null && fileId === null;
  
  useEffect(() => {
    if (fileId) {
      router.push(`/dashboard/files/${fileId}`);
    }
  }, [fileId, router]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
          ${isDragActive && !isDragReject
            ? 'border-blue-400 bg-blue-50'
            : isDragReject
            ? 'border-red-400 bg-red-50'
            : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
          }
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center">
          <div className={`
            w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors
            ${isDragActive && !isDragReject
              ? 'bg-blue-100'
              : isDragReject
              ? 'bg-red-100'
              : 'bg-gray-100'
            }
          `}>
            <Upload className={`
              w-10 h-10 transition-colors
              ${isDragActive && !isDragReject
                ? 'text-blue-600'
                : isDragReject
                ? 'text-red-600'
                : 'text-gray-500'
              }
            `} />
          </div>

          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {isDragActive && !isDragReject
              ? 'Drop your PDF here'
              : isDragReject
              ? 'Invalid file type'
              : 'Upload PDF Document'
            }
          </h3>

          <p className="text-gray-600 mb-4">
            {isDragActive && !isDragReject
              ? 'Release to upload'
              : isDragReject
              ? 'Only PDF files are allowed'
              : 'Drag and drop your PDF file here, or click to browse'
            }
          </p>

          <div className="text-sm text-gray-500">
            <p>Maximum file size: 10MB</p>
            <p>Supported format: PDF only</p>
          </div>

          {!isDragActive && !uploadedFile && (
            <button
              type="button"
              className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium"
            >
              Choose PDF File
            </button>
          )}
        </div>
      </div>

      {/* Error Message */}
      {uploadError && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{uploadError}</p>
        </div>
      )}

      {/* Selected File */}
      {uploadedFile && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-800 mb-3">Selected File</h4>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">{uploadedFile.name}</p>
                <p className="text-sm text-gray-500">{formatFileSize(uploadedFile.size)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
            {fileId ? (
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm text-green-600">Completed</span>
              </div>
            ) : isUploading ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-gray-600">{String(status)}</span>
              </div>
            ) : (
              <span className="text-sm text-gray-500">Ready</span>
            )}

              <button
                onClick={removeFile}
                disabled={isUploading}
                className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          {isUploading && progress !== null && (
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">{progress}% uploaded</p>
            </div>
          )}
        </div>
      )}

      {/* Process Document Button */}
      {uploadedFile && !isUploading && !fileId && (
        <div className="mt-6 text-center">
          <button
            onClick={handleProcessDocument}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all font-medium"
          >
            Process Document
          </button>
        </div>
      )}

      {/* Success Message */}
      {fileId && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="text-green-700">Document uploaded and processed successfully!</p>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
