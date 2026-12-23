// Reads PROGRESS.md: one step at a time, each approved by the owner.
import { readFileSync } from "node:fs";

export const progressFile = "PROGRESS.md";
const STATUSES = ["not started", "building", "waiting", "approved"];

export const tableRows = (file) =>
  readFileSync(file, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|"))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));

export const readProgress = () =>
  tableRows(progressFile)
    .filter(([step, , , date]) => /^\d+$/.test(step) && date !== undefined)
    .map(([step, what, status, date]) => ({
      step: Number(step),
      what,
      status,
      date,
      page: what.match(/^Page: (\/\S*)/)?.[1],
    }));

/** Returns every broken rule as a sentence. */
export function progressProblems(rows = readProgress()) {
  const problems = [];
  for (const required of ["Context", "Research", "Design idea", "Design tokens", "Shared header", "Launch"])
    if (!rows.some((row) => row.what.startsWith(required))) problems.push(`step "${required}" is missing`);
  const active = rows.filter((row) => ["building", "waiting"].includes(row.status));
  if (active.length > 1)
    problems.push(`${active.length} steps are open (${active.map((r) => r.step).join(", ")}); only one is allowed`);
  rows.forEach((row, index) => {
    if (row.step !== index) problems.push(`step ${row.step} is out of order`);
    if (!STATUSES.includes(row.status)) problems.push(`step ${row.step} has the unknown status "${row.status}"`);
    if (row.status === "approved" && !/^\d{4}-\d{2}-\d{2}$/.test(row.date))
      problems.push(`step ${row.step} is approved without a date`);
    if (row.status !== "approved" && row.date) problems.push(`step ${row.step} has a date but is not approved`);
    const skipped = rows.slice(0, index).find((earlier) => earlier.status !== "approved");
    if (row.status !== "not started" && skipped)
      problems.push(`step ${row.step} was started before step ${skipped.step} was approved`);
  });
  return problems;
}
