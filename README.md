# Le 7e art — site vitrine (Astro)

Site vitrine de **Le 7e art**, restauration rapide au 12 avenue Karl Marx, 93000 Bobigny
(burgers, pizzas, ice tea, thé hibiscus, tiramisu, marbré, fondant).

Il reprend la structure, la mise en page et les animations du template « Hotpress », reconstruit en Astro
sans aucune dépendance à Framer (ni runtime, ni React, ni Framer Motion). Les animations sont en CSS et
en petits scripts TypeScript.

## Démarrer

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # site statique dans dist/
npm run preview
```

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/data/site.ts` | **Tous les textes**, la carte et les prix, l'adresse, la FAQ, les liens. C'est le fichier à modifier pour faire évoluer le contenu. |
| `src/data/icons.ts` | Icônes SVG, dont le logo Le 7e art (`logoMark`). |
| `src/components/` | Une section = un composant : `Nav`, `Hero`, `Marquee`, `PressLine`, `Menu`, `Tray`, `Locations`, `Guests`, `Faq`, `Pickup`, `Footer`. |
| `src/layouts/` | `Base.astro` (balises meta, polices, nav + pied de page) et `Legal.astro` (pages légales). |
| `src/scripts/` | Moteur d'animation : `reveal.ts` (apparitions au scroll, titres mot à mot, compteurs), `slider.ts` (carrousels), `pressline.js` (la scène « Le smash » pilotée par le scroll). |
| `src/styles/global.css` | Couleurs, typographie, boutons, apparitions. La couleur d'accent (`--yellow`) est le pêche du logo, `#ecbf97`. |
| `public/` | Images, polices (Titan One, Archivo, Libre Baskerville pour le logo), favicon, image de partage. |
| `tools/illustrations.py` | Génère les visuels provisoires (pizzas, boissons, desserts) de `public/img/*.svg`. |

Points de rupture : bureau ≥ 1200 px, tablette 810–1199 px, mobile ≤ 809 px.

## À compléter

Les informations suivantes ne sont pas encore connues. Tant qu'elles sont vides dans `src/data/site.ts`,
les éléments correspondants sont simplement masqués :

- **Téléphone, e-mail, horaires** (`brand.phone`, `brand.email`, `brand.hours`) ;
- **Réseaux sociaux** (`footer.social`) ;
- **Lien de commande en ligne** (`ORDER_URL`) : affiche les boutons « Commander » et le prix de la formule ;
- **Carte et prix réels** : les noms des burgers et les prix actuels sont indicatifs ;
- **Photos** : les pizzas, boissons et desserts sont des illustrations provisoires (`public/img/*.svg`) ;
  les photos des burgers, de l'ambiance et des devantures viennent du template. Pour remplacer une image,
  déposez la photo dans `public/img/` et changez le champ `img` dans `src/data/site.ts`
  (« nom » → `nom.webp`, ou nom complet avec extension, par exemple `pizza-reine.jpg`) ;
- **Mentions légales** : `/legal/imprint/` contient des champs `[à compléter]` (forme juridique, SIRET, directeur de publication) ;
- **Domaine** : remplacez `site` dans `astro.config.mjs` (URL canonique et image de partage).

## Déploiement (Cloudflare Workers)

Le Worker `restaurant-site` est relié à ce dépôt (branche `main`) : chaque push publie le site sur
https://restaurant-site.etxeko.workers.dev/. `npx wrangler deploy` lance `npm run build` puis publie `dist/`
(voir `wrangler.jsonc`). La version de Node (≥ 22.23.4, exigée par Astro) est fixée par `.nvmrc` / `.node-version`.

## Note technique

`astro.config.mjs` force `vite.tsconfig` vers le `tsconfig.json` de ce dossier (le site a d'abord été
développé dans un sous-dossier d'un autre dépôt ; ce réglage reste sans effet ici).
