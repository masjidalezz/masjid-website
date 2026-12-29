import { useCallback, useEffect, useState } from "react";
import { PROGRAMS_CSV_URL } from "@/config";
import { parseProgramsCsv, type ProgramsSheet } from "@/lib/programs";

const TIMEOUT_MS = 15_000;

type SheetState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; sheet: ProgramsSheet };

export function useProgramsSheet() {
  const [state, setState] = useState<SheetState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

    const load = async () => {
      setState({ status: "loading" });
      try {
        console.log("Loading programs sheet from", PROGRAMS_CSV_URL);
        const response = await fetch(PROGRAMS_CSV_URL, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`The sheet returned HTTP ${response.status}`);
        }
        const sheet = parseProgramsCsv(await response.text());
        if (!cancelled) setState({ status: "ready", sheet });
      } catch (err) {
        if (cancelled) return;
        console.error("Error loading programs sheet:", err);
        setState({
          status: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      } finally {
        clearTimeout(timeout);
      }
    };
    load();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  return { state, reload };
}
