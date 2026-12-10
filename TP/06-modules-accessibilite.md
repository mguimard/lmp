# TP 6 · Industrialiser TaskFlow

**Durée :** 90 min · **Niveau :** intermédiaire/avancé · **Prérequis :** TPs 1 à 5.

## Situation

Webpack est déjà installé et le build fonctionne.  
Le but de ce TP n'est donc pas de réinstaller Webpack : vous allez faire évoluer une chaîne existante et vérifier que l'application reste livrable après cette évolution.

Vous allez ajouter un module, déplacer la gestion du CSS dans Webpack, observer le bundle et effectuer un contrôle de compatibilité et d'accessibilité.


## Préparation

Le point d'entrée est `src/app.js`.  
La configuration est dans `webpack.config.js` et la sortie attendue est `dist/app.js`.


## Étape 1 · Ajouter un module utilitaire

Vérifier les responsabilités :

- `tasks.js` : règles métier pures 
- `storage.js` : localStorage 
- `api.js` : communication réseau 
- `app.js` : composition, événements et rendu

Créer `src/format.js` avec une fonction exportée :

```js
export function formatDate(value) {
    return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short' })
        .format(value);
}
```

Importer la fonction dans `src/app.js`.  
Ajoutez la date de création au titre de la tache, formatée avec `formatDate`.  
La date doit être ajoutée avec `textContent`, jamais avec `innerHTML`.  


## Étape 2 · Faire gérer le CSS par Webpack

Notez la taille du fichier `dist/app.js` avant les changements.  

Le HTML charge actuellement `styles.css` directement.  
Modifiez la chaîne pour que le CSS soit importé depuis JavaScript :

1. ajouter `import '../styles.css';` dans `src/app.js` 
2. ajouter `style-loader` et `css-loader` dans les dépendances de développement 
3. ajouter une règle Webpack pour les fichiers `.css` 
4. supprimer le lien `<link rel="stylesheet">` de `index.html` 
5. reconstruire avec `npm run build` 
6. vérifier que le style est toujours appliqué

Le bundle devient le point d'entrée de l'application : HTML, JavaScript et CSS sont assemblés par Webpack.

Comparez la taille de `dist/app.js` avant et après l'import du CSS. Ne modifiez jamais `dist/` à la main.


## Étape 3 · Construire et inspecter avec Webpack

Lancez :

```bash
npm run build:dev
```
Et regardez le fichier dist/app.js, ainsi que sa taille sur le disque.  

Puis :
```bash
npm run build
```
qui lance la compilation en **production**  
Et regardez le fichier dist/app.js, ainsi que sa taille sur le disque.  


Observez :

- le fichier `dist/app.js` 
- la source map `dist/app.js.map` 
- le message de compilation 
- l'absence des imports ES dans le bundle final

Pendant `build:dev`, modifiez le format de date dans `src/format.js` et vérifier que le bundle est régénéré. 



## Étape 4 · Comprendre Babel et les polyfills

Un transpileur transforme la syntaxe, par exemple une fonction fléchée, pour une cible plus ancienne. 
Un polyfill ajoute à l'exécution une API JavaScript absente, comme `Promise` ou `Array.prototype.includes`.

Dans cette configuration, Babel utilise `core-js` avec `useBuiltIns: "usage"` : seuls les polyfills détectés comme nécessaires sont importés.

À classer :

- `const` ou fonction fléchée : transpilation
- `Array.prototype.includes` : polyfill JavaScript
- `fetch` ou `crypto.randomUUID` : API navigateur à vérifier séparément


=> ajoutez **"debug" : true** à loader > 'babel-loader' > options > presets > '@babel/preset-env'  
Et regardez ce que la compilation de webpack affiche dans le terminal qui a lancé **npm run build:dev**.  
Vous devrez peut-être tuer le processus `npm run build:dev` et le relancer pour voir le debug.


Autre vérification :  
Ajoutez temporairement cet exemple dans `src/format.js` ou dans `app.js`  :

```js
const values = ['JavaScript', 'Webpack'];
console.log(values.includes('Webpack'));
```

Identifiez ce qui relève de la syntaxe et ce qui relève d'une API.  
Vérifiez dans le bundle si Babel ajoute un import `core-js`.  
Ne pas ajouter un polyfill global sans besoin identifié.


## Étape 5 · Vérifiez l'accessibilité

Avec le clavier uniquement :

1. atteindre le champ
2. ajouter une tâche avec Entrée
3. atteindre le filtre
4. terminer une tâche
5. atteindre Supprimer
6. observer le focus visible

Vérifiez aussi les labels, `aria-live`, le contraste et le texte des boutons.

Après l'ajout de la date, vérifiez que l"élément reste compréhensible par un lecteur d'écran et qu'il possède un contenu textuel.


## Polyfills : point de cours

Un transpileur transforme une syntaxe récente, par exemple une fonction fléchée. Il ne crée pas automatiquement une API absente du navigateur, comme `Promise` ou `Array.prototype.includes`.

Un polyfill ajoute cette API à l'exécution. Avec Babel et `core-js`, la configuration `useBuiltIns: "usage"` injecte seulement les polyfills détectés dans le code. On évite ainsi de charger toute la bibliothèque sans raison.

À distinguer :

- syntaxe : prise en charge par Babel 
- API JavaScript : polyfill 
- API navigateur comme `fetch` ou `crypto.randomUUID` : vérifier le support, prévoir une solution de repli ou une bibliothèque dédiée 
- compatibilité : définir les navigateurs réellement supportés
