import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Heart,
  MapPin,
  Clock,
  ArrowLeft,
  Tag,
  Package,
  DollarSign,
  User,
  Share2,
  Star,
  MessageSquare,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const dynamic = 'force-dynamic';

async function getListing(id: string) {
  try {
    const listing = await prisma.listing.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            phone: true,
          },
        },
        category: true,
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        offers: {
          include: {
            buyer: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        _count: {
          select: {
            favorites: true,
          },
        },
      },
    });

    return listing;
  } catch (error) {
    console.error("Error fetching listing:", error);
    return null;
  }
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) {
    notFound();
  }

  const images = listing.images ? JSON.parse(listing.images) : [];
  const conditionColors = {
    NEW: "bg-green-100 text-green-800",
    LIKE_NEW: "bg-blue-100 text-blue-800",
    GOOD: "bg-yellow-100 text-yellow-800",
    FAIR: "bg-orange-100 text-orange-800",
  };

  const averageRating = listing.reviews.length > 0
    ? listing.reviews.reduce((sum, r) => sum + r.rating, 0) / listing.reviews.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/marketplace"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {images.length > 0 ? (
                <div className="aspect-video bg-gray-200">
                  <img
                    src={images[0]}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <Package className="w-24 h-24 text-gray-400" />
                </div>
              )}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-4">
                  {images.slice(1, 5).map((image: string, index: number) => (
                    <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={image}
                        alt={`${listing.title} ${index + 2}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Listing Details */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    {listing.isFeatured && (
                      <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                        FEATURED
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      conditionColors[listing.condition as keyof typeof conditionColors]
                    }`}>
                      {listing.condition.replace("_", " ")}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                      {listing.category.name}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {listing.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {listing.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {formatDistanceToNow(new Date(listing.createdAt), { addSuffix: true })}
                    </div>
                    <div className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {listing._count.favorites} favorites
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-b py-6 my-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-blue-600">
                    ${listing.price.toLocaleString()}
                  </span>
                  {listing.isNegotiable && (
                    <span className="text-sm text-gray-500">(Negotiable)</span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Package className="w-4 h-4 mr-1" />
                    Quantity: {listing.quantity}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Tag className="w-4 h-4 mr-1" />
                    {listing.status}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              </div>
            </div>

            {/* Reviews */}
            {listing.reviews.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Reviews</h2>
                  {averageRating > 0 && (
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="font-semibold">{averageRating.toFixed(1)}</span>
                      <span className="text-gray-500">({listing.reviews.length})</span>
                    </div>
                  )}
                </div>
                <div className="space-y-4">
                  {listing.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            {review.user.name?.[0] || "?"}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{review.user.name}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-gray-700 ml-13">{review.comment}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Seller Card */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Seller Information</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {listing.seller.name?.[0] || "?"}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{listing.seller.name}</p>
                    <p className="text-sm text-gray-500">Member</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {listing.seller.phone && (
                    <div className="flex items-center text-sm">
                      <span className="text-gray-600">Phone: </span>
                      <a
                        href={`tel:${listing.seller.phone}`}
                        className="ml-2 text-blue-600 hover:text-blue-700"
                      >
                        {listing.seller.phone}
                      </a>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <a
                    href={`tel:${listing.seller.phone || ''}`}
                    className="block w-full py-3 px-4 bg-blue-600 text-white text-center font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5 inline mr-2" />
                    Contact Seller
                  </a>
                  {listing.isNegotiable && (
                    <button className="block w-full py-3 px-4 border border-blue-600 text-blue-600 text-center font-medium rounded-lg hover:bg-blue-50 transition-colors">
                      <DollarSign className="w-5 h-5 inline mr-2" />
                      Make Offer
                    </button>
                  )}
                  <button className="block w-full py-3 px-4 border border-gray-300 text-gray-700 text-center font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <Heart className="w-5 h-5 inline mr-2" />
                    Add to Favorites
                  </button>
                  <button className="block w-full py-3 px-4 border border-gray-300 text-gray-700 text-center font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <Share2 className="w-5 h-5 inline mr-2" />
                    Share
                  </button>
                </div>
              </div>

              {/* Safety Tips */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-bold text-yellow-900 mb-2">Safety Tips</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Meet in a safe, public location</li>
                  <li>• Check the item before you buy</li>
                  <li>• Pay only after collecting item</li>
                  <li>• Beware of unrealistic offers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

