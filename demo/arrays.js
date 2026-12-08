const tasks = [
    { title: 'Do this', done: false },
    { title: 'Do that', done: true }
]

//console.log(tasks.length) // taille
//tasks.length = 0 // read/write
//console.log(tasks)

const tasks2 = [...tasks]; // shallow copy

tasks2.push({ title: 'Do this again', done: false })
console.log(tasks2.length)
console.log(tasks.length) // ?

for (const t of tasks) {
    console.log(t)
}
tasks.forEach((t, i) => {
    console.log(i, t)
})

console.log(tasks.filter(task => !task.done))
console.log(tasks.every(task => task.done))
console.log(tasks.some(task => task.done))

const titles = tasks.map(t => t.title)
console.log(titles)

const prices = [2, 4, 1, 23, 12]
const sorted = prices.sort((a, b) => a - b)
console.log(sorted)
console.log(prices)
