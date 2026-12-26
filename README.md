# Radio Tefana – site public (PWA)

Site installable sur téléphone : écoute du direct 24 h/24, vidéo du studio,
histoire de la radio et de Faa'a, communiqués (1 500 XPF TTC par passage,
−20 % dès 10 passages), dons et mentions légales.

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Direct radio, vidéo du studio, programmes, Faa'a, lien Facebook |
| `/histoire` | Histoire de la radio et écosystème de Faa'a |
| `/communiques` | Dépôt de communiqué avec calcul du prix TTC |
| `/dons` | Don ponctuel ou mensuel (carte, PayPal, virement – pas de chèque) |
| `/mentions-legales` | Mentions légales, données personnelles, cookies |

## Réglages (variables d'environnement)

À renseigner dans Vercel : projet > **Settings** > **Environment Variables**.
Tant qu'une valeur est vide, la fonction affiche « bientôt ».

| Nom | Ce qu'il faut coller | Exemple |
| --- | --- | --- |
| `NEXT_PUBLIC_STREAM_URL` | Adresse du flux audio (en **https**) | `https://exemple.com/live.mp3` |
| `NEXT_PUBLIC_FACEBOOK_URL` | Adresse de la page Facebook | `https://www.facebook.com/...` |
| `NEXT_PUBLIC_VIDEO_EMBED_URL` | Lien « intégrer » du direct YouTube | `https://www.youtube.com/embed/live_stream?channel=...` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail qui reçoit les communiqués | `redaction@...` |
| `NEXT_PUBLIC_IBAN` | IBAN affiché pour les virements | `FR76 ...` |
| `NEXT_PUBLIC_PAYPAL_DONATE_URL` | Lien du bouton de don PayPal | `https://www.paypal.com/donate/?hosted_button_id=...` |

Après chaque changement de variable : **Deployments** > dernier déploiement > **Redeploy**.

## Tarif des communiqués

Dans `src/lib/config.ts`, bloc `tarifCommunique`.

## Lancer en local (facultatif)

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## À venir (phase 2)

Espace pro avec connexion : régie publicitaire (export Sage 100), heures,
congés et dates d'arrêt maladie (export vers EDEC Tahiti), communiqués reçus,
préparation des déclarations DICP (TVA, CST, impôt sur les transactions).
