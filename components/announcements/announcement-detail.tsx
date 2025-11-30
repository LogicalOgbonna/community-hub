"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { ThumbsUp, MessageSquare, Share2, Bookmark, Pin, Eye, Send } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface AnnouncementDetailProps {
  announcement: any;
}

export function AnnouncementDetail({ announcement }: AnnouncementDetailProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLiked, setIsLiked] = useState(
    announcement.likes.some((like: any) => like.userId === (session?.user as any)?.id)
  );
  const [likeCount, setLikeCount] = useState(announcement.likes.length);

  const handleLike = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    try {
      const response = await fetch(`/api/announcements/${announcement.id}/like`, {
        method: "POST",
      });

      if (response.ok) {
        setIsLiked(!isLiked);
        setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
      }
    } catch (error) {
      console.error("Error liking announcement:", error);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    if (!comment.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/announcements/${announcement.id}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: comment }),
      });

      if (response.ok) {
        setComment("");
        router.refresh();
      }
    } catch (error) {
      console.error("Error posting comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const priorityColors = {
    HIGH: "bg-red-100 text-red-800 border-red-200",
    MEDIUM: "bg-yellow-100 text-yellow-800 border-yellow-200",
    LOW: "bg-green-100 text-green-800 border-green-200",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="p-6">
          {announcement.pinned && (
            <div className="flex items-center text-blue-600 mb-3">
              <Pin className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Pinned Announcement</span>
            </div>
          )}
          
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {announcement.title}
              </h1>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="font-medium">{announcement.author.name}</span>
                <span>•</span>
                <span>
                  {announcement.publishedAt
                    ? formatDistanceToNow(new Date(announcement.publishedAt), {
                        addSuffix: true,
                      })
                    : "Draft"}
                </span>
                <span>•</span>
                <span className="inline-flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {announcement.views} views
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium border ${
                  priorityColors[announcement.priority as keyof typeof priorityColors]
                }`}
              >
                {announcement.priority}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                {announcement.category.name}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isLiked
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <ThumbsUp className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              <span>{likeCount}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
              <Bookmark className="w-5 h-5" />
              Save
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200">
              <Share2 className="w-5 h-5" />
              Share
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 prose max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap">{announcement.content}</p>
        </div>

        {/* Comments Section */}
        <div className="p-6 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <MessageSquare className="w-6 h-6 mr-2" />
            Comments ({announcement.comments.length})
          </h2>

          {/* Comment Form */}
          {session ? (
            <form onSubmit={handleComment} className="mb-6">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={isSubmitting || !comment.trim()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Post
                </button>
              </div>
            </form>
          ) : (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
              <p className="text-blue-700">
                Please{" "}
                <a href="/auth/signin" className="font-medium underline">
                  sign in
                </a>{" "}
                to comment
              </p>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-4">
            {announcement.comments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              announcement.comments.map((comment: any) => (
                <div key={comment.id} className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-medium text-gray-900">
                      {comment.user.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDistanceToNow(new Date(comment.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

