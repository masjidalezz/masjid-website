import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import Papa from "papaparse";
import { parseProgramsCsv, SheetFormatError, todayAtMasjid } from "./programs";

const TODAY = "2026-12-29";
const valid = {
  "Approved by": "A.B.",
  Title: "Tafsir",
  Audience: "family",
  Description: "Weekly tafsir",
  Schedule: "Every Friday",
  Time: "After Isha",
  Cost: "Free",
  "Image link": "",
  "Registration link": "",
  Pinned: "",
  "Hide after": "",
};
const parse = (...rows: Partial<typeof valid>[]) =>
  parseProgramsCsv(Papa.unparse(rows.map((r) => ({ ...valid, ...r }))), TODAY);

test("only a non-blank Approved by counts as approved", () => {
  const { programs } = parse({}, { "Approved by": "  " });
  assert.deepEqual(
    programs.map((p) => p.approved),
    [true, false],
  );
});

test("keeps commas, quotes and line breaks in descriptions", () => {
  const Description = 'Tea, dinner and "ilm"\n\nAll welcome';
  assert.equal(parse({ Description }).programs[0].description, Description);
});

test("finds columns by name, in any order or letter case", () => {
  const csv =
    "\uFEFFCOST,time,Schedule,Description,Audience,Title, approved  by \nFree,Noon,Daily,Text,Youth,Class,A.B.";
  const [program] = parseProgramsCsv(csv, TODAY).programs;
  assert.equal(program.title, "Class");
  assert.equal(program.audience, "youth");
  assert.equal(program.approved, true);
});

test("rejects a sheet with a missing column or a non-CSV response", () => {
  assert.throws(
    () => parseProgramsCsv("Title,Audience\nA,youth", TODAY),
    SheetFormatError,
  );
  assert.throws(
    () => parseProgramsCsv("<!doctype html><html></html>", TODAY),
    SheetFormatError,
  );
  assert.throws(() => parseProgramsCsv("", TODAY), SheetFormatError);
});

test("skips a bad row, keeps the others and reports the sheet row", () => {
  const { programs, issues } = parse(
    { Description: "Two\nlines" },
    { Audience: "everyone", Time: "" },
    {},
  );
  assert.deepEqual(
    programs.map((p) => p.row),
    [2, 4],
  );
  assert.equal(issues.length, 1);
  assert.equal(issues[0].row, 3);
  assert.match(issues[0].message, /Time.*everyone/);
});

test("blank rows are ignored but still counted in row numbers", () => {
  const blank = Object.fromEntries(Object.keys(valid).map((k) => [k, ""]));
  const { programs, issues } = parse({}, blank, {});
  assert.deepEqual(
    programs.map((p) => p.row),
    [2, 4],
  );
  assert.equal(issues.length, 0);
});

test("shows an event through its Hide after date, then removes it", () => {
  assert.equal(parse({ "Hide after": TODAY }).programs.length, 1);
  assert.equal(parse({ "Hide after": "2026-12-28" }).programs.length, 0);
});

test("an unreadable Hide after date is reported but still shown", () => {
  for (const date of ["1/31/2027", "2027-02-30"]) {
    const { programs, issues } = parse({ "Hide after": date });
    assert.equal(programs.length, 1);
    assert.equal(issues[0].hidden, false);
  }
});

test("drops unsafe links", () => {
  const { programs, issues } = parse({
    "Registration link": "javascript:alert(1)",
    "Image link": "//example.com/a.png",
  });
  assert.equal(programs[0].link, undefined);
  assert.equal(programs[0].image, undefined);
  assert.equal(issues.length, 2);
});

test("today is the date in Mississauga, not UTC", () => {
  assert.equal(todayAtMasjid(new Date("2026-12-30T03:00:00Z")), "2026-12-29");
});

test("the sample sheet contains the eight current programs", () => {
  const csv = readFileSync("public/programs-sample.csv", "utf8");
  const { programs, issues } = parseProgramsCsv(csv, TODAY);
  assert.equal(programs.filter((p) => p.approved).length, 8);
  assert.equal(programs.filter((p) => !p.approved).length, 2);
  assert.equal(issues.length, 2);
});
