const alice = { name: 'alice', age: 25 }
const bob = { name: 'bob', age: 25 }

const users = [alice, bob]
console.log(users)

const users2 = users.map(u => ({ ...u }))
users2[0].age++

console.log(alice)
console.log(users)
console.log(users2)

/*const alice2 = { ...alice }; // shallow copy
alice2.age++
console.log(alice.age) // ?*/