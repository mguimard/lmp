function add(a, b) {
    return a + b
}

const add2 = function (a, b) {
    return a + b
}

const add3 = (a, b) => {
    return a + b
}

const add4 = (a, b) => a + b

function f() {
    console.log(arguments)
}

f()
f(1, 2, 3)
f('alice')

/**
 * This function divides 1 by a number x
 * @param {number} x the number
 * @returns the result
 */
function g(x = 2) {
    if (typeof x !== 'number') throw new Error('x must be a number')
    console.log(x)
    return 1 / x;
}
/*
let result = g('coucou') // boom
console.log(result)
*/



function h({ name }) { // destructuration
    console.log(name)
}

const alice = { name: 'alice', age: 25 }
h(alice)

let animal = { pattes: 4, couleur: 'blanc' }
let { couleur, pattes } = animal;
console.log(couleur, pattes)