import { cn } from "@/lib/utils";

export const BRAND_NAME = "Finwats";

interface FinwatsMarkProps {
  className?: string;
}

/**
 * Geometric Finwats monogram inside a rounded chat mark.
 * Uses `currentColor` so it adapts cleanly to primary surfaces and muted tiles.
 */
export function FinwatsMark({ className }: FinwatsMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 3.5V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 13.5V7.75h5.25M9.5 10.75h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
