import { ImageResponse } from "next/og";

import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS "Add to Home Screen" icon — Safari reads this via <link
// rel="apple-touch-icon">, not the web manifest (iOS ignores its icons).
// iOS rounds the corners itself, so the mark sits on a full black square.
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000000",
      }}
    >
      <img src={BRAND_MARK_DATA_URI} width={164} height={164} alt="" />
    </div>,
    size,
  );
}
