// Contenu du site Le 7e art (français). Toutes les données éditables sont centralisées ici.
//
// ⚠️ À VÉRIFIER AVANT MISE EN LIGNE — les éléments suivants sont des propositions :
//   - noms des burgers, compositions et PRIX (marqués « prix indicatifs ») ;
//   - téléphone, e-mail, horaires et réseaux sociaux : laissés vides tant qu'ils ne sont pas
//     connus (les liens correspondants ne s'affichent pas quand la valeur est vide) ;
//   - les photos des pizzas, boissons et desserts sont des illustrations provisoires.

/** Lien de commande en ligne (Uber Eats, Deliveroo, site de click & collect…).
 *  Vide : les boutons « Commander » restent masqués. Renseigner une URL les fait apparaître
 *  dans la navigation, le hero, la formule et l'encart final. */
export const ORDER_URL = '';

const address = {
  street: '12 avenue Karl Marx',
  short: '12 av. Karl Marx',
  zip: '93000',
  city: 'Bobigny',
};

export const brand = {
  name: 'Le 7e art',
  company: 'Le 7e art',
  address,
  fullAddress: `${address.street}, ${address.zip} ${address.city}`,
  /** Téléphone affiché (ex. « 01 23 45 67 89 ») et lien tel: (ex. « tel:+33123456789 »). */
  phone: '',
  phoneHref: '',
  email: '',
  /** Horaires affichés sur la carte « Sur place » (ex. « 11 h 30 – 23 h »). */
  hours: '',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Le 7e art, ${address.street}, ${address.zip} ${address.city}`)}`,
};

export const nav = [
  { label: 'Carte', href: '/#menu' },
  { label: 'Le smash', href: '/#press' },
  { label: 'Nous trouver', href: '/#locations' },
  { label: 'L’ambiance', href: '/#guests' },
  { label: 'Questions', href: '/#faq' },
  { label: 'Contact', href: '/contact/' },
];

export const orderLabel = 'Commander';

export const hero = {
  label: 'Burgers, pizzas & desserts · Bobigny',
  title: 'Le fast-food',
  accent: 'fait son cinéma.',
  cta: 'Voir la carte',
  chickenAlt: 'Le Cascadeur, burger au poulet croustillant, salade et pickles',
  veganAlt: 'L’Indé, burger à la galette végétale, avocat, tomate et oignon mariné',
  doubleAlt: 'Le Culte, double steak smashé, double cheddar fondu et sauce maison',
};

export const marquee = [
  'Burgers smashés minute',
  'Pizzas généreuses',
  'Ice tea & thé hibiscus',
  'Tiramisu, marbré, fondant',
  '12 av. Karl Marx · Bobigny',
];

export const press = {
  words: ['Roule', 'Presse', 'Empile'],
  captions: [
    'Bœuf frais|roulé en boule · Pain brioché|toasté minute · Cheddar fondant|deux tranches',
    'Smashé sur la plaque|croûte bien dorée · Juteux à cœur|cuit à la commande · Prêt en quelques minutes|jamais d’avance',
    'Monté à la main|couche après couche · Sauce maison|la recette du 7e art · Servi bien chaud|sur place ou à emporter',
  ],
};

export type MenuItem = {
  name: string;
  /** Prix indicatif, à confirmer. */
  price: number;
  desc: string;
  /** Nom de fichier dans public/img (sans extension = .webp). */
  img: string;
  vegan?: boolean;
};

/** Chemin d'une image de public/img : « burger-double » → /img/burger-double.webp, « pizza.svg » → /img/pizza.svg */
export const imgSrc = (img: string) => `/img/${img.includes('.') ? img : img + '.webp'}`;

/** Étiquette affichée sur les produits sans viande. */
export const veggieLabel = 'Végé';

