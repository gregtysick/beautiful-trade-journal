import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Shell } from "@/components/shell";
import { PrivacyProvider } from "@/components/privacy";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { PWARegister } from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "Trade Journal",
  description:
    "The open-source trade journal — broker sync, deep analytics, daily journaling, and AI-native reflection. Self-hosted, free forever.",
  applicationName: "Beautiful Trade Journal",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Trade Journal",
    statusBarStyle: "black",
  },
  icons: {
    icon: [
      { url: "/icons/btj-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/btj-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/btj-apple-touch.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <TooltipProvider delayDuration={350} skipDelayDuration={150}>
          <Suspense>
            <ThemeProvider>
              <PrivacyProvider>
                <Shell>{children}</Shell>
              </PrivacyProvider>
            </ThemeProvider>
          </Suspense>
        </TooltipProvider>
        <PWARegister />
      </body>
    </html>
  );
}
