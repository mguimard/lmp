export type TaskFilter = "all" | "active" | "done";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}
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
export function normalizeTitle(title: string | null): string {
  return String(title ?? "")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Push back a task in the given task array
 *
 * @param {Array} tasks the given array
 * @param {string} title the task title to be added
 * @param {Date} now the createdAt field date value
 * @returns a copy of the given array with the new task
 */
export function addTask(
  tasks: Task[],
  title: string,
  now = new Date(),
): Task[] {
  const clean = normalizeTitle(title);
  if (!clean) throw new Error("Titre obligatoire");

  return [
    ...tasks,
    {
      id: crypto.randomUUID(),
      title: clean,
      done: false,
      createdAt: now.toISOString(),
    },
  ];
}

/**
 * Counts the tasks that has done: false in the given task array
 *
 * @param {Array} tasks the task array
 * @returns the count of remaining tasks
 */
export function countRemaining(tasks: Task[]): number {
  return tasks.filter((t) => !t.done).length;
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => {
    if (t.id === id) {
      return { ...t, done: !t.done };
    } else {
      return t;
    }
  });
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  //filter: all, done, active
  if (filter === "all" || (filter !== "active" && filter !== "done")) {
    return [...tasks];
  }

  const done = filter === "done";
  return tasks.filter((t) => t.done === done);
}

export function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  // value is an object
  const task = value as Record<string, unknown>;

  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.done === "boolean" &&
    typeof task.createdAt === "string"
  );
}
