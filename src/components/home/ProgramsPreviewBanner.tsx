import { Eye, RefreshCw } from "lucide-react";
import { IS_SAMPLE_PROGRAMS_SHEET } from "@/config";
import type { ProgramsSheet, SheetIssue } from "@/lib/programs";

interface ProgramsPreviewBannerProps {
  sheet?: ProgramsSheet;
  error?: string;
  loading: boolean;
  onRefresh: () => void;
}

/** Shown to event managers on /programs?preview=1 */
export function ProgramsPreviewBanner({
  sheet,
  error,
  loading,
  onRefresh,
}: ProgramsPreviewBannerProps) {
  const drafts = sheet?.programs.filter((p) => !p.approved).length ?? 0;
  const live = (sheet?.programs.length ?? 0) - drafts;

  return (
    <section
      aria-label="Preview"
      className="mb-8 rounded-xl border border-amber-400 bg-amber-50 p-5 text-sm text-gray-800"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-bold text-primary">
          <Eye className="h-5 w-5" />
          Preview: includes drafts
        </h2>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-4 py-1.5 font-medium text-primary hover:border-primary disabled:opacity-50"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      <div aria-live="polite">
        {loading && <p className="mt-2">Reading the sheet…</p>}
        {error && (
          <p className="mt-2 font-semibold text-red-700">
            The sheet could not be used. {error}
          </p>
        )}
        {sheet && (
          <p className="mt-2">
            {live} live, {drafts} {drafts === 1 ? "draft" : "drafts"}. To
            publish a draft, fill in its “Approved by” column. Sheet changes can
            take a few minutes to appear here.
          </p>
        )}
      </div>

      {IS_SAMPLE_PROGRAMS_SHEET && (
        <p className="mt-2 font-semibold">
          Showing the sample sheet. No Google Sheet is connected yet.
        </p>
      )}

      {sheet && (
        <>
          <IssueList
            heading="Not shown on the page"
            issues={sheet.issues.filter((issue) => issue.hidden)}
          />
          <IssueList
            heading="Shown, but needs a fix"
            issues={sheet.issues.filter((issue) => !issue.hidden)}
          />
        </>
      )}
    </section>
  );
}

function IssueList({
  heading,
  issues,
}: {
  heading: string;
  issues: SheetIssue[];
}) {
  if (issues.length === 0) return null;
  return (
    <div className="mt-4">
      <h3 className="font-bold">{heading}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {issues.map((issue) => (
          <li key={`${issue.row}-${issue.message}`}>
            <span className="font-semibold">
              Row {issue.row}, {issue.title}:
            </span>{" "}
            {issue.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
