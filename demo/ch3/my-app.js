import { getDataFromAPI } from "./my-db.js";

export function add(a, b) {
    return a + b
}

export function getData() {
    // ...
    const data = getDataFromAPI();
    document.body.innerHTML += data
    // ...
    return data;
}
if (typeof document !== 'undefined' && document.getElementById)
    document.getElementById('data').addEventListener('click', () => {
        getData()
    })


export function callReal() {
    return 'real'
}

export function getData2(fn = callReal) {
    const res = fn()
    // ...
    return res
}