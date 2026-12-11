# Ostéopathie à Saint-Jeoire

**Projet étudiant · Refonte front-end non officielle**

Next.js 16 · React 19 · TypeScript · Tailwind CSS

Refonte du site vitrine d’un cabinet d’ostéopathie à Saint-Jeoire. L’objectif est de permettre aux visiteurs de trouver rapidement, depuis un téléphone comme depuis un ordinateur, les types de consultation, les ressources pour les parents et les informations pratiques du cabinet.

![Page d’accueil de la refonte avec le menu, le bouton de rendez-vous et le portrait de la praticienne](docs/apercu-accueil.jpg)

## Travail réalisé

| Partie du site | Réalisation |
| --- | --- |
| [Accueil et navigation](app/page.tsx) | Hiérarchie des contenus revue, palette crème et vert olive, menu adapté aux petits écrans et appels à l’action visibles. |
| [Galerie](app/galerie/page.tsx) | Filtres par catégorie et visionneuse avec navigation entre les images. |
| [Diplômes et formations](app/diplomes-formations/page.tsx) | Fiches consultables en fenêtre modale, accompagnées d’aperçus floutés. |
| [Contact](app/contact/page.tsx) | Liens directs vers le téléphone et l’e-mail, sélection du type de consultation et carte avec lien d’itinéraire. |

## Choix techniques

- **Architecture.** Neuf pages avec l’App Router de Next.js. Les routes et les contenus se trouvent dans [`app/`](app/), les éléments partagés dans [`components/`](components/) et les médias dans [`public/`](public/).
- **Lisibilité et clavier.** Les contrastes des options du menu déroulant et des boutons de contact ont été vérifiés dans le navigateur. Le menu principal se ferme avec la touche Échap.
- **Carte.** Le composant [de localisation](components/google-map.tsx) intègre OpenStreetMap avec un repère fixe. Cette approche permet d’afficher la carte sans clé d’API ni géocodage à l’ouverture de la page.

## Lancer le projet

**Prérequis** · Node.js 22 et npm. Le site se lance sans variables d’environnement.

```bash
git clone https://github.com/nathan-caradot/site-pour-une-osteopathe.git
cd site-pour-une-osteopathe
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). La carte et les ressources externes nécessitent une connexion Internet.

| Commande | Utilité |
| --- | --- |
| `npm run lint` | Analyser le code avec ESLint. |
| `npm run typecheck` | Vérifier les types TypeScript. |
| `npm run build` | Compiler et vérifier la version de production. |
| `npm start` | Servir la version compilée après `npm run build`. |

## Périmètre et crédits

Le projet est une démonstration front-end. Le formulaire de rendez-vous illustre le parcours de contact et ne transmet aucune demande au cabinet. Pour un rendez-vous réel ou des informations à jour, consulter le [site officiel d’Aurélie Laurençon](https://www.aurelie-laurencon-osteopathe.fr/).

Photographies de présentation par Le Regard de Nicole. Données cartographiques issues d’[OpenStreetMap](https://www.openstreetmap.org/copyright). Les médias de tiers restent soumis aux droits de leurs auteurs.
