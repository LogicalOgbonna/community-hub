import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  ArrowLeft,
  Calendar,
  DollarSign,
  Briefcase,
} from "lucide-react";

export const dynamic = 'force-dynamic';

async function getServiceProvider(id: string) {
  try {
    const provider = await prisma.serviceProvider.findUnique({
      where: { id },
      include: {
        user: {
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
        appointments: {
          select: {
            id: true,
            date: true,
            status: true,
          },
        },
      },
    });

    if (!provider) {
      return null;
    }

    // Calculate average rating
    const averageRating = provider.reviews.length > 0
      ? provider.reviews.reduce((sum, r) => sum + r.rating, 0) / provider.reviews.length
      : 0;

    return { ...provider, averageRating };
  } catch (error) {
    console.error("Error fetching service provider:", error);
    return null;
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = await getServiceProvider(id);

  if (!provider) {
    notFound();
  }

  const portfolio = provider.portfolio ? JSON.parse(provider.portfolio) : [];
  const credentials = provider.credentials ? JSON.parse(provider.credentials) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/services"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Services Directory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">
                      {provider.businessName}
                    </h1>
                    {provider.isVerified && (
                      <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Verified
                      </span>
                    )}
                    {provider.isFeatured && (
                      <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-sm font-bold rounded-full">
                        FEATURED
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Briefcase className="w-5 h-5" />
                    <span className="text-lg">{provider.category.name}</span>
                  </div>
                  {provider.averageRating > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= Math.round(provider.averageRating)
                                ? "text-yellow-400 fill-current"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-lg font-semibold">
                        {provider.averageRating.toFixed(1)}
                      </span>
                      <span className="text-gray-600">
                        ({provider.reviews.length} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t pt-4">
                <h2 className="text-xl font-bold text-gray-900 mb-3">About</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {provider.description}
                </p>
              </div>
            </div>

            {/* Services & Pricing */}
            {provider.pricing && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <DollarSign className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Services & Pricing
                  </h2>
                </div>
                <p className="text-gray-700 whitespace-pre-line">
                  {provider.pricing}
                </p>
              </div>
            )}

            {/* Credentials */}
            {credentials.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Credentials & Qualifications
                </h2>
                <ul className="space-y-2">
                  {credentials.map((credential: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Portfolio */}
            {portfolio.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Portfolio
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {portfolio.map((image: string, index: number) => (
                    <div
                      key={index}
                      className="aspect-square bg-gray-200 rounded-lg overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={`Portfolio ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Customer Reviews
              </h2>
              {provider.reviews.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No reviews yet. Be the first to review this service!
                </p>
              ) : (
                <div className="space-y-4">
                  {provider.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            {review.user.name?.[0] || "?"}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {review.user.name}
                            </p>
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
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Contact Card */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Phone</p>
                      <a
                        href={`tel:${provider.phone}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {provider.phone}
                      </a>
                    </div>
                  </div>

                  {provider.email && (
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Email</p>
                        <a
                          href={`mailto:${provider.email}`}
                          className="text-blue-600 hover:text-blue-700 font-medium break-all"
                        >
                          {provider.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {provider.address && (
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Address</p>
                        <p className="text-gray-700">{provider.address}</p>
                      </div>
                    </div>
                  )}

                  {provider.workingHours && (
                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Working Hours</p>
                        <p className="text-gray-700 whitespace-pre-line">
                          {provider.workingHours}
                        </p>
                      </div>
                    </div>
                  )}

                  {provider.serviceArea && (
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Service Area</p>
                        <p className="text-gray-700">{provider.serviceArea}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <a
                    href={`tel:${provider.phone}`}
                    className="block w-full py-3 px-4 bg-blue-600 text-white text-center font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Phone className="w-5 h-5 inline mr-2" />
                    Call Now
                  </a>
                  {provider.email && (
                    <a
                      href={`mailto:${provider.email}`}
                      className="block w-full py-3 px-4 border border-blue-600 text-blue-600 text-center font-medium rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <Mail className="w-5 h-5 inline mr-2" />
                      Send Email
                    </a>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Views</span>
                    <span className="font-semibold text-gray-900">
                      {provider.views}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Reviews</span>
                    <span className="font-semibold text-gray-900">
                      {provider.reviews.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Member Since</span>
                    <span className="font-semibold text-gray-900">
                      {new Date(provider.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

