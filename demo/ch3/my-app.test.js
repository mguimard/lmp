import assert from "node:assert/strict";
import test from "node:test";
//import sinon from 'sinon';
import esmock from 'esmock';
import { add, getData2 } from "./my-app.js";

test('It should work', () => {
    const result = add(1, 1);
    assert.equal(result, 2)
})

test('It should get the data from API', async () => {

    global.document = {
        body: {
            innerHTML: ''
        }
    }

    const { getData } = await esmock('./my-app.js', {
        './my-db.js': { getDataFromAPI: () => 'stub data' }
    })

    const result = getData()
    assert.equal(result, 'stub data')
})

test('it should call a mock', () => {
    const result = getData2(() => 'fake')
    assert.equal(result, 'fake')
})