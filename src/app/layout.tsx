import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import NoiseOverlay from "@/components/noise-overlay";
import CustomCursor from "@/components/custom-cursor";
import { SmoothScroll } from "@/components/smooth-scroll";
import { GlobalTextReveal } from "@/components/ui/global-text-reveal";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
});


export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative selection:bg-primary selection:text-primary-foreground",
          bricolage.variable,
          GeistMono.variable
        )}
      >
        <SmoothScroll>
          <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light">
            <TooltipProvider delayDuration={0}>
              <NoiseOverlay />
              <GlobalTextReveal />
              <CustomCursor />
              <div className="relative z-10 w-full">
                {children}
              </div>
            </TooltipProvider>
          </ThemeProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
