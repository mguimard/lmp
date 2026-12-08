function add(a, b) {
    return a + b
}

function addTo10(x) {
    return add(x, 10)
}

function addTo10v2() {
    // .....
    return function (x) {
        return add(x, 10)
    }
}

console.log(addTo10(1)) // 11
console.log(addTo10v2()) // function

const f = addTo10v2();
const result = f(1) // 11