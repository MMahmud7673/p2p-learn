"use client";

type Props = {
  results: number;
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
};

export default function ResultsHeader({
  results,
  view,
  onViewChange,
}: Props) {
  return (
    <div className="flex items-center justify-between px-2">

      <div className="flex items-center gap-2">
        <span className="font-bold text-xl">{results} results</span>
        <span className="text-muted-text">found</span>
      </div>

      <div className="flex items-center bg-surface-dark p-1 rounded-lg">

        <button
          onClick={() => onViewChange("grid")}
          className={`p-1.5 rounded-md transition ${
            view === "grid"
              ? "bg-card-dark text-primary"
              : "text-muted-text hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            grid_view
          </span>
        </button>

        <button
          onClick={() => onViewChange("list")}
          className={`p-1.5 rounded-md transition ${
            view === "list"
              ? "bg-card-dark text-primary"
              : "text-muted-text hover:text-white"
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            list
          </span>
        </button>

      </div>
    </div>
  );
}