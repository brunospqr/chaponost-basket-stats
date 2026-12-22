# Chaponost Basket – Stats live

Application web de saisie des statistiques de match en direct (U13). Installable sur tablette ou téléphone, elle fonctionne **sans réseau** une fois chargée.

## Contenu

```
index.html            page de l'app
css/style.css         styles + polices locales
js/app.js             logique (saisie live, stats, historique, PDF)
js/pwa.js             enregistrement du mode hors ligne
sw.js                 service worker (cache hors ligne)
manifest.webmanifest  nom, icônes, plein écran
assets/logo.jpg       logo du club (écran de lancement + PDF)
icons/                icônes de l'app
vendor/               jsPDF et AutoTable (export PDF)
fonts/                polices Teko et Barlow Condensed
```

## Tester en local

```
python3 -m http.server 8080
```
Puis ouvrir http://localhost:8080 (le mode hors ligne demande http://localhost ou https, pas un double-clic sur le fichier).

## Mettre en ligne (GitHub Pages)

1. Déposer tous les fichiers à la racine du dépôt.
2. Dépôt > **Settings > Pages** > Source : *Deploy from a branch* > branche `main`, dossier `/ (root)`.
3. L'adresse est `https://<compte>.github.io/<nom-du-depot>/`.

## Installer sur la tablette

- **iPad / iPhone** : ouvrir l'adresse dans Safari > Partager > **Sur l'écran d'accueil**.
- **Android** : Chrome > menu ⋮ > **Installer l'application**.

Ouvrir l'app une première fois avec du réseau : elle se met alors en cache pour les matchs sans connexion.

## Données

- Le match en cours et l'historique sont enregistrés **sur l'appareil** (stockage du navigateur). Il n'y a pas de synchronisation entre appareils.
- L'app installée sur l'écran d'accueil a son propre stockage, séparé de celui de Safari ou Chrome.
- Ne pas vider les données du site ni supprimer l'app avant d'avoir exporté les PDF des matchs importants.

## Sauvegarder et restaurer

Accueil > **Historique et sauvegarde** :

- **Sauvegarder** crée un fichier `.json` (historique, match en cours, noms des joueurs). Sur iPad : feuille de partage > *Enregistrer dans Fichiers* > choisir le dossier.
- **Restaurer** recharge ce fichier. Les matchs déjà présents sont conservés, seuls les manquants sont ajoutés.

Ce fichier contient les noms des joueurs : ne pas le déposer dans ce dépôt public.

## Mettre à jour

Remplacer les fichiers dans le dépôt. L'app se met à jour au 2e lancement avec réseau. Pour forcer le rechargement de tous les fichiers, changer `VERSION` dans `sw.js`.

## Export PDF

Sur tablette ou téléphone, le PDF s'ouvre dans la feuille de partage (Enregistrer dans Fichiers, AirDrop, e-mail…). Sur ordinateur, il se télécharge directement.
