// TP 1 - Fondamentaux : compléter les règles métier sans manipuler le DOM.

/**
 * Normalize a given string
 * 
 * @param {string} title 
 * @returns the normalized string
 * @example
 * ```js
 * const clean = normalizeTitle('   hello  world  ') // hello world
 * ```
 */
export function normalizeTitle(title) {
  return String(title ?? "").trim().replace(/\s+/g, " ");
}

/**
 * Push back a task in the given task array
 * 
 * @param {Array} tasks the given array
 * @param {string} title the task title to be added
 * @param {Date} now the createdAt field date value
 * @returns a copy of the given array with the new task
 */
export function addTask(tasks, title, now = new Date()) {
  const clean = normalizeTitle(title);
  if (!clean) throw new Error("Titre obligatoire");

  return [...tasks, {
    id: crypto.randomUUID(),
    title: clean,
    done: false,
    createdAt: now.toISOString()
  }];
}

/**
 * Counts the tasks that has done: false in the given task array
 * 
 * @param {Array} tasks the task array
 * @returns the count of remaining tasks
 */
export function countRemaining(tasks) {
  return tasks.filter(t => !t.done).length;
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => {
    if (t.id === id) {
      return { ...t, done: !t.done };
    } else {
      return t;
    }
  });
}

export function removeTask(tasks, id) {
  return tasks.filter(t => t.id !== id);
}

export function filterTasks(tasks, filter) {
  //filter: all, done, active
  if (filter === "all" || (filter !== "active" && filter !== "done")) {
    return [...tasks];
  }

  const done = filter === "done";
  return tasks.filter(t => t.done === done);
}


