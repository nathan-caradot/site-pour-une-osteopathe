# Ostéopathie à Saint-Jeoire — Refonte non officielle

> **Projet étudiant.** Ce site est une proposition de refonte du site vitrine d’Aurélie Laurençon, ostéopathe à Saint-Jeoire en Faucigny. Il s’agit d’une démonstration distincte du site officiel. Pour connaître les horaires à jour ou prendre un rendez-vous réel, consultez le [site officiel du cabinet](https://www.aurelie-laurencon-osteopathe.fr/).

## Présentation

Le projet reprend les principales rubriques d’un site de cabinet et propose une navigation plus claire entre les consultations, le parcours de l’ostéopathe, les ressources pour les parents et les informations pratiques. La refonte donne plus de place aux photographies et adopte une palette crème et vert olive. La mise en page s’adapte aux ordinateurs, tablettes et téléphones.

L’exercice porte sur la refonte d’une interface existante, la mise en place de plusieurs pages avec Next.js et la vérification des interactions au clavier, de la lisibilité et de l’espacement des contrôles.

## Fonctionnalités

- Accueil avec présentation du cabinet et accès aux différentes rubriques.
- Menu de navigation adapté aux petits écrans et refermable avec la touche Échap.
- Galerie avec filtres par catégorie et visionneuse pour parcourir les photos.
- Fiches des diplômes et formations consultables dans une fenêtre modale.
- Ressources pour les parents avec liens vers des documents externes.
- Page Contact avec raccourcis téléphone et e-mail, carte OpenStreetMap et lien d’itinéraire.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil et présentation des accompagnements |
| `/aurelie-laurencon` | Présentation et parcours de l’ostéopathe |
| `/pediatrie-perinatalite` | Présentation de la pédiatrie et de la périnatalité |
| `/bilan-postural` | Présentation du bilan postural |
| `/k-taping` | Présentation du K-Taping |
| `/galerie` | Galerie de photos et d’illustrations |
| `/ressources-parents` | Ressources et documents pour les parents |
| `/diplomes-formations` | Diplômes, certificats et formations |
| `/contact` | Informations pratiques, formulaire de démonstration et carte |

## Technologies

- **Next.js 16.5.1** et **React 19.3.1** pour le routage et l’interface.
- **TypeScript** pour le typage et **ESLint** pour l’analyse du code.
- **Tailwind CSS 3** et CSS pour les styles et les mises en page.
- **Radix UI**, **Framer Motion** et **Lucide React** pour les composants d’interface, les animations et les icônes.
- **OpenStreetMap** pour la carte intégrée et un lien externe **Google Maps** pour l’itinéraire.

## Démarrage en local

Prérequis : **Node.js 22 recommandé**, avec npm. Ouvrez un terminal à la racine du dossier, là où se trouve `package.json`, puis lancez :

```bash
npm ci
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). Next.js recharge les changements pendant le développement. L’installation utilise le fichier `package-lock.json`. Le projet démarre sans fichier `.env` ni clé d’API. Une connexion Internet est nécessaire pour afficher la carte et consulter les documents externes.

Pour lancer la version de production en local, arrêtez le serveur de développement, puis exécutez :

```bash
npm run build
npm start
```

| Commande | Utilité |
| --- | --- |
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile le site pour la production et vérifie les types |
| `npm start` | Lance le site compilé |
| `npm run lint` | Analyse le code avec ESLint |
| `npm run typecheck` | Vérifie les types TypeScript |

## Organisation du code

```text
app/                        Pages du site et fichiers de mise en page
  layout.tsx                Mise en page racine et métadonnées
  page.tsx                  Page d’accueil
  globals.css               Styles et palette du site
  contact/page.tsx          Coordonnées, actions rapides et formulaire
components/
  navigation.tsx            En-tête et menu
  footer.tsx                Pied de page commun
  google-map.tsx            Carte OpenStreetMap et lien d’itinéraire
  ui/                       Composants d’interface réutilisables
public/                     Photos, illustrations et documents visuels
hooks/                      Hooks React
lib/                        Fonctions utilitaires
```

Le site utilise l’**App Router**. Chaque dossier dans `app/` qui contient un `page.tsx` correspond à une adresse du site. Les contenus sont définis dans les fichiers des pages. React gère les interactions dans le navigateur, notamment l’ouverture du menu, les filtres de la galerie et les fiches de formation. Le projet fonctionne sans base de données ni API interne.

Les actions rapides utilisent les liens `tel:` et `mailto:` pour ouvrir l’application de téléphone ou de messagerie de l’appareil. La carte affiche un repère fixe dans une intégration OpenStreetMap, sans appel de géocodage lors de la visite. Le lien d’itinéraire ouvre Google Maps dans un nouvel onglet.

### Limites de la démonstration

Le formulaire de rendez-vous est une maquette. Il n’est relié à aucun service d’envoi et ne transmet aucune demande au cabinet. Utilisez des données fictives pour le tester. Les coordonnées, horaires et informations affichés dans cette refonte peuvent différer de ceux du site officiel.

## Crédits et publication

- Site de référence : [site officiel d’Aurélie Laurençon](https://www.aurelie-laurencon-osteopathe.fr/).
- Portrait et détail photographique de la galerie : Le Regard de Nicole.
- Carte : [contributeurs OpenStreetMap](https://www.openstreetmap.org/copyright).
- Les photos, illustrations, logos et documents tiers restent la propriété de leurs ayants droit. Le dépôt ne fournit pas de licence de réutilisation pour ces médias.

La version publique présente les formations sous forme de fiches. Les scans de diplômes et les photos de patients reconnaissables sont réservés au projet d’origine.
