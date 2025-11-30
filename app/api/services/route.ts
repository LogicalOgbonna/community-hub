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

    const userId = (session.user as any).id;
    const {
      businessName,
      description,
      categoryId,
      phone,
      email,
      address,
      workingHours,
      serviceArea,
      pricing,
      credentials,
      portfolio,
    } = await req.json();

    // Validate required fields
    if (!businessName || !description || !categoryId || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify category exists
    const category = await prisma.serviceCategory.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Invalid category" },
        { status: 400 }
      );
    }

    // Create service provider
    const serviceProvider = await prisma.serviceProvider.create({
      data: {
        userId,
        businessName,
        description,
        categoryId,
        phone,
        email: email || null,
        address: address || null,
        workingHours: workingHours || null,
        serviceArea: serviceArea || null,
        pricing: pricing || null,
        credentials: credentials && credentials.length > 0 
          ? JSON.stringify(credentials) 
          : null,
        portfolio: portfolio && portfolio.length > 0 
          ? JSON.stringify(portfolio) 
          : null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        category: true,
      },
    });

    return NextResponse.json(serviceProvider);
  } catch (error) {
    console.error("Error creating service provider:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const serviceProviders = await prisma.serviceProvider.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        category: true,
        reviews: {
          select: {
            rating: true,
          },
        },
        _count: {
          select: {
            reviews: true,
          },
        },
      },
      orderBy: [
        { isFeatured: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    const providersWithRatings = serviceProviders.map((provider) => ({
      ...provider,
      averageRating: provider.reviews.length > 0
        ? provider.reviews.reduce((sum, r) => sum + r.rating, 0) / provider.reviews.length
        : 0,
    }));

    return NextResponse.json(providersWithRatings);
  } catch (error) {
    console.error("Error fetching service providers:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

