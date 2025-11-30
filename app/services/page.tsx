import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ServicesList } from "@/components/services/services-list";

export const dynamic = 'force-dynamic';

async function getServiceProviders() {
  const providers = await prisma.serviceProvider.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: true,
        }
      },
      category: true,
      reviews: {
        select: {
          rating: true,
        }
      },
      _count: {
        select: {
          reviews: true,
        }
      }
    },
    orderBy: [
      { isFeatured: 'desc' },
      { createdAt: 'desc' }
    ],
    take: 50,
  });

  return providers.map(provider => ({
    ...provider,
    averageRating: provider.reviews.length > 0
      ? provider.reviews.reduce((sum, r) => sum + r.rating, 0) / provider.reviews.length
      : 0,
  }));
}

async function getCategories() {
  const categories = await prisma.serviceCategory.findMany({
    orderBy: { displayOrder: 'asc' }
  });
  return categories;
}

export default async function ServicesPage() {
  const [providers, categories] = await Promise.all([
    getServiceProviders(),
    getCategories()
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Services Directory</h1>
          <p className="mt-2 text-gray-600">Find trusted service providers in your community</p>
        </div>
        <Link
          href="/services/create"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Service
        </Link>
      </div>

      <ServicesList providers={providers} categories={categories} />
    </div>
  );
}

