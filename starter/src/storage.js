// TP 5 - Stockage côté client.
const KEY = 'taskflow.tasks';

export function loadTasks() {
  // TODO : lire KEY dans localStorage, parser le JSON et retourner []
  // si la valeur est absente, invalide ou n'est pas un tableau.
  return [
    {
      id: crypto.randomUUID(),
      title: 'Do this',
      done: false,
      createdAt: new Date().toISOString()
    },
    {
      id: crypto.randomUUID(),
      title: 'Do that',
      done: true,
      createdAt: new Date().toISOString()
    }
  ];
}

export function saveTasks(tasks) {
  // TODO : sérialiser tasks dans localStorage sous KEY.
  void tasks;
}
