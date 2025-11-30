import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
      return NextResponse.json([]);
    }

    // Get all conversations with their participants and messages
    const conversations = await prisma.conversation.findMany({
      where: {
        id: {
          in: conversationIds,
        },
      },
      include: {
        participants: true,
        messages: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
          include: {
            sender: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    // Get user details for all participants
    const allParticipantUserIds = [
      ...new Set(
        conversations.flatMap((conv) =>
          conv.participants.map((p) => p.userId)
        )
      ),
    ];

    const users = await prisma.user.findMany({
      where: {
        id: {
          in: allParticipantUserIds,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
      },
    });

    const userMap = users.reduce((acc: any, user) => {
      acc[user.id] = user;
      return acc;
    }, {});

    // Transform conversations to include the other participant and last message
    const transformedConversations = conversations.map((conv) => {
      const otherParticipantRecord = conv.participants.find(
        (p) => p.userId !== userId
      );
      const otherParticipant = otherParticipantRecord
        ? userMap[otherParticipantRecord.userId]
        : null;
      const lastMessage = conv.messages[0] || null;

      return {
        id: conv.id,
        otherParticipant,
        lastMessage,
        updatedAt: conv.updatedAt,
      };
    });

    return NextResponse.json(transformedConversations);
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentUserId = (session.user as any).id;
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    if (userId === currentUserId) {
      return NextResponse.json(
        { error: "Cannot start a conversation with yourself" },
        { status: 400 }
      );
    }

    // Check if conversation already exists between these two users
    // Find conversations where both users are participants
    const existingParticipants = await prisma.conversationParticipant.findMany({
      where: {
        OR: [
          { userId: currentUserId },
          { userId: userId },
        ],
      },
      select: {
        conversationId: true,
        userId: true,
      },
    });

    // Group by conversationId and check if both users are in the same conversation
    const conversationCounts = existingParticipants.reduce((acc: any, p) => {
      if (!acc[p.conversationId]) {
        acc[p.conversationId] = new Set();
      }
      acc[p.conversationId].add(p.userId);
      return acc;
    }, {});

    const existingConversationId = Object.keys(conversationCounts).find(
      (convId) =>
        conversationCounts[convId].has(currentUserId) &&
        conversationCounts[convId].has(userId)
    );

    if (existingConversationId) {
      const existingConversation = await prisma.conversation.findUnique({
        where: { id: existingConversationId },
      });
      return NextResponse.json(existingConversation);
    }

    // Create new conversation
    const conversation = await prisma.conversation.create({
      data: {
        type: "DIRECT",
      },
    });

    // Create participants
    await prisma.conversationParticipant.createMany({
      data: [
        {
          conversationId: conversation.id,
          userId: currentUserId,
        },
        {
          conversationId: conversation.id,
          userId: userId,
        },
      ],
    });

    return NextResponse.json(conversation);
  } catch (error) {
    console.error("Error creating conversation:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
