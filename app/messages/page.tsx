"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { MessageSquare, Search, Plus, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function MessagesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [conversations, setConversations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    } else if (status === "authenticated") {
      fetchConversations();
      // Poll for new messages every 5 seconds
      const interval = setInterval(fetchConversations, 5000);
      return () => clearInterval(interval);
    }
  }, [status, router]);

  const fetchConversations = async () => {
    try {
      const response = await fetch("/api/messages/conversations");
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="mt-2 text-gray-600">Connect with community members</p>
        </div>
        <button
          onClick={() => router.push("/messages/new")}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Message
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="divide-y">
          {conversations.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 text-lg mb-2">No conversations yet</p>
              <p className="text-gray-400 mb-4">Start a conversation with someone!</p>
              <button
                onClick={() => router.push("/messages/new")}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-5 h-5 mr-2" />
                New Message
              </button>
            </div>
          ) : (
            <>
              {conversations.filter((conv: any) =>
                searchTerm === "" ||
                conv.otherParticipant?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                conv.otherParticipant?.email?.toLowerCase().includes(searchTerm.toLowerCase())
              ).length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No conversations found</p>
                  <p className="text-gray-400">Try a different search term</p>
                </div>
              ) : (
            conversations
              .filter((conv: any) =>
                searchTerm === "" ||
                conv.otherParticipant?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                conv.otherParticipant?.email?.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((conv: any) => (
                <button
                  key={conv.id}
                  onClick={() => router.push(`/messages/${conv.id}`)}
                  className="w-full p-4 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center flex-1 min-w-0">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                        {conv.otherParticipant?.name?.[0] || conv.otherParticipant?.email?.[0] || "?"}
                      </div>
                      <div className="ml-4 flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {conv.otherParticipant?.name || "Unknown User"}
                          </p>
                          {conv.lastMessage && (
                            <p className="text-xs text-gray-500 ml-2 flex-shrink-0">
                              {formatDistanceToNow(new Date(conv.lastMessage.createdAt), {
                                addSuffix: true,
                              })}
                            </p>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 truncate">
                          {conv.lastMessage ? (
                            <>
                              <span className="font-medium">
                                {conv.lastMessage.sender.name}:
                              </span>{" "}
                              {conv.lastMessage.content}
                            </>
                          ) : (
                            "No messages yet"
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

