export const BANNER_STORAGE_KEY = "anypot-banner-closed";

// Session storage: closing lasts for the current visit, then the banner returns.
// Runs in <head> before first paint, so a closed banner never flashes back in.
// The attribute hides the banner and zeroes --banner-height (see globals.css).
export const bannerInitScript = `try{if(sessionStorage.getItem("${BANNER_STORAGE_KEY}"))document.documentElement.dataset.bannerClosed=""}catch(e){}`;
