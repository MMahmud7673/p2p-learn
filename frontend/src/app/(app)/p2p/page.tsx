"use client";

import { useState } from "react";

import ModeToggle from "@/components/marketplace/ModeToggle";
import FiltersPanel from "@/components/marketplace/FiltersPanel";
import MentorGrid from "@/components/marketplace/MentorGrid";
import ResultsHeader from "@/components/marketplace/ResultsHeader";

export default function P2PPage() {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div className="space-y-8 max-w-7xl mx-auto w-full">

      <div className="flex flex-col gap-2">
        <h2 className="text-4xl font-black tracking-tight">
          P2P Marketplace
        </h2>
        <p className="text-muted-text text-lg">
          Find mentors or share your expertise
        </p>
      </div>

      <ModeToggle />

      <div className="grid grid-cols-12 gap-8">

        <div className="col-span-12 lg:col-span-3">
          <FiltersPanel />
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">

          <ResultsHeader
            results={24}
            view={view}
            onViewChange={setView}
          />

          <MentorGrid view={view} />

        </div>

      </div>

    </div>
  );
}