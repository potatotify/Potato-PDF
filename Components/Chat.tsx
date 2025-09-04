"use client";
import { FormEvent, useEffect, useRef, useState, useTransition } from "react";
import { Loader2Icon, Send } from "lucide-react";
import { useCollection } from "react-firebase-hooks/firestore";
import { useUser } from "@clerk/nextjs";
import { collection, orderBy, query } from "firebase/firestore";
import { db } from "@/firebase";
import { askQuestion } from "@/actions/askQuestions";
import ChatMessage from "./ChatMessage";

export type Message = {
  id?: string;
  role: "human" | "ai" | "placeholder";
  message: string;
  createdAt: Date;
};

interface ChatProps {
  id: string;
}

function Chat({ id }: ChatProps) {
  const { user } = useUser();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const bottomOfChatRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Real-time Firestore listener for chat messages
  const [snapshot, loading, error] = useCollection(
    user &&
      query(
        collection(db, "users", user?.id, "files", id, "chat"),
        orderBy("createdAt", "asc")
      )
  );

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomOfChatRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Update messages when Firestore data changes
  useEffect(() => {
    if (!snapshot) return;

    const firestoreMessages = snapshot.docs.map((doc) => {
      const { role, message, createdAt } = doc.data();
      return {
        id: doc.id,
        role,
        message,
        createdAt: createdAt.toDate(),
      };
    });

    setMessages((prev) => {
      // If the last message in prev is 'AI is thinking...' and Firestore's last message is not from AI, keep the temp message
      const hasAITemp =
        prev.length > 0 &&
        prev[prev.length - 1].role === "ai" &&
        prev[prev.length - 1].message === "AI is thinking...";
      const lastFirestore = firestoreMessages[firestoreMessages.length - 1];
      const firestoreHasRealAI = lastFirestore && lastFirestore.role === "ai" && lastFirestore.message !== "AI is thinking...";
      if (hasAITemp && !firestoreHasRealAI) {
        return [...firestoreMessages, prev[prev.length - 1]];
      }
      return firestoreMessages;
    });
  }, [snapshot]);

  // Handle error states
  useEffect(() => {
    if (error) {
      console.error("Firestore error:", error);
    }
  }, [error]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const question = input.trim();
    
    if (!question || isPending) return;
    
    // Clear input immediately
    setInput("");

    // Add user message and AI thinking instantly to local state
    setMessages(prev => [
      ...prev,
      {
        id: `temp-user-${Date.now()}`,
        role: "human",
        message: question,
        createdAt: new Date(),
      },
      {
        id: `temp-ai-${Date.now()}`,
        role: "ai",
        message: "AI is thinking...",
        createdAt: new Date(),
      }
    ]);

    startTransition(async () => {
      try {
        await askQuestion(id, question);
        // That's it! Firestore will handle updating with real messages
      } catch (error) {
        console.error("Error:", error);
        // Replace thinking with error
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages.pop(); // Remove thinking message
          newMessages.push({
            id: `temp-error-${Date.now()}`,
            role: "ai",
            message: "Sorry, something went wrong. Please try again.",
            createdAt: new Date(),
          });
          return newMessages;
        });
      }
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages Container */}
      <div className="flex-1 overflow-y-auto p-3 lg:p-4 space-y-4">
        {loading && messages.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <Loader2Icon className="animate-spin h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-gray-500">Loading chat...</span>
          </div>
        ) : (
          <>
            {/* Welcome Message */}
            {messages.length === 0 && (
              <ChatMessage
                key="placeholder"
                message={{
                  role: "ai",
                  message: "Hi! I'm ready to answer questions about your document. What would you like to know? 📄✨",
                  createdAt: new Date(),
                }}
              />
            )}
            
            {/* Chat Messages - SIMPLE! */}
            {messages.map((message, index) => (
              <ChatMessage 
                key={message.id || `message-${index}`} 
                message={message} 
              />
            ))}
            
            {/* Scroll anchor */}
            <div ref={bottomOfChatRef} />
          </>
        )}
      </div>

      {/* Input Form */}
      <div className="border-t bg-white p-3 lg:p-4 flex-shrink-0">
        <form ref={formRef} onSubmit={handleSubmit} className="flex items-end space-x-2">
          <div className="flex-1">
            <textarea
              placeholder="Ask me anything about this document..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  formRef.current?.requestSubmit();
                }
              }}
              disabled={isPending}
              rows={1}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base max-h-32 overflow-y-auto"
              style={{ minHeight: "40px" }}
            />
          </div>
          
          <button
            type="submit"
            disabled={!input.trim() || isPending}
            className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex-shrink-0"
          >
            {isPending ? (
              <Loader2Icon className="animate-spin w-4 h-4 lg:w-5 lg:h-5" />
            ) : (
              <Send className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chat;
