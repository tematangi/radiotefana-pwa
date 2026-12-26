import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LecteurProvider } from "@/components/Lecteur";
import { EnTete } from "@/components/EnTete";
import { PiedDePage } from "@/components/PiedDePage";
import { EnregistrementSW } from "@/components/EnregistrementSW";

export const metadata: Metadata = {
  title: {
    default: "Radio Tefana – en direct 24 h/24 depuis Faa'a",
    template: "%s – Radio Tefana",
  },
  description:
    "Écoutez Radio Tefana en direct 24 h/24, à Tahiti et partout dans le monde. Vidéo du studio, histoire de la radio, communiqués et dons.",
  applicationName: "Radio Tefana",
  appleWebApp: { capable: true, title: "Tefana", statusBarStyle: "default" },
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
  themeColor: "#00b3e3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh flex-col bg-white text-encre">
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
