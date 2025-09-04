"use client";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import { BotIcon, Loader2Icon, User } from "lucide-react";
import Markdown from "react-markdown";
import { Message } from "./Chat";
import { useState } from "react";

interface ChatMessageProps {
  message: Message;
}

function ChatMessage({ message }: ChatMessageProps) {
  const isHuman = message.role === "human";
  const { user } = useUser();
  const isThinking = message.message === "AI is thinking...";
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`flex mb-6 ${isHuman ? "justify-end" : "justify-start"}`}>
      <div className={`flex max-w-[85%] lg:max-w-[80%] ${isHuman ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${isHuman ? "ml-3" : "mr-3"}`}>
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden">
            {isHuman ? (
              user?.imageUrl && !imageError ? (
                <Image
                  src={user.imageUrl}
                  alt="Profile Picture"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover rounded-full"
                  onError={() => setImageError(true)}
                  unoptimized
                />
              ) : (
                <div className="w-full h-full bg-indigo-600 flex items-center justify-center rounded-full">
                  {user?.firstName ? (
                    <span className="text-white font-medium text-sm lg:text-base">
                      {user.firstName.charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <User className="text-white w-5 h-5 lg:w-6 lg:h-6" />
                  )}
                </div>
              )
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center rounded-full">
                <BotIcon className="text-white w-5 h-5 lg:w-6 lg:h-6" />
              </div>
            )}
          </div>
        </div>

        {/* Message Content */}
        <div className="flex flex-col">
          {/* Message Bubble */}
          <div className={`px-4 py-3 rounded-2xl ${
            isHuman
              ? "bg-indigo-600 text-white rounded-tr-md"
              : "bg-white border border-gray-200 text-gray-800 rounded-tl-md shadow-sm"
          }`}>
            {isThinking ? (
              <div className="flex items-center space-x-3">
                <Loader2Icon className="animate-spin w-4 h-4 text-indigo-600" />
                <span className="text-sm text-gray-600">AI is thinking...</span>
              </div>
            ) : (
              <div className={`prose prose-sm lg:prose-base max-w-none ${
                isHuman 
                  ? "prose-invert prose-p:text-white prose-strong:text-white prose-code:text-gray-200 prose-code:bg-indigo-500/20" 
                  : "prose-gray prose-p:text-gray-800 prose-strong:text-gray-900 prose-code:bg-gray-100"
              }`}>
                <Markdown
                  components={{
                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                    code: ({ children, className }) => {
                      const isInline = !className;
                      if (isInline) {
                        return (
                          <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                            isHuman 
                              ? "bg-indigo-500/20 text-gray-100" 
                              : "bg-gray-100 text-gray-800"
                          }`}>
                            {children}
                          </code>
                        );
                      }
                      return (
                        <pre className={`p-3 rounded-lg overflow-x-auto ${
                          isHuman 
                            ? "bg-indigo-500/20" 
                            : "bg-gray-100"
                        }`}>
                          <code className="text-xs font-mono">{children}</code>
                        </pre>
                      );
                    },
                    ul: ({ children }) => <ul className="list-disc list-inside space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside space-y-1">{children}</ol>,
                    li: ({ children }) => <li className="text-sm">{children}</li>,
                    h1: ({ children }) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-base font-bold mb-2">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-sm font-bold mb-1">{children}</h3>,
                    blockquote: ({ children }) => (
                      <blockquote className={`border-l-4 pl-3 py-1 ${
                        isHuman 
                          ? "border-indigo-300 bg-indigo-500/10" 
                          : "border-gray-300 bg-gray-50"
                      }`}>
                        {children}
                      </blockquote>
                    ),
                  }}
                >
                  {message.message}
                </Markdown>
              </div>
            )}
          </div>
          
          {/* Timestamp */}
          <div className={`text-xs text-gray-400 mt-1 ${isHuman ? "text-right" : "text-left"}`}>
            {message.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
