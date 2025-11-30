import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, content, categoryId, priority, status, publishedAt } = await req.json();
    const userId = (session.user as any).id;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    // Ensure category exists or create a default one
    let finalCategoryId = categoryId;
    if (!categoryId || categoryId === "general" || categoryId === "events" || categoryId === "health" || categoryId === "education" || categoryId === "development") {
      // Create or get default categories
      const categoryName = categoryId === "events" ? "Community Events" :
                          categoryId === "health" ? "Public Health" :
                          categoryId === "education" ? "Education" :
                          categoryId === "development" ? "Development Projects" :
                          "General News";
      
      let category = await prisma.announcementCategory.findFirst({
        where: { name: categoryName }
      });

      if (!category) {
        category = await prisma.announcementCategory.create({
          data: {
            name: categoryName,
            description: `${categoryName} related announcements`,
          }
        });
      }
      finalCategoryId = category.id;
    }

    const announcement = await prisma.announcement.create({
      data: {
        title,
        content,
        categoryId: finalCategoryId,
        priority: priority || "MEDIUM",
        status: status || "PUBLISHED",
        publishedAt: publishedAt ? new Date(publishedAt) : null,
        authorId: userId,
      },
    });

    return NextResponse.json(announcement, { status: 201 });
  } catch (error) {
    console.error("Error creating announcement:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("categoryId");
    const search = searchParams.get("search");

    const where: any = {
      status: "PUBLISHED",
      OR: [
        { expiresAt: null },
        { expiresAt: { gte: new Date() } }
      ]
    };

    if (categoryId && categoryId !== "all") {
      where.categoryId = categoryId;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ];
    }

    const announcements = await prisma.announcement.findMany({
      where,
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

    return NextResponse.json(announcements);
  } catch (error) {
    console.error("Error fetching announcements:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

