# **QCM – JavaScript**

**Question 1 – Variables et opérateurs logiques**

Quelle est la valeur de `resultat` après l'exécution du code suivant ?

```js
let a = 10;
let b = 5;
let resultat = (a > 5 && b < 3) || a === 10;
```

- A. `true`
- B. `false`
- C. `10`
- D. `undefined`

**Question 2 – Instructions et mots-clés**

Quel mot-clé permet de déclarer une variable dont la valeur ne peut pas être réaffectée ?

- A. `var`
- B. `let`
- C. `const`
- D. `static`

**Question 3 – Fonctions**

Quel est le résultat de ce code ?

```js
function multiplier(a, b = 2) {
  return a * b;
}

console.log(multiplier(5));
```

- A. `5`
- B. `10`
- C. `undefined`
- D. `NaN`

**Question 4 – Objets internes**

Quelle méthode permet de convertir une chaîne JSON en objet JavaScript ?

- A. `JSON.stringify()`
- B. `JSON.parse()`
- C. `Object.convert()`
- D. `JSON.object()`

**Question 5 – DOM (Document Object Model)**

Quelle instruction permet de sélectionner un élément HTML ayant l'identifiant `titre` ?

- A. `document.getElementById("titre")`
- B. `document.getElementsByClassName("titre")`
- C. `document.createElement("titre")`
- D. `document.getTagName("titre")`

**Question 6 – Gestion des événements**

Quelle méthode permet d'ajouter un gestionnaire d'événement à un élément HTML ?

- A. `addEvent()`
- B. `attachEventListener()`
- C. `addEventListener()`
- D. `onEvent()`

**Question 7 – Programmation orientée objet**

Quel est le rôle du mot-clé `extends` dans une classe JavaScript ?

- A. Déclarer une variable globale.
- B. Permettre à une classe d'hériter d'une autre classe.
- C. Créer une fonction anonyme.
- D. Empêcher la modification d'un objet.

**Question 8 – Évolutions depuis ES5.1**

Quelle fonctionnalité a été introduite avec ES6 (ES2015) ?

- A. Les fonctions classiques avec `function`.
- B. Les variables déclarées avec `var`.
- C. Les fonctions fléchées (`=>`).
- D. L'instruction `if`.
