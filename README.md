# Échappée

Application web pour vélo d'appartement : une route avance dans un paysage réaliste à la vitesse du pédalage.

- Connexion Bluetooth au vélo (FTMS, ou capteur de vitesse et cadence), dans Chrome.
- Quatre paysages, six parcours avec profil, quatre séances guidées, vidéos personnelles ou balades YouTube.
- Vraies routes de France : carte, tracé et relief de l'IGN (data.geopf.fr), choisis en touchant la carte.
- Un profil par personne : objectif de la semaine, records, historique, fantôme.
- Fonctionne hors ligne après la première ouverture.

## Données personnelles

Les profils, photos, vidéos et performances restent sur l'appareil. Ce dépôt n'en contient aucun, et `.gitignore` écarte les fichiers de sauvegarde.

Pour l'onglet « Vraie route », les lieux cherchés et les points touchés sur la carte sont envoyés à l'IGN pour calculer le tracé. 

L'onglet « Vidéo réelle » affiche des vignettes et des vidéos lues par le lecteur officiel YouTube : Google reçoit alors la demande de l'appareil. Aucune vidéo n'est copiée dans ce dépôt.

Données des routes : IGN, BD TOPO et RGE ALTI, licence ouverte Etalab 2.0.

La sauvegarde en ligne est facultative. Elle envoie les profils sans photo, les balades, les vraies routes et les liens YouTube, chiffrés sur l'appareil (AES-GCM) avec un code familial que l'hébergeur ne reçoit jamais. Elle utilise Firestore : règles d'accès dans `firestore.rules`, identifiant du projet dans la constante `NUAGE`. Sans identifiant, elle est masquée.

## Mise en ligne

GitHub Pages, branche `main`, dossier racine. À chaque modification d'un fichier, changer le numéro de version au début de `sw.js`.
