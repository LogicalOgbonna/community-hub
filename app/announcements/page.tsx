import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { AnnouncementsList } from "@/components/announcements/announcements-list";

export const dynamic = 'force-dynamic';

async function getAnnouncements() {
  const announcements = await prisma.announcement.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { expiresAt: null },
        { expiresAt: { gte: new Date() } }
      ]
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
        }
      },
      category: true,
      _count: {
        select: {
          comments: true,
          likes: true,
        }
      }
    },
    orderBy: [
      { pinned: 'desc' },
      { publishedAt: 'desc' }
    ]
  });

  return announcements;
}

async function getCategories() {
  const categories = await prisma.announcementCategory.findMany({
    orderBy: { displayOrder: 'asc' }
  });
  return categories;
}

export default async function AnnouncementsPage() {
  const [announcements, categories] = await Promise.all([
    getAnnouncements(),
    getCategories()
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Community Announcements</h1>
          <p className="mt-2 text-gray-600">Stay updated with the latest news and information</p>
        </div>
        <Link
          href="/announcements/create"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Announcement
        </Link>
      </div>

      <AnnouncementsList announcements={announcements} categories={categories} />
    </div>
  );
}

