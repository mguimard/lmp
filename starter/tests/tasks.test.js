import assert from 'node:assert/strict';
import test from 'node:test';
import { addTask, countRemaining, normalizeTitle } from '../src/tasks.js';

const now = new Date('2026-01-01T00:00:00.000Z');

// TP 1 et TP 3 : remplacer ces TODO par de vrais tests.
test('normalise un titre', () => {
    const result = normalizeTitle('')
    assert.equal(result, false)
});
test.todo('ajoute une tâche valide');
test.todo('compte les tâches restantes');

assert.ok({ addTask, countRemaining, normalizeTitle, now });
