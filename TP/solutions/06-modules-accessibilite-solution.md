# Solution TP 6 · Modules, Webpack, polyfills et accessibilité

La correction sépare le domaine, le stockage, l'API et l'interface dans `correction/src/`.

## Module de formatage

Créer `src/format.js` :

```js
export function formatDate(value) {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short' })
    .format(value);
}
```

Dans `app.js`
`
import { formatDate } from './format.js';

[...]

  title.textContent = task.title + " - " + (task.createdAt ? formatDate(task.createdAt) : "?");


`

## CSS pris en charge par Webpack

Installer les loaders :

```bash
npm install --save-dev style-loader css-loader
```

Ajouter cette règle dans `webpack.config.js` :

```js
{
  test: /\.css$/,
  use: ['style-loader', 'css-loader']
}
```

Puis importer `../styles.css` dans `src/app.js` et supprimer le lien CSS de `index.html`.

```js
import '../styles.css';
```


Configuration Webpack :

```js
export default {
  entry: './src/app.js',
  output: { filename: 'app.js', clean: true },
    module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [['@babel/preset-env', {
              targets: '> 0.5%, last 2 versions, Firefox ESR, not dead',
              useBuiltIns: 'usage',
              corejs: '3'
            }]]
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  }
};
```
