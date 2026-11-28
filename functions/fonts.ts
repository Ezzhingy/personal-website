import localFont from "next/font/local";

export const hubotSans = localFont({
  src: "../public/fonts/hubot-sans.woff2",
});

export const monoSans = localFont({
  src: "../public/fonts/mona-sans.woff2",
  // Only used on blog pages; don't preload it on every route.
  preload: false,
});
