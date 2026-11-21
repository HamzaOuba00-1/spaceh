# SPACEH

SPACEH est le catalogue de mes applications déployées. Le site est généré par Vite à partir
de données TypeScript. Les fiches et leurs liens sont disponibles dès le chargement.
Les filtres apparaissent lorsque le catalogue contient plusieurs catégories.

## Lancer le site

Avec Node.js 22.18 ou plus récent, depuis le dossier du projet :

```sh
npm ci
npm run dev
```

| Commande           | Usage                                               |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Serveur local                                       |
| `npm run build`    | Vérifier TypeScript et générer le site dans `dist/` |
| `npm run preview`  | Afficher le site généré en local                    |
| `npm run lint`     | Vérifier le code et le formatage                    |
| `npm test`         | Exécuter les tests unitaires                        |
| `npm run test:e2e` | Exécuter les tests navigateur et d’accessibilité    |

Avant la première exécution des tests navigateur, installer Chromium et WebKit avec
`npx playwright install chromium webkit`.

## Ajouter une application

Compléter le tableau dans [src/data/projects.ts](src/data/projects.ts) avec un identifiant
unique en kebab-case, un nom, une description (240 caractères maximum), une catégorie, le
statut (`live` ou `wip`), une à quatre technologies et le lien HTTPS vers l’application. Renseigner
`sourceUrl` avec l’URL HTTPS du code source s’il est public, ou `null`.

Place le logo dans `public/projects/` et renseigne `logo` avec son chemin public, par exemple
`/projects/veloflow-logo.png`. Une carte sans logo affiche l’initiale du projet.
Le champ `details` permet d’ajouter une liste de points à la fiche détaillée.
Le champ `highlight` peut mettre en avant un résultat ou une fonctionnalité sur la carte et dans la fiche.

La génération valide le catalogue. Les tests navigateur utilisent aussi des fiches de
[test](tests/fixtures/projects.ts) pour vérifier la grille et le filtrage avec plusieurs projets.
Le site prêt à héberger est généré dans `dist/`.

## Crochet de pré-commit

[`scripts/check-staged.ts`](scripts/check-staged.ts) contrôle la taille et le contenu des fichiers
indexés et détecte certains secrets avant le commit.
