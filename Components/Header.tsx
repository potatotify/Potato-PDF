"use client";
import React from 'react'
import Link from 'next/link'
import { UserButton, useUser, SignInButton } from '@clerk/nextjs'
import { FileText, Menu, X, FolderOpen, Upload } from 'lucide-react'
import { useState } from 'react'

function Header() {
  const { isSignedIn, user } = useUser()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-blue-100/50 sticky top-0 z-100">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">Potato-PDF</h1>
          </Link>

          {/* Desktop Navigation - Only show if signed in */}
          {isSignedIn && (
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                href="/dashboard" 
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
              <Link 
                href="/dashboard/upload" 
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </Link>
            </nav>
          )}

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isSignedIn ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">
                  Welcome, {user?.firstName || user?.emailAddresses[0]?.emailAddress}
                </span>
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8"
                    }
                  }}
                />
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <SignInButton mode="modal">
                  <button className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                    Sign In
                  </button>
                </SignInButton>
                <SignInButton mode="modal">
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium">
                    Get Started
                  </button>
                </SignInButton>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-100/50">
            <nav className="flex flex-col space-y-4">
              {/* Mobile Navigation Links - Only show if signed in */}
              {isSignedIn && (
                <>
                  <Link 
                    href="/dashboard" 
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors font-medium py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                  <Link 
                    href="dashboard/upload" 
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors font-medium py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload</span>
                  </Link>
                </>
              )}
              
              {/* Mobile Auth Section */}
              <div className={`${isSignedIn ? 'pt-4 border-t border-blue-100/50' : ''}`}>
                {isSignedIn ? (
                  <div className="flex items-center space-x-3">
                    <UserButton 
                      appearance={{
                        elements: {
                          avatarBox: "w-8 h-8"
                        }
                      }}
                    />
                    <span className="text-sm text-gray-600">
                      {user?.firstName || user?.emailAddresses[0]?.emailAddress}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <SignInButton mode="modal">
                      <button className="text-left text-gray-600 hover:text-blue-600 transition-colors font-medium py-2">
                        Sign In
                      </button>
                    </SignInButton>
                    <SignInButton mode="modal">
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-medium text-center">
                        Get Started
                      </button>
                    </SignInButton>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
