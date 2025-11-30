"use client";

import { useState, useMemo } from "react";
import { AnnouncementCard } from "./announcement-card";
import { AnnouncementFilters } from "./announcement-filters";

interface AnnouncementsListProps {
  announcements: any[];
  categories: any[];
}

export function AnnouncementsList({ announcements, categories }: AnnouncementsListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((announcement) => {
      // Filter by search term
      const matchesSearch =
        searchTerm === "" ||
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchTerm.toLowerCase());

      // Filter by category
      const matchesCategory =
        selectedCategory === "all" || announcement.categoryId === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [announcements, searchTerm, selectedCategory]);

  return (
    <>
      <AnnouncementFilters
        categories={categories}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
      />

      <div className="mt-8 space-y-6">
        {filteredAnnouncements.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">
              {searchTerm || selectedCategory !== "all"
                ? "No announcements match your filters"
                : "No announcements yet"}
            </p>
            <p className="text-gray-400 mt-2">
              {searchTerm || selectedCategory !== "all"
                ? "Try adjusting your search or filters"
                : "Be the first to create one!"}
            </p>
          </div>
        ) : (
          filteredAnnouncements.map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))
        )}
      </div>
    </>
  );
}

