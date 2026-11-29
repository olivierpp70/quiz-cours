# Quiz et supports de cours

## Ajouter un quiz après configuration de l’hébergement

Dans GitHub : ouvrir ce dépôt → Add file → Upload files → glisser le nouveau HTML et ses ressources éventuelles → Commit changes sur la branche main. Le workflow génère la liste puis publie le site. Attendre qu’il soit vert dans Actions.

Le bouton « Ouvrir les quiz » de l’application garde la même adresse. Aucun nouvel APK ni modification manuelle du catalogue nécessaires.

Les fichiers de quiz peuvent être à la racine ou dans un sous-dossier. La liste reprend le titre HTML du document. Garder les fichiers avec leurs images, scripts et styles. `index.html` à la racine est réservé à la liste générée ; nommer un nouveau support `quiz-reseaux.html`, par exemple. Les HTML dans `vendor` et `assets` sont des ressources et n’apparaissent pas comme quiz.

Pour modifier un quiz, remplacer le fichier en gardant le même nom. Pour le retirer, supprimer le fichier dans GitHub et confirmer. Chaque modification déclenche une nouvelle publication. Ne pas supprimer `tools`, `.github` ni `vendor`.

## Configuration de l’hébergement — étape suivante

Créer un dépôt public dédié aux quiz, branche main ; y déposer les fichiers de ce dossier, y compris `.github/workflows/pages.yml` et `tools`. Dans Settings → Pages, choisir GitHub Actions comme source. La publication nécessite que Pages et Actions soient activés. Rien n’est créé ni publié automatiquement depuis ce dossier local.

Les supports et leur code seront publics. Ne pas déposer de documents personnels, mots de passe ou fichiers de la base des groupes.

## Prévisualisation locale

Exécuter `python tools/build_catalog.py`, puis ouvrir `_site/index.html`. L’aperçu statique est généré depuis les mêmes sources que la publication. Ce script n’est pas nécessaire pour les ajouts via GitHub : le workflow l’exécutera.
