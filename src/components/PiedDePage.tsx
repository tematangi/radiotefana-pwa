import Link from "next/link";
import { site } from "@/lib/config";

export function PiedDePage() {
  return (
    <footer className="sur-encre mt-auto bg-encre text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:px-10">
        <address className="not-italic leading-relaxed">
          Association Te Reo o Tefana
          <br />
          Faa&apos;a, Tahiti
          <br />
          <a href="tel:+68940819797" className="inline-flex min-h-11 items-center text-lg font-semibold underline decoration-2 underline-offset-4">
            40 81 97 97
          </a>
        </address>
        <nav aria-label="Informations" className="flex flex-col sm:items-end">
          <a href={site.urlFacebook} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center underline-offset-4 hover:underline">La radio sur Facebook</a>
          <Link href="/mentions-legales" className="flex min-h-11 items-center underline-offset-4 hover:underline">Mentions légales</Link>
          <Link href="/mentions-legales#donnees" className="flex min-h-11 items-center underline-offset-4 hover:underline">Données personnelles et cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
