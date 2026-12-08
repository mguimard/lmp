const show = function (o) {
    console.log(o)
}

const users = ['alice', 'bob']
users.forEach(show)

function f(value, cb) {
    if (typeof cb === 'function')
        cb(value)
    else console.log('cb isnt a function')
}

f('joe', show)

f('jane', function (s) {
    console.log(s)
})