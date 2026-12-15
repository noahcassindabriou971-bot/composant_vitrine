# Page d'accueil modernisée — Mairie de Terre-de-Haut (Collectivité territoriale)

Démo en ligne : https://noahcassindabriou971-bot.github.io/composant_vitrine/

## Contexte
Dans le cadre de mon alternance au sein de la Mairie de Terre-de-Haut (97137), j'ai identifié le besoin de moderniser et clarifier la page d'accueil du site municipal (`mairiedeterredehaut.fr`). L'existant présentait une arborescence surchargée avec des doublons de navigation, des zones de contenu vides (*« Aucune donnée »*), du texte factice (*Lorem ipsum*) dans la rubrique *La Mer*, ainsi que des défauts d'ergonomie sur mobile et d'accessibilité clavier. L'objectif de ce composant vitrine est de proposer aux habitants et visiteurs un accès direct, lisible et accessible aux services essentiels de l'île (horaires, démarches, urgences, actualités et informations maritimes).

## Contraintes réelles
* **Identité territoriale :** respect de l'univers visuel institutionnel et insulaire des Saintes (palette bleu lagon / turquoise, photographie du territoire dans le bandeau d'accueil).
* **Accessibilité (RGAA / secteur public) :** structure HTML sémantique, contraste suffisant sur les textes et le bandeau héro, navigation complète au clavier et compatibilité avec les lecteurs d'écran.
* **Portabilité et compatibilité :** intégration réalisée uniquement en **HTML5, CSS3 et JavaScript natifs** (sans framework ni bibliothèque externe) afin de pouvoir être intégrée facilement dans l'environnement technique de la collectivité et compatible avec tous les navigateurs récents.
* **Confidentialité :** aucune donnée personnelle sensible ni identifiant interne n'est présent dans le dépôt.

## Ce que j'ai fait

### 1. Intégration *mobile first* et design système CSS
* Mise en place d'une feuille de style structurée avec des **variables CSS (`:root`)** pour centraliser les couleurs, rayons de bordure, ombres et largeurs de conteneurs.
* Utilisation de **CSS Grid** et **Flexbox** pour adapter l'affichage de manière fluide du mobile (`1 colonne`) vers la tablette (`2 colonnes`) et le desktop (`3 à 4 colonnes`).
* Intégration d'un **bandeau d'accueil visuel (`.hero`)** avec photo locale (`images/TDH.wepb`) et superposition d'un dégradé calibré + ombre portée sur le texte pour garantir la lisibilité.
* Création de **4 cartes d'accès rapide** chevauchant proprement le bandeau (`z-index`) avec des **icônes SVG inline** (sans dépendance externe) et des états au survol.

### 2. Interaction JavaScript (DOM natif)
* **Menu burger responsive** accessible (`aria-expanded`, mise à jour dynamique de `aria-label`).
* **Sous-menus déroulants** pilotables à la souris et au clavier, avec fermeture automatique au clic extérieur ou via la touche `Échap` (`Escape`).
* **Filtrage dynamique des actualités** par catégorie (*Tout*, *Services*, *Mer & Littoral*, *Vie locale*) sans rechargement de page.
* **Bouton de partage rapide** (*« Copier le lien »*) utilisant l'API Clipboard avec retour vocal dédié (`aria-live="polite"`).