export const menu = {
  heading: ['La carte', 'à l’affiche.'],
  tabs: [
    {
      id: 'burgers',
      label: 'Burgers',
      items: [
        { name: 'Le Culte', price: 9.5, img: 'burger-double', desc: 'Double steak smashé, double cheddar, pickles, oignons et sauce maison.' },
        { name: 'Le Classique', price: 8.5, img: 'burger-works', desc: 'Steak smashé, cheddar, salade, tomate, oignon rouge et sauce maison.' },
        { name: 'Le Polar', price: 9, img: 'burger-onion', desc: 'Steak smashé sur des oignons fondants, cheddar et sauce au poivre.' },
        { name: 'Le Western', price: 10, img: 'burger-bacon', desc: 'Double steak, cheddar, bacon de bœuf croustillant et sauce barbecue.' },
        { name: 'Le Thriller', price: 9.5, img: 'burger-heat', desc: 'Double steak, cheddar, jalapeños, oignon cru et sauce piquante.' },
        { name: 'La Palme', price: 10.5, img: 'burger-truffle', desc: 'Double steak, emmental, crème à la truffe et oignons frits.' },
        { name: 'Le Cascadeur', price: 8.5, img: 'burger-bird', desc: 'Poulet pané croustillant, salade, pickles et sauce miel-piment.' },
        { name: 'L’Indé', price: 8.5, img: 'burger-green', vegan: true, desc: 'Galette végétale, avocat, tomate, oignon mariné et sauce aux herbes.' },
        { name: 'Le Mystère', price: 9, img: 'burger-shroom', vegan: true, desc: 'Champignon pané, fromage fondu, oignon mariné et moutarde douce.' },
      ] as MenuItem[],
    },
    {
      id: 'pizzas',
      label: 'Pizzas',
      items: [
        { name: 'Margherita', price: 9, img: 'pizza-margherita.svg', vegan: true, desc: 'Sauce tomate, mozzarella fondante, basilic frais et filet d’huile d’olive.' },
        { name: 'Reine', price: 11, img: 'pizza-reine.svg', desc: 'Sauce tomate, mozzarella, dinde fumée, champignons et origan.' },
        { name: '4 Fromages', price: 12, img: 'pizza-4-fromages.svg', vegan: true, desc: 'Mozzarella, chèvre, emmental et bleu sur une base tomate.' },
        { name: 'Orientale', price: 12, img: 'pizza-orientale.svg', desc: 'Sauce tomate, mozzarella, merguez, poivrons, oignons et olives.' },
        { name: 'Chicken BBQ', price: 12, img: 'pizza-chicken-bbq.svg', desc: 'Sauce barbecue, mozzarella, poulet rôti et oignons rouges.' },
        { name: 'Végétarienne', price: 11, img: 'pizza-vegetarienne.svg', vegan: true, desc: 'Sauce tomate, mozzarella, poivrons, champignons, olives et oignons.' },
      ] as MenuItem[],
    },
    {
      id: 'boissons',
      label: 'Boissons',
      items: [
        { name: 'Ice tea pêche', price: 3.5, img: 'drink-ice-tea-peche.svg', desc: 'Thé noir infusé puis glacé, une touche de pêche, servi avec glaçons.' },
        { name: 'Ice tea citron', price: 3.5, img: 'drink-ice-tea-citron.svg', desc: 'Notre thé glacé relevé de citron jaune, frais et désaltérant.' },
        { name: 'Thé hibiscus', price: 3.5, img: 'drink-hibiscus.svg', desc: 'Fleurs d’hibiscus infusées, légèrement sucrées, une feuille de menthe.' },
      ] as MenuItem[],
    },
    {
      id: 'desserts',
      label: 'Desserts',
      items: [
        { name: 'Tiramisu', price: 4.5, img: 'dessert-tiramisu.svg', desc: 'Crème au mascarpone, biscuits imbibés de café et cacao en poudre.' },
        { name: 'Marbré', price: 3.5, img: 'dessert-marbre.svg', desc: 'Gâteau moelleux vanille et chocolat, en tranche généreuse.' },
        { name: 'Fondant', price: 4.5, img: 'dessert-fondant.svg', desc: 'Fondant au chocolat au cœur coulant, servi tiède.' },
      ] as MenuItem[],
    },
  ],
};

