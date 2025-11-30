"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { MessageSquare, ThumbsUp, Pin, Eye } from "lucide-react";

interface AnnouncementCardProps {
  announcement: any;
}

export function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const priorityColors = {
    HIGH: "bg-red-100 text-red-800 border-red-200",
    MEDIUM: "bg-yellow-100 text-yellow-800 border-yellow-200",
    LOW: "bg-green-100 text-green-800 border-green-200",
  };

  return (
    <Link href={`/announcements/${announcement.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 cursor-pointer mb-2.5">
        {announcement.pinned && (
          <div className="flex items-center text-blue-600 mb-2">
            <Pin className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">Pinned</span>
          </div>
        )}
        
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {announcement.title}
            </h2>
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

        <p className="text-gray-700 mb-4 line-clamp-3">{announcement.content}</p>

        <div className="flex items-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center">
            <ThumbsUp className="w-4 h-4 mr-1" />
            <span>{announcement._count.likes} likes</span>
          </div>
          <div className="flex items-center">
            <MessageSquare className="w-4 h-4 mr-1" />
            <span>{announcement._count.comments} comments</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

