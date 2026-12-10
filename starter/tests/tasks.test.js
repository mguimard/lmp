import assert from "node:assert/strict";
import test from "node:test";
import { addTask, countRemaining, filterTasks, normalizeTitle, removeTask, toggleTask } from "../src/tasks.js";

const now = new Date("2026-01-01T00:00:00.000Z");

// TP 1 et TP 3 : remplacer ces TODO par de vrais tests.
test("normalise un titre", () => {
    const result = normalizeTitle(" Do   this ");
    assert.equal(result, "Do this");
});

test("it should return an empty string", () => {
    const result = normalizeTitle("     ");
    assert.equal(result, "");

    assert.equal(normalizeTitle(""), "");
    assert.equal(normalizeTitle(null), "");
});

test("ajoute une tâche valide", () => {
    const date = new Date();
    const newTasks = addTask([], "   Do   this   ", date);
    assert.equal(newTasks.length, 1);
    assert.equal(newTasks[0].title, "Do this");
    assert.equal(newTasks[0].done, false);
    assert.equal(newTasks[0].createdAt, date.toISOString());
});

test("refuse une tâche invalide", () => {
    assert.throws(() => {
        return addTask([], "  ");
    }, /obligatoire/);
});

test("compte les tâches restantes", () => {
    assert.equal(countRemaining([]), 0);
});

test("addTask should not alter the input", () => {
    const arr = [];
    const result = addTask(arr, "do this");
    assert.equal(arr.length, 0);
    assert.equal(result.length, 1);
});

test("UUID check", () => {
    const result = addTask([], "do this");
    const id = result[0].id;
    assert.equal(typeof id, "string");
});

test("toogle task", () => {
    const tasks = [{ id: "1", title: "do this", done: false }];
    const newTasks = toggleTask(tasks, "1");
    assert.equal(newTasks[0].done, true);
    assert.equal(tasks[0].done, false);
    assert.equal(newTasks[0].id, "1");
    assert.equal(newTasks[0].title, "do this");
});

test("toogle task should do nothing on unknown id", () => {
    const tasks = [{ id: "1", title: "do this", done: false }];
    const newTasks = toggleTask(tasks, "existe pas");
    assert.deepEqual(tasks, newTasks);
});

test("remove task", () => {
    const tasks = [
        { id: "a", title: "do this", done: false },
        { id: "b", title: "do this", done: false }
    ];

    const newTasks = removeTask(tasks, "a");
    assert.equal(newTasks.length, 1);
    assert.equal(newTasks[0].id, "b");
});

test("remove task should do nothing on unknown id", () => {
    const tasks = [
        { id: "a", title: "do this", done: false },
        { id: "b", title: "do this", done: false }
    ];

    const newTasks = removeTask(tasks, "existe pas");
    assert.equal(newTasks.length, 2);
});

test("filter tasks", () => {
    const tasks = [
        { id: "a", title: "do this", done: false },
        { id: "b", title: "do this", done: true }
    ];

    assert.equal(filterTasks(tasks, "all").length, 2);
    assert.equal(filterTasks(tasks, "whatever value").length, 2);
    assert.equal(filterTasks(tasks, "active").length, 1);
    assert.equal(filterTasks(tasks, "done").length, 1);

});

test("filter tasks should not alter the input", () => {
    const tasks = [
        { id: "a", title: "do this", done: false },
        { id: "b", title: "do this", done: true }
    ];
    const original = tasks;

    const result = filterTasks(tasks, "done");
    console.table(tasks);
    console.table(result);
    assert.notEqual(tasks, result);
    assert.equal(original, tasks);
});

assert.ok({ addTask, countRemaining, normalizeTitle, now });
