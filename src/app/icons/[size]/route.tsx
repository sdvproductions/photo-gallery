import { ImageResponse } from "next/og";

import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

// Manifest icon sizes (src/app/manifest.ts) — kept as their own route
// (rather than Next's icon.tsx convention, which is a single fixed size
// and appends a build hash to its URL) so the manifest can reference a
// stable, predictable path per size.
const SIZES = { "192": 192, "512": 512, "512-maskable": 512 } as const;
type Size = keyof typeof SIZES;

export function generateStaticParams() {
  return Object.keys(SIZES).map((size) => ({ size }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const { size } = await params;
  if (!(size in SIZES)) return new Response("Not found", { status: 404 });

  const px = SIZES[size as Size];
  // Maskable icons get masked to a shape (circle, squircle, ...) by the OS,
  // which crops toward the center: there the mark sits on a black square,
  // inside the 80% "safe zone". The others are the round mark itself.
  const isMaskable = size === "512-maskable";
  const markSize = isMaskable ? Math.round(px * 0.78) : px;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: isMaskable ? "#000000" : "transparent",
      }}
    >
      <img src={BRAND_MARK_DATA_URI} width={markSize} height={markSize} alt="" />
    </div>,
    { width: px, height: px },
  );
}
