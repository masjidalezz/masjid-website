import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Filter } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useProgramsSheet } from "@/hooks/useProgramsSheet";
import { ProgramCard, ProgramCardSkeleton } from "./ProgramCard";
import { ProgramsPreviewBanner } from "./ProgramsPreviewBanner";

type AudienceFilter = "all" | "youth" | "brothers" | "sisters" | "family";
type CostFilter = "all" | "free" | "paid";

interface ProgramsProps {
  limit?: Number;
  shuffle?: Boolean;
  showFilters?: Boolean;
  /** Also show unapproved rows and explain any problems in the sheet */
  preview?: boolean;
}

export function Programs({
  limit,
  shuffle,
  showFilters,
  preview = false,
}: ProgramsProps) {
  const { state, reload } = useProgramsSheet();
  const sheet = state.status === "ready" ? state.sheet : undefined;
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const [costFilter, setCostFilter] = useState<CostFilter>("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close the filter dropdown when clicking outside of it
  useEffect(() => {
    if (!filtersOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setFiltersOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [filtersOpen]);

  const activeFilterCount =
    (audienceFilter !== "all" ? 1 : 0) + (costFilter !== "all" ? 1 : 0);

  // Pinned programs first, then the rest. Memoized so that the shuffled order
  // doesn't change every time a filter is used.
  const availablePrograms = useMemo(() => {
    const visible = (sheet?.programs ?? []).filter(
      (program) => preview || program.approved,
    );
    const pinned = visible.filter((program) => program.pinned);
    const others = visible.filter((program) => !program.pinned);
    if (shuffle === true) {
      others.sort(() => 0.5 - Math.random());
    }
    return [...pinned, ...others];
  }, [sheet, preview, shuffle]);

  let programs = availablePrograms;

  // Apply audience/cost filters (controls are rendered on the Programs page)
  if (showFilters) {
    programs = programs.filter((program) => {
      const audienceMatch =
        audienceFilter === "all" || program.audience === audienceFilter;
      const isFree = program.cost.toLowerCase() === "free";
      const costMatch =
        costFilter === "all" || (costFilter === "free" ? isFree : !isFree);
      return audienceMatch && costMatch;
    });
  }

  // Paginate programs
  programs = typeof limit === "number" ? programs.slice(0, limit) : programs;

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Card animation variants
  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
    hover: {
      y: -10,
      boxShadow:
        "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        duration: 0.3,
      },
    },
  };

  const audienceOptions: { value: AudienceFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "youth", label: "Youth" },
    { value: "brothers", label: "Brothers" },
    { value: "sisters", label: "Sisters" },
    { value: "family", label: "Family" },
  ];
  const costOptions: { value: CostFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "free", label: "Free" },
    { value: "paid", label: "Paid" },
  ];

  const pillClass = (active: boolean) =>
    cn(
      "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors",
      active
        ? "bg-primary text-white border-primary"
        : "bg-white text-primary border-primary/30 hover:border-primary",
    );

  return (
    <>
      {preview && (
        <ProgramsPreviewBanner
          sheet={sheet}
          error={state.status === "error" ? state.message : undefined}
          loading={state.status === "loading"}
          onRefresh={reload}
        />
      )}

      {showFilters && availablePrograms.length > 0 && (
        <div className="mb-8 flex justify-end">
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-haspopup="true"
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors",
                activeFilterCount > 0 || filtersOpen
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-primary border-primary/30 hover:border-primary",
              )}
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="ml-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-primary">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {filtersOpen && (
              <div className="absolute right-0 z-20 mt-2 w-72 space-y-4 rounded-xl border border-gray-100 bg-white p-4 text-left shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">
                    Filter Programs
                  </span>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={() => {
                        setAudienceFilter("all");
                        setCostFilter("all");
                      }}
                      className="text-xs text-gray-500 underline hover:text-primary"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Audience
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {audienceOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setAudienceFilter(opt.value)}
                        className={pillClass(audienceFilter === opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Cost
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {costOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setCostFilter(opt.value)}
                        className={pillClass(costFilter === opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {state.status === "loading" ? (
        <div
          role="status"
          aria-label="Loading programs"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <ProgramCardSkeleton key={index} />
          ))}
        </div>
      ) : state.status === "error" ? (
        <div className="text-center py-16 text-gray-600">
          We couldn't load our programs right now. Please try again later or{" "}
          <Link to="/contact" className="text-primary underline">
            contact us
          </Link>
          .
        </div>
      ) : programs.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          {availablePrograms.length === 0
            ? "No programs are listed right now. Please check back soon."
            : "No programs match the selected filters."}
        </div>
      ) : (
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {programs.map((program) => (
            <motion.div
              key={program.row}
              variants={cardVariants}
              whileHover="hover"
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
}
