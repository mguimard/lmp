import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTasks, removeTask, toggleTask } from '../src/tasks.js';

const tasks = [
  { id: 'a', title: 'Lire', done: false },
  { id: 'b', title: 'Coder', done: true }
];

// TP 2 : remplacer ces TODO par de vrais tests.
test.todo('bascule une tâche sans modifier le tableau initial');
test.todo('supprime une tâche par son identifiant');
test.todo('filtre les tâches actives et terminées');

assert.ok({ filterTasks, removeTask, toggleTask, tasks });