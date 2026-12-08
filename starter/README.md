# TaskFlow - projet initial stagiaire

Ce dossier est le point de départ des travaux pratiques.  
Il est volontairement incomplet : vous devez compléter les fonctions marquées `TODO` en suivant les fiches des TPs.

## Démarrer

```bash
cd starter
npm install
```

Pour travailler en continu, ouvrir deux terminaux dans `starter` :

Terminal 1, reconstruction automatique du bundle :

```bash
npm run build:dev
```

Terminal 2, serveur HTTP npm de l'application :

```bash
npm run serve
```

Puis ouvrir http://localhost:8080.  
Après une modification de `src/`, Webpack met à jour `dist/app.js`.  
Il faut ensuite actualiser la page du navigateur.

## Vérifier la syntaxe

```bash
npm run check
```

## Lancer les tests

```bash
npm run test
```