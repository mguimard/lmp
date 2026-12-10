import { JSDOM } from "jsdom";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import test from "node:test";

const index = readFileSync("./index.html");
const dom = new JSDOM(index);
/*
const dom2 = new JSDOM(`
<html>
<body>
    <ul id="some-id></ul>
</body>
</html>    
`);
*/
globalThis.document = dom.window.document;

test("it should render tasks", async () => {
    const render = await import("../src/app.js").then(m => m.render);

    render();

    const lis = document.getElementsByTagName("li");
    assert.equal(lis.length, 2);
});