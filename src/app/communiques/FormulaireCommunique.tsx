"use client";

import { useState, type FormEvent } from "react";
import { calculCommunique, site, tarifCommunique, xpf } from "@/lib/config";

const types = [
  { id: "asso", label: "Association", payant: true, nom: "Nom de l'association" },
  { id: "perso", label: "Particulier", payant: true, nom: "Nom et prénom" },
  { id: "mer", label: "Compagnie maritime", payant: false, nom: "Nom de la compagnie" },
  { id: "ville", label: "Ville de Faa'a", payant: false, nom: "Service émetteur" },
] as const;

const champ =
  "min-h-12 rounded-xl border border-[#C8B193] bg-[#FBF7F1] px-3.5 text-base text-tapa";
const etiquette = "flex flex-col gap-1.5 text-[13px] font-semibold text-tapa-2";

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
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E6D6BF] bg-white p-5" role="status">
        <h2 className="font-titre text-xl font-bold">Māuruuru, c&apos;est noté</h2>
        <p className="text-sm leading-relaxed text-tapa-2">
          Votre référence : <strong>{envoye.ref}</strong>. Gardez-la, elle vous sera demandée.
        </p>
        {type.payant ? (
          <div className="flex flex-col gap-1.5 rounded-2xl bg-[#FCEDE4] p-4 text-sm text-tapa-2">
            <span className="font-bold text-[#7A3A1E]">Montant à virer : {xpf(envoye.total)} TTC</span>
            <span>IBAN : {site.iban || "[IBAN DE LA RADIO]"}</span>
            <span>Indiquez la référence <strong>{envoye.ref}</strong> dans le libellé du virement. Diffusion dès réception.</span>
          </div>
        ) : (
          <p className="rounded-2xl bg-[#DDF3EF] p-4 text-sm text-[#23423F]">
            En tant que partenaire, votre communiqué est transmis directement à la rédaction.
          </p>
        )}
        {!site.emailContact && (
          <p className="text-xs text-tapa-3">[Démo : l&apos;adresse e-mail de la rédaction n&apos;est pas encore réglée, rien n&apos;a été envoyé.]</p>
        )}
        <button type="button" onClick={() => setEnvoye(null)} className="min-h-11 self-start rounded-full border border-nuit px-4 text-sm font-semibold text-nuit">
          Déposer un autre communiqué
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="flex flex-col gap-4 rounded-3xl border border-[#E6D6BF] bg-white p-5">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[13px] font-semibold text-tapa-2">Vous êtes</legend>
        <div className="grid grid-cols-2 gap-2">
          {types.map((t) => (
            <label
              key={t.id}
              className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-2 text-center text-sm font-semibold ${
                t.id === typeId ? "border-2 border-nuit bg-nuit text-ecume" : "border border-[#C8B193] bg-[#FBF7F1] text-tapa"
              }`}
            >
              <input type="radio" name="type" value={t.id} checked={t.id === typeId} onChange={() => setTypeId(t.id)} className="sr-only" />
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
      <div className="grid grid-cols-2 gap-2.5">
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
        <div className="flex flex-col gap-3 rounded-2xl bg-[#FCEDE4] p-4">
          <span className="font-bold text-[#7A3A1E]">
            Communiqué payant · {xpf(tarifCommunique.prixPassageTTC)} TTC par passage
          </span>
          <div className="flex items-center gap-3">
            <span className="flex-1 text-sm font-semibold text-tapa-2" id="lib-passages">Nombre de passages</span>
            <button type="button" onClick={() => setPassages((p) => Math.max(1, p - 1))} aria-label="Un passage de moins" className="h-11 w-11 rounded-full border border-[#A07E5E] bg-white text-xl">−</button>
            <output aria-labelledby="lib-passages" className="min-w-7 text-center font-titre text-2xl font-bold">{passages}</output>
            <button type="button" onClick={() => setPassages((p) => p + 1)} aria-label="Un passage de plus" className="h-11 w-11 rounded-full border border-[#A07E5E] bg-white text-xl">+</button>
          </div>
          {remise > 0 ? (
            <div className="flex justify-between text-[13px] font-semibold text-[#0A4F4A]">
              <span>Remise 20 % dès 10 passages ({xpf(brut)})</span>
              <span>− {xpf(remise)}</span>
            </div>
          ) : (
            <span className="text-xs text-tapa-3">−20 % sur le total à partir de 10 passages.</span>
          )}
          <div className="flex items-baseline justify-between border-t border-[#EBC9B5] pt-2.5">
            <span className="text-sm font-semibold text-tapa-2">Total à virer</span>
            <span className="font-titre text-2xl font-extrabold text-[#7A3A1E]" aria-live="polite">{xpf(total)} TTC</span>
          </div>
          <span className="text-[13px] leading-relaxed text-tapa-2">
            Après envoi, vous recevez le RIB de la radio et une référence à indiquer sur votre virement. Diffusion dès réception du virement.
          </span>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5 rounded-2xl bg-[#DDF3EF] p-4">
          <span className="font-bold text-[#0A4F4A]">Partenaire de la radio</span>
          <span className="text-[13px] leading-relaxed text-[#23423F]">Votre communiqué arrive directement à la rédaction.</span>
        </div>
      )}

      <button type="submit" className="min-h-13 rounded-full bg-nuit text-[15px] font-bold text-ecume hover:bg-nuit-2">
        Envoyer le communiqué
      </button>
    </form>
  );
}
