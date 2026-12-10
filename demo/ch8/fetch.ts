interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== "object") return false;
  const todo = value as Record<string, unknown>;

  return (
    typeof todo.id === "number" &&
    typeof todo.userId === "number" &&
    typeof todo.title === "string" &&
    typeof todo.completed === "boolean"
  );
}

async function getTodo(): Promise<Todo> {
  let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  //let response = await fetch("http://localhost:8000/api/tasks"); // ko ligne 18
  let data = await response.json();

  if (isTodo(data)) {
    return data;
  }

  throw new Error("Réponse API non valide");
}

async function main() {
  let todo = await getTodo();
  console.log(todo);
  console.log(todo.title.trim());
}

main();
