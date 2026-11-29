import localFont from "next/font/local";

export const lumenite = localFont({
  src: "../../fonts/lumenite/Lumenite-Regular.woff2",
  variable: "--font-lumenite-title",
  weight: "400",
});

export const agbalumo = localFont({
  src: "../../fonts/lumenite/Agbalumo-Regular.woff2",
  variable: "--font-lumenite-subtitle",
  weight: "400",
});

export const amaranth = localFont({
  src: [
    {
      path: "../../fonts/lumenite/Amaranth-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/lumenite/Amaranth-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../fonts/lumenite/Amaranth-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../fonts/lumenite/Amaranth-700-italic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-lumenite-body",
});

export const lumeniteFonts = `${lumenite.variable} ${agbalumo.variable} ${amaranth.variable}`;
