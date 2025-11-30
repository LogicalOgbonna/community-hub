import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AnnouncementDetail } from "@/components/announcements/announcement-detail";

export const dynamic = 'force-dynamic';

async function getAnnouncement(id: string) {
  const announcement = await prisma.announcement.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
        }
      },
      category: true,
      comments: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      },
      likes: {
        select: {
          userId: true
        }
      }
    }
  });

  if (!announcement) {
    return null;
  }

  // Increment view count
  await prisma.announcement.update({
    where: { id },
    data: { views: { increment: 1 } }
  });

  return announcement;
}

export default async function AnnouncementDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const announcement = await getAnnouncement(id);

  if (!announcement) {
    notFound();
  }

  return <AnnouncementDetail announcement={announcement} />;
}

