"use client";

import Link from "next/link";
import { Heart, MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ListingCardProps {
  listing: any;
}

export function ListingCard({ listing }: ListingCardProps) {
  const conditionColors = {
    NEW: "bg-green-100 text-green-800",
    LIKE_NEW: "bg-blue-100 text-blue-800",
    GOOD: "bg-yellow-100 text-yellow-800",
    FAIR: "bg-orange-100 text-orange-800",
  };

  return (
    <Link href={`/marketplace/${listing.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer">
        <div className="relative h-48 bg-gray-200">
          {listing.isFeatured && (
            <div className="absolute top-2 left-2 z-10">
              <span className="px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded">
                FEATURED
              </span>
            </div>
          )}
          {listing.images ? (
            <img
              src={JSON.parse(listing.images)[0]}
              alt={listing.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                conditionColors[listing.condition as keyof typeof conditionColors]
              }`}
            >
              {listing.condition.replace("_", " ")}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {listing.category.name}
            </span>
          </div>
          <h3 className="font-bold text-gray-900 mb-1 truncate">{listing.title}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {listing.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-600">
              ${listing.price.toLocaleString()}
            </span>
            {listing.isNegotiable && (
              <span className="text-xs text-gray-500">Negotiable</span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              <span className="truncate">{listing.location}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              <span>
                {formatDistanceToNow(new Date(listing.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold">
                {listing.seller.name?.[0] || "?"}
              </div>
              <span className="ml-2 text-sm text-gray-700">{listing.seller.name}</span>
            </div>
            <button className="text-gray-400 hover:text-red-500 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

