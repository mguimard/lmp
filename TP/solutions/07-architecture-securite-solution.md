# Solution TP 7 · Revoir et sécuriser TaskFlow

## 1. Cartographie attendue

| Élément      | Responsabilité                        | Entrées                  | Effets de bord | Test possible |
| ------------ | ------------------------------------- | ------------------------ | -------- | ------------- |
| `tasks.js`   | créer, modifier et filtrer les tâches | tableaux et identifiants | aucun    | tests Node.js |
| `storage.js` | charger et sauvegarder l'état local   | JSON/localStorage        | écrit dans le navigateur | tests avec stockage simulé |
| `api.js`     | appeler le backend                    | URL et signal            | réseau   | test avec réponse simulée |
| `app.js`     | connecter DOM et état                 | événements utilisateur   | DOM, stockage, réseau | test navigateur |
| `server.py`  | exposer et valider l'API              | HTTP/JSON | mémoire du serveur      | `curl` |

Flux attendu : le formulaire déclenche `app.js`; `app.js` utilise `tasks.js`, persiste avec `storage.js` et synchronise avec `api.js`. `tasks.js` ne doit dépendre ni du DOM ni de `localStorage`.


## 2. Correction XSS

Le rendu doit conserver cette forme :

```js
const title = document.createElement('span');
title.className = 'title';
title.textContent = task.title;
```

Ne pas utiliser :

```js
container.innerHTML = `<p>${task.title}</p>`;
```

Avec `textContent`, la valeur `<img src=x onerror=alert('XSS')>` est affichée comme du texte et aucun élément `img` n'est créé.

La validation du titre reste obligatoire : valeur non vide et longueur maximale de 120 caractères.


## 3. Stockage

La clé `taskflow.tasks` contient un tableau JSON de tâches. `localStorage` est lisible par tout script exécuté sur la même origine; il ne faut donc pas y stocker de mot de passe, clé privée, jeton de session ou donnée personnelle sensible.

Si le JSON est invalide, `loadTasks()` doit intercepter l'erreur et retourner `[]`, afin d'éviter un écran blanc.


## 4. CORS et CSRF

Le backend autorise l'origine de développement :

```text
http://localhost:8080
```

La commande autorisée doit afficher `Access-Control-Allow-Origin: http://localhost:8080`. Une origine inconnue ne doit pas être renvoyée comme origine autorisée.

CORS contrôle quelles origines peuvent lire une réponse depuis le navigateur. Il ne neutralise pas une injection XSS.

Si l'authentification repose sur des cookies, ajouter côté serveur un cookie `SameSite=Lax` ou `Strict`, un token anti-CSRF vérifié sur les mutations, et une vérification d'origine adaptée au contexte.


## 5. CSP attendue

Une politique minimale pour les ressources locales est :

```html
<meta http-equiv="Content-Security-Policy"
	content="default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self' http://127.0.0.1:8000">
```

- `default-src` est la règle de repli ;
- `script-src` limite les scripts ;
- `style-src` limite les feuilles de style ;
- `connect-src` limite `fetch`, SSE et WebSocket.

En cas de CSS injecté par `style-loader`, `style-src` peut nécessiter `'unsafe-inline'`; le choix doit être documenté et limité au contexte de développement si possible.


## 6. Abstraction métier

Une fonction pure est adaptée à `countRemaining` :

```js
export function countRemaining(tasks) {
	return tasks.filter(task => !task.done).length;
}
```

Elle ne dépend ni du DOM ni du stockage et se teste avec un simple tableau. Une classe peut convenir à un objet qui possède un état durable et plusieurs opérations liées, mais elle n'est pas nécessaire pour une règle isolée.


## Vérifications

```bash
npm run check
curl -i -H 'Origin: http://localhost:8080' http://127.0.0.1:8000/api/tasks
curl -i -H 'Origin: https://unknown.example' http://127.0.0.1:8000/api/tasks
```

La sécurité du navigateur complète les protections du backend : elle ne les remplace pas.
