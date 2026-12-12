import type { ReactNode } from "react";

const strokes = {
  signal: <><path d="M5 17A12 12 0 0 0 16 6M5 21A16 16 0 0 0 21 5" /><circle cx="6" cy="6" r="1.5" fill="currentColor" stroke="none" /></>,
  arrowDown: <path d="M12 4v15m-5-5 5 5 5-5" />,
  download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />,
  arrowUp: <path d="M12 20V5m-5 5 5-5 5 5" />,
  arrowLeft: <path d="M20 12H5m5-5-5 5 5 5" />,
  arrowRight: <path d="M4 12h15m-5-5 5 5-5 5" />,
  arrowOut: <path d="M6 18 18 6M8 6h10v10" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" /><path d="m9 12 2 2 4-4" /></>,
  network: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M6 16v-4h12v4" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4m-12-9 2 2 3-4" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.1m-.1 9h.1m4-9H17m-6 9h6" /></>,
  tools: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4m-6-9 3-3 2 2 3-3h4" /></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  activity: <path d="M2 12h5l3-7 4 14 3-7h5" />,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  checklist: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m7 8 1 1 2-2m3 1h4m-10 7 1 1 2-2m3 1h4" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />,
  education: <><path d="m2 9 10-5 10 5-10 5-10-5Z" /><path d="M6 11v6c3 3 9 3 12 0v-6m4-2v7" /></>,
  certificate: <><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M8 7h8m-8 4h8m0 6v5l-3-2-3 2v-5" /></>,
} satisfies Record<string, ReactNode>;

const brands = {
  linkedin: "M19.7 3H4.3C3.6 3 3 3.6 3 4.3v15.4c0 .7.6 1.3 1.3 1.3h15.4c.7 0 1.3-.6 1.3-1.3V4.3c0-.7-.6-1.3-1.3-1.3ZM8.3 18.2H5.7V9.6h2.6v8.6ZM7 8.4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm11.2 9.8h-2.6V14c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1v4.3H10V9.6h2.5v1.2h.1c.4-.7 1.3-1.4 2.5-1.4 2.6 0 3.1 1.7 3.1 4v4.8Z",
  github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.21.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.57.69.48A10 10 0 0 0 12 2Z",
};

export type IconName = keyof typeof strokes | keyof typeof brands;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const props = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true } as const;

  if (name === "linkedin" || name === "github") {
    return <svg {...props} fill="currentColor"><path d={brands[name]} /></svg>;
  }

  return (
    <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {strokes[name]}
    </svg>
  );
}
