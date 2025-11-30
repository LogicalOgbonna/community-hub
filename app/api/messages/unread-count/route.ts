import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ count: 0 });
    }

    const userId = (session.user as any).id;

    // Get all conversation IDs where the user is a participant
    const userParticipations = await prisma.conversationParticipant.findMany({
      where: {
        userId: userId,
      },
      select: {
        conversationId: true,
      },
    });

    const conversationIds = userParticipations.map((p) => p.conversationId);

    if (conversationIds.length === 0) {
      return NextResponse.json({ count: 0 });
    }

    // Count unread messages in these conversations
    const unreadCount = await prisma.message.count({
      where: {
        conversationId: {
          in: conversationIds,
        },
        senderId: {
          not: userId,
        },
        isRead: false,
      },
    });

    return NextResponse.json({ count: unreadCount });
  } catch (error) {
    console.error("Error fetching unread count:", error);
    return NextResponse.json({ count: 0 });
  }
}

