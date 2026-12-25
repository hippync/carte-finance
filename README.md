# Carte Finance

Une carte interactive, dessinée comme un plan de métro, pour explorer le monde de la finance avec des exemples du Québec : 36 stations, 6 lignes et 76 correspondances.

**Voir la carte : https://hippync.github.io/carte-finance/**

## Les six lignes

1. Finances personnelles
2. Système financier
3. Placements et trading
4. Finance d'entreprise
5. Finances publiques
6. Domaines spécialisés

Il n'y a pas d'ordre à suivre. Sur la carte, un clic sur une station montre ses correspondances, un double-clic ouvre sa page. La touche `/` ouvre la recherche.

## Fichiers

Aucune installation, aucune dépendance : il suffit d'ouvrir `index.html` dans un navigateur, même hors ligne.

- `donnees.js` : la source unique (lignes, stations, correspondances, glossaire, parcours). Pour changer un texte, c'est le seul fichier à modifier.
- `carte.js` : dessin SVG, zoom, déplacement, sélection.
- `app.js` : pages, recherche, glossaire, favoris (gardés dans le navigateur).
- `style.css` : couleurs, typographie et composants.

Les adresses de la première version (`#personnelles`, `#personnelles-3`) mènent à la bonne page. Cette première version reste dans l'historique Git (commit `fae76ff`).

## À savoir

- Contenu éducatif, à jour en décembre 2026. Ne constitue pas un conseil financier.
- Les plafonds, les taux et les budgets changent : vérifiez les sources officielles.
- Contenu et code réalisés avec l'aide de Claude (Anthropic).
- Polices Geist, Geist Mono et Inter, sous licence SIL Open Font License 1.1 (`polices/LICENCE.txt`).
