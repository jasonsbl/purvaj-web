import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CategoryNavigationProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const categories = [
  { id: "all", label: "All Stories" },
  { id: "family-heritage", label: "Family Heritage" },
  { id: "rituals-traditions", label: "Rituals & Traditions" },
  { id: "community-voices", label: "Community Voices" },
  { id: "technology-ai", label: "Technology & AI in Heritage" },
  { id: "announcements", label: "Announcements" }
];

const sortOptions = [
  { value: "latest", label: "Latest" },
  { value: "most-read", label: "Most Read" },
  { value: "featured", label: "Featured" }
];

const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange
}) => {
  return (
    <motion.div 
      className="sticky top-0 z-40 bg-[hsl(var(--bg))]/95 backdrop-blur-sm border-b border-[hsl(var(--muted))]"
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "ghost"}
                size="sm"
                onClick={() => onCategoryChange(category.id)}
                className={`text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? "bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent))]/90"
                    : "text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--ink))] hover:bg-[hsl(var(--muted))]/50"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-[hsl(var(--text-muted))] whitespace-nowrap">Sort by:</span>
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-32 bg-[hsl(var(--soft-white))] border-[hsl(var(--muted))]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[hsl(var(--soft-white))] border-[hsl(var(--muted))]">
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryNavigation;