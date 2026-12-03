# Onda — Dashboard de transfert d'argent (prototype Next.js)

Prototype interactif d'application **de transfert d'argent** : un dashboard type néobanque (solde, comptes, actions rapides, relevé, carte), avec un parcours d'envi complet — **Destinataires → Montant (clavier calculatrice) → Confirmation → le montant vole dans le relevé**.

Marque fictive « Onda », sans aucune référence à une banque existante. Design system sombre (#090909) inspiré du shot Dribbble *« Chat – Send money, Send message »* (palette, typographie Geist, pilules, clavier calculatrice), réappliqué à une structure de dashboard.

## Lancer

```bash
npm install
npm run dev      # http://localhost:3000  (ne pas utiliser 127.0.0.1 en dev : HMR bloqué)
```

> Next.js 16 : ouvrez bien `http://localhost:3000` (ou le host de preview). Via `http://127.0.0.1:3000`, `allowedDevOrigins` bloque le hot-reload et la page ne s'hydrate pas (clics inertes).

## Déploiement Vercel

Le prototype est en ligne sur le compte Vercel de l'utilisateur (team `LTDS`, projet **onda**) :

- **Production : <https://onda-two-mu.vercel.app>** (alias `onda-two-mu.vercel.app`)
- Dashboard : <https://vercel.com/ltds2/onda>

Réglages du projet : framework **Next.js**, build `npm run build`, install `node unpack.cjs && npm install`.

> `package.json` et `tsconfig.json` ont été téléversés via l'API Vercel (déploiement sans Git), qui refuse un contenu JSON dans `files[].data`. Le script `unpack.cjs` (copie dans `/home/user/tools/deploy/unpack.cjs`) les écrit à l'étape d'installation ; il contient les mêmes versions que le `package.json` local (dépendances verrouillées). Pour un déploiement via Git, remettre simplement `npm install` comme commande d'installation.
>
> Les URL `*-ltds2.vercel.app` (deployments / previews) sont protégées par *Vercel Authentication* (login Vercel requis) ; l'alias de production est public. Se désactiver dans *Project → Settings → Deployment Protection*.

## Écrans

| Onglet | Contenu |
| --- | --- |
| **Accueil** | Avatar + nom, 👁 masquer les soldes, 🔔, sélecteur de compte (Principal / Épargne / Euro), solde en grand, actions rapides **Envoyer · Demander · Ajouter · Échanger**, carrousels de comptes (+ « Nouveau compte » ; la carte sélectionnée porte une **coche bleue**, sans contour), liste **Transactions** groupées (Aujourd'hui / Hier / dates) |
| **Paiements** | Recherche, filtres Tous / Envoyés / Reçus / En attente, même relevé |
| **Cartes** | Carrousel (fond noir) : carte active centrée en portrait, voisines qui dépassent, nom + description, bouton blanc « Obtenir cette carte gratuitement » ; cartes Standard (dégradé bleu → magenta, Mastercard), Pride et Pansexuel (rayures, Visa). Clic sur la carte active → **détail plein écran** : ×, carte en grand avec la suivante qui dépasse, actions rondes **Détails** (numéro complet) / **Geler** (overlay « Gelée ») / **Paramètres**, dernières opérations (Starbucks, Airbnb, Apple) + « Tout voir » |
| **Hub** | Profil (Awa Hounkpatin, @awa, offre Standard), Profil / Sécurité / Notifications / Préférences / Aide / Se déconnecter |

## Parcours de transfert

1. **Destinataires** — « Envoyer » ou « Demander » : recherche par nom / @pseudo, « Récents » (avatars), « Tous les contacts » triée A→Z, création d'un nouveau destinataire si aucun match.
2. **Montant** — clavier calculatrice `+ − × ÷ =` (priorité × ÷, `⌫`, `.`), taille du montant adaptative, « Sans frais », compte débité (feuille basse), note + émojis 🍻 🍽️ 🎉 ⛽ 🏠 ❤️, 📅 **Planifier** (Envoyer maintenant / Dans 1 heure / Demain · 09:00) — uniquement pour « Envoyer ». « Ajouter » (carte •••• 4821, Instantané · Sans frais) et « Échanger » (GBP → EUR 1,1842, ≈ conversion en direct) ouvrent directement l'écran montant.
3. **Confirmation** — ✓ animé (vert pour un envoi, bleu #8CA3F0 pour une demande), montant, destinataire, détail (Vers/De, Compte, Note, Quand, Frais, Statut, Référence), bouton **Terminé**.
4. **Retour Accueil** — l'écran se dissout et **le montant vole** (morphing 0,6 s, `cubic-bezier(0.32, 0.72, 0, 1)`) jusqu'à sa ligne dans « Transactions » ; la ligne s'illumine brièvement. Le solde du compte est mis à jour (une demande reste **En attente** en gris ; un envoi planifié est **Planifié**).

Clavier physique pris en charge sur desktop : chiffres, `+ - * /`, `Entrée` (= / envoyer), `⌫`, `Échap` (retour).

## Personnalisation

Tout ce qui est « marque / locale » vit dans `src/lib/config.ts` :

```ts
export const BRAND = "Onda";
export const ACCOUNTS = [
  { id: "main",    name: "Principal", symbol: "£", code: "GBP", balance: 12480.6 },
  { id: "savings", name: "Épargne",   symbol: "£", code: "GBP", balance: 8920 },
  { id: "euro",    name: "Euro",    flag: "🇪🇺", symbol: "€", code: "EUR", balance: 2480.6 },
];
export const EXCHANGE = { from: "GBP", to: "EUR", rate: 1.1842 };
export const CARD = { number: "5321 1234 5678 4821", last4: "4821", expiry: "09/29" };
export const ME = { name: "Awa Hounkpatin", firstName: "Awa", handle: "@awa", avatar: ME_AVATAR, plan: "Standard" };
export const CONTACTS = [ /* id, name, handle, initials, avatar?, color */ ];
```

**Interface 100 % française** : tous les libellés viennent de `src/lib/strings.ts` ; montants au format `fr-FR` avec le symbole après le montant (« 12 480,60 £ », « −25,00 £ », signe moins U+2212, espace fine U+202F) ; heure 24 h ; groupes « Aujourd'hui » / « Hier » / « lun. 30 nov. » (`src/lib/time.ts`) ; `<html lang="fr">`.

Pour passer en FCFA (Bénin) : `symbol: "FCFA"`, `code: "XOF"`, soldes adaptés, drapeau 🇧🇯, et `EXCHANGE` vers la devise souhaitée. Les textes de l'interface sont centralisés dans `src/lib/strings.ts`.

## Architecture

```
src/
  app/
    page.tsx           PhoneFrame + <App key={nonce} /> (nonce = Réinitialiser la démo)
    layout.tsx         Geist, metadata, viewport
    globals.css        Tailwind 4, fond #e4e4e9, .no-scrollbar, .caret
  lib/
    config.ts          marque, comptes, carte, profil, contacts, taux de change
    strings.ts         tous les libellés UI
    types.ts          Transaction, Step (recipients | amount | success), Tab, AmountPayload
    demo.ts           relevé initial (9 transactions, logos image / initiales / emoji / icône)
    amount.ts         reducer calculateur (press, result, evaluate) + formatMoney / formatSigned / formatAmount
    geom.ts, time.ts  cn, toRelative, uid, vibrate · heure
  components/
    PhoneFrame.tsx     cadre iPhone (status bar : heure réelle 24 h, home indicator, scale auto) + mode mobile plein écran
    icons.tsx         icônes SVG stroke (Home, Payments, Card, Hub, ArrowUpRight, ArrowDownLeft, Plus, Swap, …)
    Sheets.tsx        Sheet (bottom sheet), AccountSheet, ScheduleSheet, TransactionSheet, TxLogo, amountTone
    Keypad.tsx        clavier calculatrice (data-key sur chaque touche)
    MorphLayer.tsx    clone du montant qui vole vers la ligne du relevé
    Toast.tsx         pilule de message
    app/
      App.tsx         orchestrateur : onglets, comptes, relevé, pile d'étapes, morphs, reset
      TabBar.tsx      Accueil / Paiements / Cartes / Hub
      HomeTab.tsx · PaymentsTab.tsx · CardsTab.tsx · HubTab.tsx
      TransactionList.tsx  groupes + lignes (data-tamount = cible du morph)
      FlowOverlay.tsx      pile d'écrans (push/pop/dismiss, translations horizontales)
      flow/RecipientsScreen.tsx · flow/AmountScreen.tsx · flow/SuccessScreen.tsx
```

### Fonctionnement du morph

1. `AmountScreen` transmet le `DOMRect` du montant (`amountRef`) dans `AmountPayload`.
2. `SuccessScreen` fait de même avec son montant (`amountRef`) au clic sur **Done**.
3. `App.finish()` enregistre l'origine, ferme la pile (`dismiss` : fondu), repasse sur **Home**, et marque la nouvelle transaction `revealed: false` (le montant de la ligne est masqué).
4. Un `useLayoutEffect` cherche `[data-tamount="<txId>"]`, mesure sa position et déclenche `MorphLayer` : le clone part du rectangle d'origine (fontSize 44) et atterrit sur la cellule du relevé (fontSize 15, couleur blanc / vert / gris selon le type).
5. À l'arrivée : `revealed: true, fresh: true` → la ligne s'illumine puis s'estompe.

## Design system

- **Fonds** : extérieur `#E4E4E9`, écran `#090909`, surfaces `#1C1C1E`, touches `#2C2C2E` / `#3A3A3C`.
- **Texte** : blanc, secondaire `#A3A1A7`, tertiaire `#5B5B5C`. Montants reçus `#4ADE80`, pending gris, accent bleu `#8CA3F0`.
- **Palette contacts** : aubergine `#522236`, violet `#7B5F96`, verts / bleus / orangés désaturés.
- **Typo** : Geist, `tabular-nums` pour tous les montants, tracking serré sur les gros chiffres.
- **Formes** : pilules (boutons, tags), cartes `rounded-2xl`, bouton principal blanc plein sur fond noir.
- **Mouvement** : `cubic-bezier(0.32, 0.72, 0, 1)` partout (transitions d'écrans, morphs), spring pour le ✓ de confirmation, `vibrate()` léger sur la confirmation.

## Tests Playwright (hors projet)

`/home/user/tools/shot.mjs` parcourt tout le prototype (envoi avec calcul `25 + 3 × 2 =`, note + emoji, planification, changement de compte, confirmation, morph, détail de transaction, masquage des soldes, onglets, demande, Add money, Exchange, viewport mobile) et écrit ~30 captures dans `/home/user/tools/shots/`. À lancer avec le serveur dev démarré :

```bash
cd /home/user/tools && node shot.mjs
```
