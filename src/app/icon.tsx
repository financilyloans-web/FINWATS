import { ImageResponse } from "next/og";

// Replaces the default Next.js favicon with the Finwats brand mark —
// emerald rounded square + white Finwats chat-F monogram — matching
// the sidebar logo in `src/components/layout/sidebar.tsx`. Next.js
// renders this at build time and auto-injects <link rel="icon">.

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          borderRadius: 7,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 3.5V6a2 2 0 0 1 2-2Z" />
          <path d="M9.5 13.5V7.75h5.25M9.5 10.75h4" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
