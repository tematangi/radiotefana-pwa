import Link from "next/link";

export function PiedDePage() {
  return (
    <footer className="mt-auto bg-nuit-3 text-gris-lagon">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-6">
        <nav aria-label="Informations légales" className="flex flex-wrap gap-x-5">
          <Link href="/mentions-legales" className="flex min-h-11 items-center text-sm text-lagon-clair">Mentions légales</Link>
          <Link href="/mentions-legales#donnees" className="flex min-h-11 items-center text-sm text-lagon-clair">Données personnelles</Link>
          <Link href="/mentions-legales#cookies" className="flex min-h-11 items-center text-sm text-lagon-clair">Cookies</Link>
        </nav>
        <p className="text-xs">
          © Association Te Reo o Tefana · Faa&apos;a, Tahiti
        </p>
      </div>
    </footer>
  );
}
