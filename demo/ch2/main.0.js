const el = document.createElement('h2')
console.log(el)
window.myVar = 123
console.log(window.document)
console.log(document)
document.title = 'My app'

const p = document.getElementById('my-paragraph')
if (!p) throw new Error("Cant find element")

p.style.color = 'blue'
p.dataset.taskId = '12345'
console.log(p.dataset)

const p2 = document.querySelector('[data-testid="p2"]')
console.log(p2.dataset.taskid)

const myDiv = document.getElementById('my-div')
// nope !!!!
// myDiv.innerHTML = '<p>Pragraph</p><img src="existepas.jpg" onerror="javascript: alert(\'coucou\')"/>'
myDiv.textContent = '<p>Pragraph</p><img src="existepas.jpg" onerror="javascript: alert(\'coucou\')"/>'

const div2children = document.querySelector('#div-2').children
let i = 1;
for (const child of div2children) {
    child.style.color = (i++) % 2 === 0 ? 'blue' : 'red'
}

const div3 = document.getElementById('div-3')
const paragraphs = div3.querySelectorAll('p')
console.log(paragraphs)

const button = document.createElement('button')
button.textContent = 'Click me'
window.document.body.append(button)
button.onclick = () => {
    const answer = window.confirm('Voulez vous quitter ?')
    if (answer) window.close()
    const username = window.prompt('Enter username', 'alice')
    console.log(username)
}


const home = document.createElement('p')
home.textContent = "welcome to my app"
const contact = document.createElement('p')
contact.textContent = 'Contact us by mail : app@mydomain.com'

const outlet = document.getElementById('router-outlet')
outlet.textContent = 'please wait...'

window.addEventListener('hashchange', () => {
    const page = window.location.hash
    switch (page) {
        case '#home': outlet.innerHTML = ''; outlet.append(home); break;
        case '#contact': outlet.innerHTML = ''; outlet.append(contact); break;
    }
})

let j = 0;
const timerId = setInterval(() => {
    console.log(++j)
    if (j >= 10) clearInterval(timerId)
}, 1000)

const timeoutId = setTimeout(() => {
    console.log('DONE !')
}, 2000)

clearTimeout(timeoutId);