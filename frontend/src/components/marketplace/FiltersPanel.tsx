"use client";

import { useState } from "react";

export type Filters = {
  search: string;
  category: string;
  sort: string;
  availableToday: boolean;
  verifiedOnly: boolean;
  tags: string[];
};

const TAGS = ["React", "UX Design", "Python", "Marketing"];

export default function FiltersPanel({
  onChange,
}: {
  onChange?: (filters: Filters) => void;
}) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "all",
    sort: "rating",
    availableToday: false,
    verifiedOnly: false,
    tags: [],
  });

  function update(partial: Partial<Filters>) {
    const next = { ...filters, ...partial };
    setFilters(next);
    onChange?.(next);
  }

  function toggleTag(tag: string) {
    const exists = filters.tags.includes(tag);
    const tags = exists
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];

    update({ tags });
  }

  function reset() {
    const empty: Filters = {
      search: "",
      category: "all",
      sort: "rating",
      availableToday: false,
      verifiedOnly: false,
      tags: [],
    };

    setFilters(empty);
    onChange?.(empty);
  }

  return (
    <aside className="space-y-6">
      <div className="bg-card-dark rounded-2xl p-6 border border-surface-dark space-y-6">

        <div className="flex items-center justify-between">
          <h4 className="font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">
              tune
            </span>
            Filters
          </h4>

          <button
            onClick={reset}
            className="text-xs text-primary font-bold hover:underline"
          >
            Reset
          </button>
        </div>

        {/* Search */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-text uppercase">
            Search
          </label>

          <input
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            className="w-full bg-surface-dark rounded-lg py-2 px-3 text-sm focus:ring-1 focus:ring-primary"
            placeholder="By name or tag..."
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-text uppercase">
            Category
          </label>

          <select
            value={filters.category}
            onChange={(e) => update({ category: e.target.value })}
            className="w-full bg-surface-dark rounded-lg py-2 px-3 text-sm"
          >
            <option value="all">All Categories</option>
            <option value="it">IT & Software</option>
            <option value="design">Design</option>
            <option value="languages">Languages</option>
            <option value="business">Business</option>
          </select>
        </div>

        {/* Sort */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-text uppercase">
            Sort By
          </label>

          <select
            value={filters.sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="w-full bg-surface-dark rounded-lg py-2 px-3 text-sm"
          >
            <option value="rating">Top Rated</option>
            <option value="new">Newest</option>
            <option value="price">Coins: Low to High</option>
          </select>
        </div>

        {/* Switches */}
        <div className="space-y-3">

          <label className="flex items-center justify-between text-sm">
            Available today
            <input
              type="checkbox"
              checked={filters.availableToday}
              onChange={(e) =>
                update({ availableToday: e.target.checked })
              }
            />
          </label>

          <label className="flex items-center justify-between text-sm">
            Verified only
            <input
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={(e) =>
                update({ verifiedOnly: e.target.checked })
              }
            />
          </label>

        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-text uppercase">
            Tags
          </label>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => {
              const active = filters.tags.includes(tag);

              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 text-xs rounded-full font-bold
                    ${
                      active
                        ? "bg-primary text-white"
                        : "bg-surface-dark text-muted-text"
                    }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </aside>
  );
}