/* ---------- Fiches produit (/carte/<slug>/) ---------- */

/** « L’Indé » → « l-inde », « Ice tea pêche » → « ice-tea-peche » */
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Libellés propres à chaque catégorie sur les fiches produit. */
export const categoryInfo: Record<string, { singular: string; inside: string; related: string }> = {
  burgers: { singular: 'Burger', inside: 'Dans le burger', related: 'Les autres burgers' },
  pizzas: { singular: 'Pizza', inside: 'Sur la pizza', related: 'Les autres pizzas' },
  boissons: { singular: 'Boisson', inside: 'Dans le verre', related: 'Les autres boissons' },
  desserts: { singular: 'Dessert', inside: 'Dans l’assiette', related: 'Les autres desserts' },
};

export type Product = MenuItem & { slug: string; href: string; cat: string; catLabel: string; index: number };

export const products: Product[] = menu.tabs.flatMap((t) =>
  t.items.map((it, index) => {
    const slug = slugify(it.name);
    return { ...it, slug, href: `/carte/${slug}/`, cat: t.id, catLabel: t.label, index };
  }),
);

export const productHref = (name: string) => `/carte/${slugify(name)}/`;

/** Découpe une description en ingrédients : « A, B et C. » → [« A », « B », « C »] */
export const ingredients = (desc: string) =>
  desc
    .replace(/\.$/, '')
    .split(/,\s*|\s+et\s+/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1));

/** Ce qu'on propose « pour compléter » selon la catégorie. */
export const pairWith: Record<string, string[]> = {
  burgers: ['boissons', 'desserts'],
  pizzas: ['boissons', 'desserts'],
  boissons: ['burgers', 'desserts'],
  desserts: ['boissons', 'pizzas'],
};

export const productPage = {
  back: 'Toute la carte',
  priceNote: 'Prix indicatif',
  veggieNote: 'Sans viande',
  served: 'Sur place ou à emporter',
  allergens: 'Allergènes : demandez la liste complète au comptoir, l’équipe vous renseigne.',
  formula: (price: number) => `En formule avec frites et boisson : ${euro(price + tray.extra)}`,
  pairTitle: 'Pour compléter',
  cta: 'Nous trouver',
  ctaMenu: 'Voir la carte',
  see: 'Voir la fiche',
  carteTitle: ['Toute', 'la carte.'],
  carteIntro: 'Burgers smashés, pizzas, boissons fraîches et desserts : choisissez, on s’occupe du reste.',
};

/* ---------- Panier ---------- */
export const cartText = {
  title: 'Panier',
  open: 'Panier',
  empty: 'Votre panier est vide',
  emptyHint: 'Ajoutez vos burgers, pizzas, boissons et desserts depuis la carte.',
  browse: 'Voir la carte',
  total: 'Total indicatif',
  note: 'Présentez ce récapitulatif au comptoir du 12 avenue Karl Marx : on prépare tout à la minute. Prix indicatifs, le total est confirmé sur place.',
  orderOnline: 'Commander en ligne',
  call: 'Appeler pour commander',
  sendMail: 'Envoyer la commande par e-mail',
  directions: 'Itinéraire',
  clear: 'Vider le panier',
  add: 'Ajouter au panier',
  addShort: 'Ajouter',
  see: 'Voir le panier',
};

/* ---------- Page contact ---------- */
export const contact = {
  heading: ['Nous', 'contacter.'],
  intro: 'Une question, une commande pour un groupe ou un événement ? Passez au comptoir ou écrivez-nous : l’équipe vous répond avec plaisir.',
  visitTitle: 'Venir au 7e art',
  visitText: 'Sur place ou à emporter, au cœur de Bobigny.',
  hoursFallback: 'Horaires à jour sur Google Maps',
  formTitle: 'Écrivez-nous',
  formIntro: 'Votre message s’ouvre dans votre messagerie, prêt à être envoyé.',
  subjects: ['Question', 'Commande pour un groupe', 'Événement / anniversaire', 'Autre'],
  send: 'Envoyer le message',
  noFormTitle: 'Le plus simple : passez nous voir',
  noFormText: 'Pour une commande de groupe, un événement ou une question sur la carte, l’équipe vous répond directement au comptoir.',
  faqLink: 'Consulter les questions fréquentes',
};

