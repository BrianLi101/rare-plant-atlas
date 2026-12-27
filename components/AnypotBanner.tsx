"use client";

import { BANNER_STORAGE_KEY } from "@/lib/anypotBanner";

// `ref` and `utm_*` let Anypot's analytics attribute the visit to this site.
const ANYPOT_URL =
  "https://www.anypot.studio/?ref=rareplantatlas&utm_source=rareplantatlas&utm_medium=banner";

function closeBanner() {
  document.documentElement.dataset.bannerClosed = "";
  try {
    sessionStorage.setItem(BANNER_STORAGE_KEY, "1");
  } catch {
    // Storage is blocked: the banner stays closed until the next page load.
  }
}

export function AnypotBanner() {
  return (
    <aside
      aria-label="Advertisement for Anypot"
      className="anypot-banner relative h-[var(--banner-height)] bg-[#1a2e1a] font-sans text-[13px] text-[#efe9dd]"
    >
      <a
        href={ANYPOT_URL}
        target="_blank"
        rel="noopener"
        className="group flex h-full items-center justify-center gap-3 whitespace-nowrap pl-3 pr-11 transition-colors sm:px-11 hover:bg-[#213a21] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#8fbe7a]"
      >
        <span className="flex shrink-0 items-center gap-1.5 text-[15px] font-semibold tracking-[-0.03em]">
          <svg viewBox="0 0 34 40" className="h-5 w-auto" aria-hidden="true">
            <g fill="#8fbe7a">
              <rect x="15.4" y="14" width="3.2" height="9" rx="1" />
              <path d="M16.6 18C17.2 11 21 5.6 28 3.2C29.6 10.6 25 17 16.6 18Z" />
              <path d="M17.4 18.4C16.8 13 13.4 9.4 7 8.4C6.4 14.6 10.4 18.6 17.4 18.4Z" />
            </g>
            <path
              fill="#efe9dd"
              d="M3 19.5H31V33.5A4.5 4.5 0 0 1 26.5 38H7.5A4.5 4.5 0 0 1 3 33.5Z"
            />
          </svg>
          anypot
        </span>
        <span>
          <span className="sm:hidden">Make any pot self-watering</span>
          <span className="hidden sm:inline">Turn any pot into a self-watering pot</span>
          <span className="hidden text-[#efe9dd]/70 md:inline">
            {" "}with a 3D-printed liner
          </span>
        </span>
        <span className="hidden shrink-0 font-medium text-[#a8d394] underline-offset-4 group-hover:underline sm:inline">
          See how it works
        </span>
        <span className="shrink-0 text-[#a8d394] sm:hidden" aria-hidden="true">
          &rarr;
        </span>
      </a>
      <button
        type="button"
        onClick={closeBanner}
        aria-label="Close Anypot banner"
        className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-[#efe9dd]/70 transition-colors hover:text-[#efe9dd] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#8fbe7a]"
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </aside>
  );
}
