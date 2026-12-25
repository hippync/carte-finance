# La carte de la finance à Montréal

Une carte interactive, dessinée comme un plan de métro, pour comprendre la finance en six étapes, avec des exemples d'ici.

**Voir la carte : https://hippync.github.io/carte-finance/**

## Le parcours

1. Finances personnelles
2. Système financier
3. Placements et trading
4. Finance d'entreprise
5. Finances publiques
6. Domaines spécialisés

Chaque sphère a sa page : des schémas, six stations expliquées, un tableau comparatif et trois pièges fréquents.

## Utilisation

Tout tient dans `index.html` : aucune installation, aucune dépendance, et la page fonctionne hors ligne. Il suffit de l'ouvrir dans un navigateur.

Sur ordinateur, les flèches gauche et droite passent d'une étape à l'autre.

## Version 2 (prototype)

Le dossier `v2/` contient la refonte : la carte devient l'interface principale. Le site actuel n'est pas modifié. Ouvrir `v2/index.html`, sans installation ni serveur.

- `donnees.js` : la source unique (lignes, stations, correspondances, glossaire, parcours). Pour changer un texte, c'est le seul fichier à modifier.
- `carte.js` : dessin SVG, zoom, déplacement, sélection.
- `app.js` : pages, recherche, glossaire, favoris (gardés dans le navigateur).
- `style.css` : couleurs, typographie et composants.

Les anciennes adresses (`#personnelles`, `#personnelles-3`) mènent à la bonne page de la V2.

## À savoir

- Contenu éducatif, à jour en décembre 2026. Ne constitue pas un conseil financier.
- Les plafonds, les taux et les budgets changent : vérifiez les sources officielles.
- Contenu et code réalisés avec l'aide de Claude (Anthropic).
- V2 : polices Geist, Geist Mono et Inter, sous licence SIL Open Font License 1.1 (`v2/polices/LICENCE.txt`).
- Police [Overpass](https://github.com/RedHatOfficial/Overpass), sous licence SIL Open Font License 1.1.
