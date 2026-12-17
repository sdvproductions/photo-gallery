// The photo-gallery mark: a red six-blade camera aperture on a black disc
// with a thin white ring (the SDV Productions lens),
// flat like CineDNA's mark, in the SDV Productions family. Drawn on a 64×64
// grid; the PWA/favicon routes render it through next/og as an <img>.
export const BRAND_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="32" fill="#000"/><circle cx="32" cy="32" r="29.6" fill="none" stroke="#fff" stroke-width="1"/><path d="M32 25.5 L37.62 28.75 L55.63 36.16 A24 24 0 0 0 47.42 13.61 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M37.62 28.75 L37.62 35.25 L40.20 54.55 A24 24 0 0 0 55.63 36.16 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M37.62 35.25 L32 38.5 L16.57 50.38 A24 24 0 0 0 40.20 54.55 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M32 38.5 L26.37 35.25 L8.36 27.83 A24 24 0 0 0 16.57 50.38 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M26.37 35.25 L26.37 28.75 L23.79 9.44 A24 24 0 0 0 8.36 27.83 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/><path d="M26.37 28.75 L32 25.5 L47.42 13.61 A24 24 0 0 0 23.79 9.44 Z" fill="#f80202" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/></svg>';

export const BRAND_MARK_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(BRAND_MARK_SVG).toString("base64")}`;
