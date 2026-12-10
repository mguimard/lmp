| Élément     | Responsabilité                                 | Entrées                                        | Effets de bord                | Test possible                               |
| ----------- | ---------------------------------------------- | ---------------------------------------------- | ----------------------------- | ------------------------------------------- |
| tasks.js    | règles métier, créer, modifier, ... les tâches | tableau des tâches, entrée utilisateur (titre) | aucun                         | oui                                         |
| staorage.js | lire/ecrire dans les données                   | liste des tâches, json du localstorage         | modification du local storage | oui (mock localstorage)                     |
| api.js      | appeler le backend                             | url                                            | réseau                        | oui (mock http)                             |
| app.js      | rendu + interaction user                       | évenements utilisateur                         | tous les effets               | oui (unitaires: jsdom, end to end: cypress) |