### 3. Accessibilité & Qualité éditoriale
* Ajout d'un **lien d'évitement** (*« Aller directement au contenu principal »*) et gestion visible du focus (`:focus-visible`).
* Balisage sémantique complet (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`, `<time>`).
* Nettoyage éditorial : suppression des mentions *« Aucune donnée »* et du *Lorem ipsum*, correction des fautes d'orthographe/typographie de l'existant, et mise en avant immédiate des horaires et du téléphone de la mairie dès le haut de page.
* Score Lighthouse : **[À compléter, ex. : Performance 98 / Accessibilité 100 / Bonnes pratiques 100 / SEO 100]**

## Avant / après
| Critères | Site actuel | Nouvelle version (Prototype R3.12) |
| :--- | :--- | :--- |
| **Navigation** | Menus très denses avec rubriques dupliquées | 4 entrées principales claires, sous-menus accessibles au clavier |
| **Contenu** | Présence de *Lorem ipsum*, *« Aucune donnée »* et coquilles | Contenus locaux réels, structurés et filtrables |
| **Infos pratiques** | Horaires et téléphone relégués en bas de page | Barre supérieure permanente avec horaires et numéro cliquable |
| **Iconographie & Médias** | Pictogrammes disparates | Icônes SVG vectorielles légères + bandeau photo contrasté |
| **Score Lighthouse / WAVE** | *[À compléter]* | *[À compléter]* |

*(Insérer ici tes captures d'écran Avant / Après si tu les ajoutes dans ton dépôt.)*

## Guide d'intégration technique
Pour réutiliser ou intégrer cette page d'accueil dans l'outil de la mairie :

1. **Arborescence des fichiers :**
   * `index.html` : structure HTML sémantique complète.
   * `css/style.css` : styles autonomes et variables de thème.
   * `js/main.js` : scripts d'interaction sans dépendance externe.
   * `images/TDH.wepb` : visuel d'arrière-plan du bandeau d'accueil.
2. **Personnalisation rapide (Variables CSS) :**
   Modifier les valeurs dans `:root` en haut de `css/style.css` (`--color-primary`, `--color-primary-dark`, `--color-secondary`, `--color-accent`) pour ajuster instantanément l'ensemble de la charte graphique.
3. **Classes principales des composants :**
   * `.top-bar` : bandeau d'information rapide (horaires + téléphone).
   * `.site-header` / `.primary-nav` : en-tête sticky, navigation principale et recherche.
   * `.hero` : bandeau d'accueil avec image de fond et appels à l'action (`.btn--primary`, `.btn--secondary`).
   * `.quick-access` / `.quick-card` : grille des 4 accès directs avec icônes SVG inline.
   * `.news-grid` / `.news-card` : grille d'actualités filtrable via l'attribut `data-category`.
   * `.theme-panel` : encarts thématiques (*La Mer* et *L'urbanisme*).
4. **Dépendances :** aucune (100 % HTML5, CSS3 et JavaScript Vanilla).

## Compétences mobilisées
* **HTML5 sémantique & Accessibilité (RGAA)** : structuration du document, attributs ARIA (`aria-expanded`, `aria-controls`, `aria-live`), gestion du focus et SVG accessibles.
* **CSS3 Responsive (*Mobile First*)** : CSS Grid, Flexbox, variables CSS, unités fluides (`clamp`), gestion des empilements (`z-index`) et contrastes.
* **JavaScript Vanilla (DOM)** : manipulation d'événements, navigation clavier, filtrage dynamique et API Clipboard.
* **Gestion de projet & Git** : analyse d'un existant réel, priorisation des besoins usagers, versionnement et documentation technique.

## Présentation pour mon tuteur (3 phrases)
> « En analysant la page d'accueil actuelle de la mairie, j'ai constaté que les habitants avaient du mal à accéder rapidement aux horaires et aux démarches à cause d'un menu surchargé et de contenus incomplets. J'ai donc conçu et intégré une nouvelle version *mobile first*, accessible au clavier et fidèle à l'identité de Terre-de-Haut, avec un accès direct aux services essentiels et un fil d'actualités filtrable. Ce prototype en HTML, CSS et JavaScript natifs est léger, sans dépendance externe, et prêt à servir de base pour la refonte de notre site municipal. »

## Pistes d'amélioration
* **Connecter le formulaire de recherche et les filtres** à la base de données ou au CMS de la mairie pour afficher les résultats en temps réel.
* **Ajouter un bandeau d'alerte météo / maritime dynamique** (vigilance cyclonique, état de la mer ou perturbations des navettes maritimes).
* **Décliner le système de composants** (cartes, boutons, formulaires) sur les pages intérieures (*Démarches administratives*, *Urbanisme* et *La Mer*).
