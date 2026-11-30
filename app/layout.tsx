import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { FilloutProvider } from "@/components/FilloutProvider";
// import { ThemeProvider } from "@/components/ThemeProvider";
import localFont from "next/font/local";
import { lumeniteFonts } from "@/components/brand/fonts";
import "./globals.css";
import { HideOnRoutes } from "@/components/HideOnRoute";
import { Footer } from "@/components/Footer";

const wordmark = localFont({
  src: "../fonts/display/Autolova.woff2",
  variable: "--font-wordmark",
  preload: false
});

// const body = localFont({
//   src: "../fonts/Rounded Elegance Regular.otf",
//   variable: "--font-body",
// });

export const metadata: Metadata = {
  title: "Lumenite Creatives - Teen Filmmaking Event in Sydney",
  description: "Lumenite Creatives runs free film-a-thons for high schoolers; no experience needed!",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lumeniteFonts} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <FilloutProvider>
          <HideOnRoutes routes={["/encore"]}>
            <Navbar />
          </HideOnRoutes>

          {children}

          <HideOnRoutes routes={["/encore"]}>
            <Footer />
          </HideOnRoutes>
        </FilloutProvider>
      </body>
    </html>
  );
}