export const tray = {
  label: 'Formule',
  headingStart: 'En',
  headingAccent: 'formule.',
  text: 'Prenez n’importe quel burger : frites et boisson en plus pour 3,50 €, soit 1,50 € de moins qu’à l’unité.',
  selectionText: 'avec frites et la boisson de votre choix',
  extra: 3.5,
  stickerTop: 'Économie',
  stickerBottom: '1,50 €',
  buttonLabel: 'Commander cette formule',
  drinkImg: 'drink-ice-tea-peche.svg',
  drinkAlt: 'Ice tea pêche',
  items: [
    { chip: 'Culte', name: 'Le Culte', price: 9.5, img: 'burger-double' },
    { chip: 'Classique', name: 'Le Classique', price: 8.5, img: 'burger-works' },
    { chip: 'Polar', name: 'Le Polar', price: 9, img: 'burger-onion' },
    { chip: 'Western', name: 'Le Western', price: 10, img: 'burger-bacon' },
    { chip: 'Thriller', name: 'Le Thriller', price: 9.5, img: 'burger-heat' },
    { chip: 'Palme', name: 'La Palme', price: 10.5, img: 'burger-truffle' },
    { chip: 'Cascadeur', name: 'Le Cascadeur', price: 8.5, img: 'burger-bird' },
    { chip: 'Indé', name: 'L’Indé', price: 8.5, img: 'burger-green', vegan: true },
    { chip: 'Mystère', name: 'Le Mystère', price: 9, img: 'burger-shroom', vegan: true },
  ],
};

export type Spot = {
  name: string;
  img: string;
  badge: string;
  facts: { label: string; value: string }[];
  cta: { label: string; href: string };
};

export const locations = {
  heading: ['On vous attend', 'à Bobigny.'],
  count: '3',
  line: 'façons de se régaler',
  note: `${address.short}, ${address.city}`,
  items: [
    {
      name: 'Sur place',
      img: 'kitchen-oldtown',
      badge: 'Salle & comptoir',
      facts: [
        { label: 'Adresse', value: address.short },
        { label: 'Ville', value: `${address.zip} ${address.city}` },
        { label: 'Horaires', value: brand.hours || 'Sur Google Maps' },
      ],
      cta: { label: 'Itinéraire', href: brand.mapsUrl },
    },
    {
      name: 'À emporter',
      img: 'kitchen-northgate',
      badge: 'Prêt en quelques minutes',
      facts: [
        { label: 'Commande', value: brand.phone ? `Au ${brand.phone}` : 'Au comptoir' },
        { label: 'Cuisson', value: 'À la minute' },
        { label: 'Retrait', value: address.short },
      ],
      cta: brand.phoneHref ? { label: 'Appeler', href: brand.phoneHref } : { label: 'Itinéraire', href: brand.mapsUrl },
    },
    {
      name: 'Entre amis',
      img: 'kitchen-parkside',
      badge: 'Pizzas à partager',
      facts: [
        { label: 'Formule', value: 'Burger, frites, boisson' },
        { label: 'Pizzas', value: 'Six recettes' },
        { label: 'Desserts', value: 'Trois douceurs' },
      ],
      cta: { label: 'Voir la carte', href: '/#menu' },
    },
  ] as Spot[],
};

export const guests = {
  heading: ['Chaque repas,', 'une séance.'],
  big: '7e',
  text: 'Votre avis compte : notez-nous sur Google',
  reviewUrl: brand.mapsUrl,
  /** Légendes de l'ambiance (ce ne sont pas des avis clients). */
  scenes: [
    'Le burger qui crève l’écran.',
    'Une pizza, deux parts, zéro entracte.',
    'Pause thé hibiscus entre deux bouchées.',
    'Le smash, toujours en version originale.',
    'Un fondant tiède pour le générique de fin.',
    'Entre potes, la meilleure séance de la semaine.',
  ],
};

