# Solution TP 3 · Tester les fonctions des TP1 et TP2

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, countRemaining, normalizeTitle } from '../../starter/src/tasks.js';

const now = new Date('2026-01-01T00:00:00.000Z');

test('normalise un titre', () => {
  assert.equal(normalizeTitle('  préparer   la démo '), 'préparer la démo');
});

test('ajoute une tâche valide', () => {
  const tasks = addTask([], 'Lire le brief', now);
  assert.equal(tasks[0].title, 'Lire le brief');
  assert.equal(tasks[0].done, false);
});

test('refuse un titre vide', () => {
  assert.throws(() => addTask([], '   '), /obligatoire/);
});

test('compte les tâches restantes', () => {
  assert.equal(countRemaining([
    { done: false },
    { done: true },
    { done: false }
  ]), 2);
});

test('gère les cas limites', () => {
  assert.equal(normalizeTitle(null), '');
  assert.equal(countRemaining([]), 0);
});
```

## Tests des fonctions du TP2

Dans `tests/tasks-dom.test.js` :

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTasks, removeTask, toggleTask } from '../src/tasks.js';

const tasks = [
  { id: 'a', title: 'Lire', done: false },
  { id: 'b', title: 'Coder', done: true }
];

test('bascule une tâche sans modifier le tableau initial', () => {
  const result = toggleTask(tasks, 'a');
  assert.equal(result[0].done, true);
  assert.equal(tasks[0].done, false);
  assert.notEqual(result, tasks);
});

test('supprime une tâche par son identifiant', () => {
  const result = removeTask(tasks, 'a');
  assert.deepEqual(result, [tasks[1]]);
  assert.equal(tasks.length, 2);
  assert.deepEqual(removeTask(tasks, 'unknown'), tasks);
});

test('filtre les tâches actives et terminées', () => {
  assert.deepEqual(filterTasks(tasks, 'active'), [tasks[0]]);
  assert.deepEqual(filterTasks(tasks, 'done'), [tasks[1]]);
  assert.deepEqual(filterTasks(tasks, 'all'), tasks);
  assert.deepEqual(filterTasks(tasks, 'unknown'), tasks);
});
```

Ces tests vérifient les résultats, l'absence de mutation et les valeurs inconnues. Lancer `npm test` puis `npm run check`.

Lancer `node --test` puis `npm run check`.
