// Tous les réglages du site, modifiables sans toucher au code :
// on les renseigne dans Vercel (Settings > Environment Variables).
// Une valeur vide = la fonction correspondante s'affiche en « bientôt disponible ».

export const site = {
  nom: "Radio Tefana",
  sousTitre: "Te Reo o Tefana, Faa'a",
  urlFlux: process.env.NEXT_PUBLIC_STREAM_URL ||
    "https://hosting.radiomedia.fr:3485/stream",
  urlFacebook:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://www.facebook.com/",
  urlVideo: process.env.NEXT_PUBLIC_VIDEO_EMBED_URL ?? "",
  emailContact: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  // Compte public de l'association, pour les dons et les communiqués
  titulaire: "ASS TE REO O TEFANA",
  iban: process.env.NEXT_PUBLIC_IBAN ?? "",
  bic: process.env.NEXT_PUBLIC_BIC ?? "",
  urlDonPaypal: process.env.NEXT_PUBLIC_PAYPAL_DONATE_URL ?? "",
};

// Tarifs des communiqués payants (TTC, en francs Pacifique)
export const tarifCommunique = {
  prixPassageTTC: 1500,
  seuilRemise: 10, // à partir de ce nombre de passages
  tauxRemise: 0.2, // 20 % sur le total
};

export function calculCommunique(passages: number) {
  const brut = tarifCommunique.prixPassageTTC * passages;
  const remise =
    passages >= tarifCommunique.seuilRemise
      ? Math.round(brut * tarifCommunique.tauxRemise)
      : 0;
  return { brut, remise, total: brut - remise };
}

export function xpf(n: number) {
  return `${Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ")} F CFP`;
}
