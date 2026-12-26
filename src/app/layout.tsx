import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LecteurProvider } from "@/components/Lecteur";
import { EnTete } from "@/components/EnTete";
import { PiedDePage } from "@/components/PiedDePage";
import { EnregistrementSW } from "@/components/EnregistrementSW";

export const metadata: Metadata = {
  title: {
    default: "Radio Tefana – en direct 24 h/24 depuis Faa'a",
    template: "%s · Radio Tefana",
  },
  description:
    "Écoutez Radio Tefana en direct 24 h/24, à Tahiti et partout dans le monde. Vidéo du studio, histoire de la radio, communiqués et dons.",
  applicationName: "Radio Tefana",
  appleWebApp: { capable: true, title: "Tefana", statusBarStyle: "black-translucent" },
  icons: {
    icon: [{ url: "/icone-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Radio Tefana – en direct",
    description: "La voix de Tefana, de Faa'a au reste du monde.",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2A3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-nuit text-ecume">
        <LecteurProvider>
          <EnTete />
          <main className="flex flex-1 flex-col">{children}</main>
          <PiedDePage />
        </LecteurProvider>
        <EnregistrementSW />
      </body>
    </html>
  );
}
