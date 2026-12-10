interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

async function getTodo(): Promise<Todo> {
  let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  //let response = await fetch("http://localhost:8000/api/tasks"); // ko ligne 18
  let data = await response.json();
  return data;
}

async function main() {
  let todo = await getTodo();
  console.log(todo);
  console.log(todo.title.trim());
}

main();
