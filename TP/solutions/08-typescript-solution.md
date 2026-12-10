# Solution TP 8 · Première migration vers TypeScript

## 1. Installer et configurer TypeScript

Dans le projet de travail :

```bash
npm install --save-dev typescript@^5.7.2
npx tsc --init
```

Configuration minimale attendue dans `tsconfig.json` :

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts"]
}
```

`noEmit` permet de vérifier les types sans générer de fichier JavaScript. Lors du build Webpack, `ts-loader` transpile toutefois `tasks.ts` en mémoire pour l'intégrer dans `dist/app.js`.

## 2. Définir les types du domaine

Dans `src/tasks.ts` :

```ts
export type TaskFilter = 'all' | 'active' | 'done';

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}
```

`TaskFilter` est une union littérale : une variable de type `TaskFilter` ne peut prendre que trois valeurs.

## 3. Taper les fonctions métier

Version complète du domaine :

```ts
export function normalizeTitle(title: unknown): string {
  return String(title ?? '').trim().replace(/\s+/g, ' ');
}

export function addTask(
  tasks: Task[],
  title: unknown,
  now: Date = new Date()
): Task[] {
  const cleanTitle = normalizeTitle(title);
  if (!cleanTitle) throw new Error('Le titre est obligatoire.');

  return [...tasks, {
    id: crypto.randomUUID(),
    title: cleanTitle,
    done: false,
    createdAt: now.toISOString()
  }];
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map(task => task.id === id
    ? { ...task, done: !task.done }
    : task
  );
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter(task => task.id !== id);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === 'active') return tasks.filter(task => !task.done);
  if (filter === 'done') return tasks.filter(task => task.done);
  return tasks;
}

export function countRemaining(tasks: Task[]): number {
  return tasks.filter(task => !task.done).length;
}
```

Le paramètre `title` est `unknown` car il provient d'une saisie ou d'une donnée externe. `Task[]` garantit que les fonctions reçoivent un tableau de tâches, et `Task[]` en retour documente le contrat.

## 4. Observer une erreur de compilation

Ajouter temporairement :

```ts
filterTasks([], 'archived');
```

Lancer :

```bash
npx tsc --noEmit
```

TypeScript signale que `'archived'` n'appartient pas à `TaskFilter`. Supprimer ensuite la ligne. Ne pas corriger le problème avec `as any` : cela désactive précisément la protection recherchée.

## 5. Valider les données reçues

Un type TypeScript disparaît à l'exécution. Un JSON reçu du backend doit donc être contrôlé avec une fonction runtime :

```ts
export function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;

  return typeof candidate.id === 'string'
    && typeof candidate.title === 'string'
    && typeof candidate.done === 'boolean'
    && typeof candidate.createdAt === 'string';
}
```

Exemples :

```ts
const valid: unknown = {
  id: 't-1', title: 'Tester', done: false,
  createdAt: '2026-01-01T00:00:00.000Z'
};
const invalid: unknown = { id: 't-2', title: 'Incomplet' };

console.log(isTask(valid)); // true
console.log(isTask(invalid)); // false
```

Après `if (isTask(value))`, TypeScript sait que `value` est une `Task` dans le bloc conditionnel.

## 6. Vérifier le comportement

Comparer les fonctions JavaScript et TypeScript avec les mêmes données :

```ts
const tasks: Task[] = [
  { id: 'a', title: 'Lire', done: false, createdAt: '2026-01-01' },
  { id: 'b', title: 'Coder', done: true, createdAt: '2026-01-02' }
];

console.log(countRemaining(tasks)); // 1
console.log(filterTasks(tasks, 'active').length); // 1
```

Les tests doivent vérifier le résultat et l'absence de mutation, comme dans les TPs JavaScript.

## 7. Brancher `tasks.ts` dans l'application

Dans `src/app.js`, l'import attendu est :

```js
import { addTask, countRemaining, filterTasks, removeTask, toggleTask } from './tasks.ts';
```

Installer les versions compatibles :

```bash
npm install --save-dev typescript@^5.7.2 ts-loader@^9.6.2
```

Ajouter la règle `ts-loader` à `webpack.config.js`, puis lancer le build. Rechercher une chaîne présente dans `tasks.ts` dans `dist/app.js`. Le fichier TypeScript n'est pas servi directement par le navigateur : il est intégré au bundle.

## 8. Commandes finales

```bash
npx tsc --noEmit
npm run check
npm test
```

`tsc` valide le fichier TypeScript; `npm run check` et `npm test` continuent de valider l’application JavaScript. Une migration progressive peut maintenir les deux versions pendant une phase de transition.

## Réponses attendues

- TypeScript protège le code pendant la compilation, pas les données reçues au runtime.
- `TaskFilter` refuse une valeur inconnue à la compilation.
- `isTask` protège la frontière réseau à l’exécution.
- `noEmit` contrôle les types sans créer de fichier concurrent; Webpack compile `tasks.ts` dans le bundle.
