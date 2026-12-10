function f2(x: unknown) {
  if (typeof x === "string") console.log(x.trim());
}

function f3(x: any) {
  // n'utilisez jamais
  console.log(x.trim());
}

f2(123);
f3(123);
