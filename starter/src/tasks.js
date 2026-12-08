// TP 1 - Fondamentaux : compléter les règles métier sans manipuler le DOM.

export function normalizeTitle(title) {
  // TODO : convertir en texte, supprimer les espaces au début et à la fin,
  // puis remplacer les suites d'espaces par un seul espace.
  return String(title ?? '');
}

export function addTask(tasks, title, now = new Date()) {
  // TODO : normaliser le titre et refuser un titre vide.
  // La nouvelle tâche doit contenir : id, title, done et createdAt.
  throw new Error('TODO : implémenter addTask dans le TP 1.');
}

export function countRemaining(tasks) {
  // TODO : compter les tâches dont done vaut false.
  return 0;
}

export function toggleTask(tasks, id) {
  // TP 2 : retourner un nouveau tableau avec la tâche ciblée inversée.
  return tasks;
}

export function removeTask(tasks, id) {
  // TP 2 : retourner un nouveau tableau sans la tâche ciblée.
  return tasks;
}

export function filterTasks(tasks, filter) {
  // TP 2 : gérer les filtres all, active et done.
  return tasks;
}


