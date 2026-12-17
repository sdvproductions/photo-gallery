import { ImageResponse } from "next/og";

import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser tab favicon — the aperture mark (src/lib/brand-mark.ts), round with
// transparent corners like the other SDV Productions tabs.
export default function Icon() {
  return new ImageResponse(
    <img src={BRAND_MARK_DATA_URI} width={32} height={32} alt="" />,
    size,
  );
}
