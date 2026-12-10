/*type ou interface*/ interface User {
  name: string;
  age: number;
  birthday: Date;
}

const u: User = {
  name: "alice",
  age: 25,
  birthday: new Date(),
};

console.log(u);

function add(a: number, b: number): number {
  return a + b;
}

const result = add(1, 2);

function getSomeString(x: number): string | undefined {
  if (x > 10) return "hello";

  // return undefined
}

const s = getSomeString(15);

const i: number | null | undefined | User = null;

function f() {
  return "123";
}

let j = 2;

let filter: "all" | "done" | "active" = "all";

type FilterValue = "all" | "done" | "active";
type FilterValueOrNull = FilterValue | null;

function filterTask(t: unknown[], filter: FilterValue) {}
