"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Star } from "lucide-react";

interface ServicesListProps {
  providers: any[];
  categories: any[];
}

export function ServicesList({ providers, categories }: ServicesListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      // Filter by search term
      const matchesSearch =
        searchTerm === "" ||
        provider.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.category.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Filter by category
      const matchesCategory =
        selectedCategory === "all" || provider.categoryId === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [providers, searchTerm, selectedCategory]);

  return (
    <>
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProviders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">
            {searchTerm || selectedCategory !== "all"
              ? "No service providers match your filters"
              : "No service providers yet"}
          </p>
          <p className="text-gray-400 mt-2">
            {searchTerm || selectedCategory !== "all"
              ? "Try adjusting your search or filters"
              : "Be the first to register your services!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map((provider) => (
            <Link
              key={provider.id}
              href={`/services/${provider.id}`}
              className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow p-6 cursor-pointer"
            >
              {provider.isFeatured && (
                <div className="mb-3">
                  <span className="px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded">
                    FEATURED
                  </span>
                </div>
              )}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">
                    {provider.businessName}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{provider.category.name}</p>
                  {provider.averageRating > 0 && (
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-medium">
                        {provider.averageRating.toFixed(1)}
                      </span>
                      <span className="ml-1 text-sm text-gray-500">
                        ({provider._count.reviews} reviews)
                      </span>
                    </div>
                  )}
                </div>
                {provider.isVerified && (
                  <div className="flex-shrink-0">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                      Verified
                    </span>
                  </div>
                )}
              </div>
              <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                {provider.description}
              </p>
              <div className="border-t pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Contact: {provider.phone}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

