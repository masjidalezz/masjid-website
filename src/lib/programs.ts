import Papa from "papaparse";

export const AUDIENCES = ["youth", "brothers", "sisters", "family"] as const;
export type Audience = (typeof AUDIENCES)[number];

export interface Program {
  /** Row number as shown in the sheet (the header is row 1) */
  row: number;
  title: string;
  audience: Audience;
  description: string;
  schedule: string;
  time: string;
  cost: string;
  image?: string;
  link?: string;
  pinned: boolean;
  /** False for drafts, which are only shown in preview mode */
  approved: boolean;
  approvedBy: string;
}

export interface SheetIssue {
  row: number;
  title: string;
  message: string;
  /** True when the row is left off the page entirely */
  hidden: boolean;
}

export interface ProgramsSheet {
  programs: Program[];
  issues: SheetIssue[];
}

/** The sheet as a whole can't be used, e.g. a column was renamed. */
export class SheetFormatError extends Error {}

const COLUMNS = {
  approvedBy: "Approved by",
  title: "Title",
  audience: "Audience",
  description: "Description",
  schedule: "Schedule",
  time: "Time",
  cost: "Cost",
  image: "Image link",
  link: "Registration link",
  pinned: "Pinned",
  hideAfter: "Hide after",
} as const;

type Column = keyof typeof COLUMNS;

const REQUIRED_VALUES: Column[] = [
  "title",
  "audience",
  "description",
  "schedule",
  "time",
  "cost",
];
const REQUIRED_COLUMNS: Column[] = ["approvedBy", ...REQUIRED_VALUES];

const normalizeHeader = (header: string) =>
  header.trim().replace(/\s+/g, " ").toLowerCase();

const isWebLink = (value: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

/** Images may also be files served by this site, e.g. "/grappling-class.png" */
const isImageLink = (value: string) =>
  /^\/[^/\\]/.test(value) || isWebLink(value);

const isCalendarDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

/** Today's date at the masjid as YYYY-MM-DD, wherever the visitor is */
export function todayAtMasjid(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function parseProgramsCsv(
  csv: string,
  today = todayAtMasjid(),
): ProgramsSheet {
  const [headerRow = [], ...rows] = Papa.parse<string[]>(
    csv.replace(/^\uFEFF/, ""),
    // Set explicitly: guessing can go wrong on text-heavy sheets
    { delimiter: "," },
  ).data;

  // Columns are found by name, so they can be reordered in the sheet
  const headers = headerRow.map(normalizeHeader);
  const indexOf = (column: Column) =>
    headers.indexOf(normalizeHeader(COLUMNS[column]));

  const missingColumns = REQUIRED_COLUMNS.filter((c) => indexOf(c) === -1);
  if (missingColumns.length > 0) {
    throw new SheetFormatError(
      `Missing columns: ${missingColumns.map((c) => COLUMNS[c]).join(", ")}.`,
    );
  }

  const programs: Program[] = [];
  const issues: SheetIssue[] = [];

  rows.forEach((cells, index) => {
    if (cells.every((cell) => cell.trim() === "")) return;

    const get = (column: Column) => (cells[indexOf(column)] ?? "").trim();
    const row = index + 2;
    const title = get("title");
    const report = (message: string, hidden: boolean) =>
      issues.push({ row, title: title || "Untitled", message, hidden });

    const problems: string[] = [];
    const missing = REQUIRED_VALUES.filter((column) => !get(column));
    if (missing.length > 0) {
      problems.push(`Fill in ${missing.map((c) => COLUMNS[c]).join(", ")}.`);
    }
    const audience = AUDIENCES.find((a) => a === get("audience").toLowerCase());
    if (get("audience") && !audience) {
      problems.push(
        `Audience is "${get("audience")}" but must be ${AUDIENCES.join(", ")}.`,
      );
    }
    if (problems.length > 0 || !audience) {
      report(problems.join(" "), true);
      return;
    }

    const hideAfter = get("hideAfter");
    if (hideAfter && !isCalendarDate(hideAfter)) {
      report(
        `Hide after is "${hideAfter}" but must look like 2027-01-31, so this won't be removed automatically.`,
        false,
      );
    } else if (hideAfter && hideAfter < today) {
      report(`Hide after (${hideAfter}) has passed.`, true);
      return;
    }

    const image = get("image");
    if (image && !isImageLink(image)) {
      report("Image link must start with https://, so it was ignored.", false);
    }
    const link = get("link");
    if (link && !isWebLink(link)) {
      report(
        "Registration link must start with https://, so the button was left out.",
        false,
      );
    }

    programs.push({
      row,
      title,
      audience,
      description: get("description"),
      schedule: get("schedule"),
      time: get("time"),
      cost: get("cost"),
      image: isImageLink(image) ? image : undefined,
      link: isWebLink(link) ? link : undefined,
      // "TRUE" is what a ticked Google Sheets checkbox exports as
      pinned: ["yes", "true"].includes(get("pinned").toLowerCase()),
      approved: get("approvedBy") !== "",
      approvedBy: get("approvedBy"),
    });
  });

  return { programs, issues };
}