export const faq = {
  heading: ['Questions', 'fréquentes.'],
  text: 'Autre chose ? Passez nous voir, l’équipe vous répond avec plaisir.',
  cta: 'Itinéraire',
  items: [
    { q: 'Faut-il réserver ?', a: 'Non, venez quand vous voulez : on vous accueille au comptoir, pour manger sur place ou à emporter.' },
    { q: 'Où vous trouver ?', a: 'Au 12 avenue Karl Marx, à Bobigny (93000). Le bouton « Itinéraire » vous y guide en un clic.' },
    { q: 'Que trouve-t-on à la carte ?', a: 'Des burgers smashés, des pizzas, de l’ice tea et du thé hibiscus, et trois desserts : tiramisu, marbré et fondant.' },
    { q: 'Des options sans viande ?', a: 'Oui : L’Indé et Le Mystère côté burgers, la Margherita, la 4 Fromages et la Végétarienne côté pizzas.' },
    { q: 'Quels allergènes dans vos plats ?', a: 'Pains, pâte à pizza, fromages et sauces peuvent contenir gluten, lait, œuf ou moutarde. Demandez la liste complète au comptoir.' },
    { q: 'Peut-on commander pour un groupe ?', a: 'Oui. Prévenez-nous au comptoir si vous êtes nombreux : on prépare burgers et pizzas pour que tout arrive en même temps.' },
  ],
};

export const pickup = {
  heading: ['Une faim ?', 'Action !'],
  text: 'Burgers, pizzas, boissons et desserts vous attendent au 12 avenue Karl Marx, à Bobigny.',
  cta: 'Nous trouver',
  boxAlt: 'Boîte à emporter Le 7e art avec un burger et des frites',
  ways: [
    { name: 'Sur place', text: 'Installez-vous, on s’occupe du reste.' },
    { name: 'À emporter', text: 'Commandez au comptoir, repartez au chaud.' },
    { name: 'À partager', text: 'Pizzas et formules pour toute la bande.' },
  ],
};

export const footer = {
  text: 'Burgers smashés, pizzas, boissons et desserts, au 12 avenue Karl Marx à Bobigny.',
  columns: [
    {
      title: 'Carte',
      links: [
        { label: 'Burgers', href: '/carte/#burgers' },
        { label: 'Pizzas', href: '/carte/#pizzas' },
        { label: 'Boissons et desserts', href: '/carte/#boissons' },
      ],
    },
    {
      title: 'Venir',
      links: [
        { label: address.short, href: brand.mapsUrl },
        { label: `${address.zip} ${address.city}`, href: brand.mapsUrl },
        { label: 'Itinéraire', href: brand.mapsUrl },
      ],
    },
    {
      title: 'Le 7e art',
      links: [
        { label: 'Le smash', href: '/#press' },
        { label: 'La formule', href: '/#tray' },
        { label: 'L’ambiance', href: '/#guests' },
      ],
    },
    {
      title: 'Infos',
      links: [
        ...(brand.phone ? [{ label: brand.phone, href: brand.phoneHref }] : []),
        ...(brand.email ? [{ label: 'Écrivez-nous', href: `mailto:${brand.email}` }] : []),
        { label: 'Contact', href: '/contact/' },
        { label: 'Questions', href: '/#faq' },
        { label: 'Mentions légales', href: '/legal/imprint/' },
      ],
    },
  ],
  copyright: '© 2026 Le 7e art',
  legal: [
    { label: 'Confidentialité', href: '/legal/privacy/' },
    { label: 'Conditions', href: '/legal/terms/' },
    { label: 'Mentions légales', href: '/legal/imprint/' },
  ],
  /** Renseigner les adresses des comptes ; une pastille n'apparaît que si son lien est rempli. */
  social: [
    { label: 'Instagram', href: '', icon: 'instagram' },
    { label: 'TikTok', href: '', icon: 'tiktok' },
    { label: 'Facebook', href: '', icon: 'facebook' },
  ],
};

export const euro = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; // espace insécable
