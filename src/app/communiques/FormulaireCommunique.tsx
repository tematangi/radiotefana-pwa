"use client";

import { useState, type FormEvent } from "react";
import { Rib } from "@/components/Rib";
import { calculCommunique, site, tarifCommunique, xpf } from "@/lib/config";

const types = [
  { id: "asso", label: "Association", payant: true, nom: "Nom de l'association" },
  { id: "perso", label: "Particulier", payant: true, nom: "Nom et prénom" },
  { id: "mer", label: "Compagnie maritime", payant: false, nom: "Nom de la compagnie" },
  { id: "ville", label: "Ville de Faa'a", payant: false, nom: "Service émetteur" },
] as const;

const champ =
  "min-h-12 w-full border-0 border-b-2 border-encre bg-ciel-pale px-3 text-lg font-normal text-encre";
const etiquette = "flex min-w-0 flex-col gap-2 text-base font-semibold text-encre";

function nouvelleReference() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `CP-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function FormulaireCommunique() {
  const [typeId, setTypeId] = useState<(typeof types)[number]["id"]>("asso");
  const [passages, setPassages] = useState(3);
  const [envoye, setEnvoye] = useState<{ ref: string; total: number } | null>(null);
  const type = types.find((t) => t.id === typeId)!;
  const { brut, remise, total } = calculCommunique(passages);

  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ref = nouvelleReference();
    const lignes = [
      `Référence : ${ref}`,
      `Émetteur : ${type.label} – ${f.get("nom")}`,
      `Contact : ${f.get("contact")}`,
      `Diffusion : du ${f.get("debut")} au ${f.get("fin")}`,
      type.payant
        ? `Passages : ${passages} – total ${xpf(total)} TTC (virement attendu)`
        : "Partenaire : diffusion sans paiement",
      "",
      "Texte à lire à l'antenne :",
      String(f.get("texte")),
    ];
    // Phase 1 : le communiqué part par e-mail à la rédaction.
    // Phase 2 : il sera enregistré dans l'espace pro (file « À diffuser »).
    if (site.emailContact) {
      window.location.assign(`mailto:${site.emailContact}?subject=${encodeURIComponent(
        `Communiqué ${ref} – ${type.label}`,
      )}&body=${encodeURIComponent(lignes.join("\n"))}`);
    }
    setEnvoye({ ref, total });
  }

  if (envoye) {
    return (
      <div className="flex flex-col gap-4 text-lg" role="status">
        <h2 className="large text-3xl">Māuruuru, c&apos;est noté</h2>
        <p className="leading-relaxed">
          Votre référence : <strong>{envoye.ref}</strong>. Gardez-la, elle vous sera demandée.
        </p>
        {!site.emailContact ? (
          // Tant que rien ne part à la rédaction, on ne demande aucun paiement
          <p className="leading-relaxed">[Démo : l&apos;e-mail de la rédaction n&apos;est pas réglé, rien n&apos;a été envoyé. Ne faites pas de virement.]</p>
        ) : type.payant ? (
          <div className="-mx-5 flex flex-col gap-2 bg-ciel px-5 py-6 sm:mx-0">
            <span className="font-semibold">Montant à virer : {xpf(envoye.total)} TTC</span>
            {site.iban ? <Rib libelle={envoye.ref} /> : <span>Demandez le RIB à la radio au 40 81 97 97 et indiquez votre référence dans le libellé.</span>}
            <span>Diffusion dès réception du virement.</span>
          </div>
        ) : (
          <p className="leading-relaxed">
            En tant que partenaire, votre communiqué est transmis directement à la rédaction.
          </p>
        )}
        <button type="button" onClick={() => setEnvoye(null)} className="min-h-12 self-start font-semibold text-roi underline decoration-2 underline-offset-4">
          Déposer un autre communiqué
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="flex flex-col gap-7">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-base font-semibold">Vous êtes</legend>
        <div className="flex flex-col">
          {types.map((t) => (
            <label
              key={t.id}
              className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-filet text-lg"
            >
              <input type="radio" name="type" value={t.id} checked={t.id === typeId} onChange={() => setTypeId(t.id)} className="h-5 w-5 accent-roi" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className={etiquette}>
        {type.nom}
        <input name="nom" required className={champ} autoComplete="organization" />
      </label>
      <label className={etiquette}>
        E-mail et téléphone
        <input name="contact" required className={champ} />
      </label>
      <label className={etiquette}>
        Texte du communiqué
        <textarea name="texte" required rows={5} placeholder="Ce que l'animateur lira à l'antenne" className={`${champ} py-3`} />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className={etiquette}>
          Du
          <input type="date" name="debut" required className={champ} />
        </label>
        <label className={etiquette}>
          Au
          <input type="date" name="fin" required className={champ} />
        </label>
      </div>

      {type.payant ? (
        <div className="-mx-5 flex flex-col gap-4 bg-ciel px-5 py-6 sm:mx-0">
          <span className="text-lg">
            {xpf(tarifCommunique.prixPassageTTC)} TTC par passage
          </span>
          <div className="flex items-center gap-3">
            <span className="flex-1 text-lg font-semibold" id="lib-passages">Nombre de passages</span>
            <button type="button" onClick={() => setPassages((p) => Math.max(1, p - 1))} aria-label="Un passage de moins" className="h-12 w-14 rounded-[18px] bg-white text-2xl font-semibold">−</button>
            <output aria-labelledby="lib-passages" className="min-w-7 text-center large text-3xl">{passages}</output>
            <button type="button" onClick={() => setPassages((p) => p + 1)} aria-label="Un passage de plus" className="h-12 w-14 rounded-[18px] bg-white text-2xl font-semibold">+</button>
          </div>
          {remise > 0 ? (
            <div className="flex justify-between gap-4 text-base">
              <span>Remise 20 % dès 10 passages ({xpf(brut)})</span>
              <span>− {xpf(remise)}</span>
            </div>
          ) : (
            <span className="text-base">−20 % sur le total à partir de 10 passages.</span>
          )}
          <div className="flex items-baseline justify-between gap-4 border-t-2 border-encre pt-4">
            <span className="whitespace-nowrap font-semibold">Total à virer</span>
            <span className="large whitespace-nowrap text-right text-xl sm:text-2xl" aria-live="polite">{xpf(total)} TTC</span>
          </div>
          <span className="text-base leading-relaxed">
            Après envoi, vous recevez le RIB de la radio et une référence à indiquer sur votre virement. Diffusion dès réception du virement.
          </span>
        </div>
      ) : (
        <div className="-mx-5 flex flex-col gap-1 bg-ciel px-5 py-6 text-lg sm:mx-0">
          <span className="font-semibold">Partenaire de la radio</span>
          <span className="leading-relaxed">Votre communiqué arrive directement à la rédaction.</span>
        </div>
      )}

      <button type="submit" className="min-h-14 rounded-[18px] bg-encre px-6 text-lg font-semibold text-white hover:bg-roi sm:self-start">
        Envoyer le communiqué
      </button>
    </form>
  );
}
