import type { Metadata } from "next";
import { ChoixCookies } from "@/components/ChoixCookies";

export const metadata: Metadata = {
  title: "Mentions légales et données personnelles",
};

const publics = [
  { qui: "Auditeurs", quoi: "Aucun compte requis pour écouter. Statistiques d'audience anonymes." },
  { qui: "Donateurs", quoi: "Nom, e-mail, montant : pour le reçu et la comptabilité. Paiement géré par le prestataire. Conservation : [DURÉE]." },
  { qui: "Émetteurs de communiqués", quoi: "Nom, coordonnées, texte, montant : programmation et facturation. Conservation : [DURÉE]." },
  { qui: "Annonceurs", quoi: "Coordonnées et factures : gestion commerciale et comptable. Conservation : [DURÉE]." },
  { qui: "Salariés", quoi: "Heures, congés et dates d'arrêt maladie (début et fin uniquement, aucun document médical) : gestion de la paie, transmis à EDEC Tahiti. Accès limité à [PERSONNES HABILITÉES]. Conservation : [DURÉE]." },
];

export default function MentionsLegales() {
  return (
    <div className="flex flex-1 flex-col bg-sable text-tapa">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-7">
        <section className="flex flex-col gap-3">
          <h1 className="font-titre text-3xl font-extrabold">Mentions légales</h1>
          <dl className="flex flex-col gap-3 text-sm leading-relaxed">
            <div><dt className="font-semibold">Éditeur</dt><dd className="text-tapa-2">Association Te Reo o Tefana (loi 1901), [ADRESSE], Faa&apos;a, Tahiti – N° Tahiti [N° TAHITI]</dd></div>
            <div><dt className="font-semibold">Directeur·rice de la publication</dt><dd className="text-tapa-2">[NOM, FONCTION]</dd></div>
            <div><dt className="font-semibold">Contact</dt><dd className="text-tapa-2">[E-MAIL] · [TÉLÉPHONE]</dd></div>
            <div><dt className="font-semibold">Hébergeur</dt><dd className="text-tapa-2">Vercel Inc. – [ADRESSE À VÉRIFIER SUR vercel.com/legal]</dd></div>
            <div><dt className="font-semibold">Propriété intellectuelle</dt><dd className="text-tapa-2">Programmes, logos, textes et visuels : propriété de l&apos;association ou de leurs auteurs. Reproduction interdite sans accord.</dd></div>
          </dl>
        </section>

        <section id="donnees" className="flex scroll-mt-40 flex-col gap-3">
          <h2 className="font-titre text-2xl font-extrabold">Données personnelles</h2>
          <p className="text-sm leading-relaxed text-tapa-2">
            Cadre : loi « Informatique et Libertés » du 6 janvier 1978 modifiée et RGPD, applicables en Polynésie française depuis le 1er juin 2019.
            Responsable du traitement : Association Te Reo o Tefana. Référent données : [NOM / E-MAIL].
          </p>
          <ul className="overflow-hidden rounded-2xl border border-[#E6D6BF] bg-white text-[13px] leading-snug">
            {publics.map((p) => (
              <li key={p.qui} className="flex flex-col gap-0.5 border-b border-[#F0E5D4] px-4 py-3 last:border-0">
                <span className="font-semibold">{p.qui}</span>
                <span className="text-tapa-2">{p.quoi}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-tapa-2">
            Vous pouvez accéder à vos données, les corriger, les supprimer, les récupérer ou vous opposer à leur usage en écrivant à [E-MAIL].
            En cas de désaccord, vous pouvez saisir la CNIL (cnil.fr).
          </p>
        </section>

        <section id="cookies" className="flex scroll-mt-40 flex-col gap-3">
          <h2 className="font-titre text-2xl font-extrabold">Cookies</h2>
          <p className="text-sm leading-relaxed text-tapa-2">
            Le site n&apos;utilise pas de cookie publicitaire. Les lecteurs vidéo externes (YouTube, Facebook) ne se chargent qu&apos;après votre accord.
          </p>
          <ChoixCookies />
        </section>

        <p className="text-xs text-tapa-3">Dernière mise à jour : [DATE]</p>
      </div>
    </div>
  );
}
