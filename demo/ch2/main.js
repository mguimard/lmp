let users = [
    { name: 'alice', age: 25 },
    { name: 'bob', age: 25 },
    { name: 'joe', age: 25 }
]

let filter = ''

const ul = document.getElementById('users')

const render = function () {
    ul.innerHTML = ''

    const filtered = filter ? users.filter(u => u.name.match(filter)) : users;

    for (const u of filtered) {
        const li = document.createElement('li')
        const span = document.createElement('span')
        span.textContent = u.name + ' ' + u.age

        const ageButton = document.createElement('button')
        ageButton.textContent = 'age++'
        ageButton.dataset.username = u.name
        ageButton.dataset.action = 'increment'

        const deleteButton = document.createElement('button')
        deleteButton.textContent = 'delete'
        deleteButton.dataset.username = u.name
        deleteButton.dataset.action = 'delete'

        // fuite mémoire !
        /*button.addEventListener('click', () => {
            u.age++;
            render()
        })*/

        li.append(span)
        li.append(ageButton)
        li.append(deleteButton)
        ul.append(li)
    }
}

ul.addEventListener('click', (event) => {
    console.log(event)
    const action = event.target.dataset.action
    const username = event.target.dataset.username

    const user = users.find(u => u.name === username)

    if (action && user) {
        switch (action) {
            case 'increment':
                user.age++
                render()
                break;
            case 'delete':
                users = users.filter(u => u.name !== username)
                render()
                break;
        }
    }

    event.stopPropagation()
    return false;
})

function addUser(e) {
    const input = document.getElementById('username')
    const name = input.value.trim()
    if (name) {
        if (users.some(u => u.name === name)) {
            throw new Error("Cannot add twice the same user")
        }
        users = [...users, { name, age: 25 }]
        input.value = ''
        render()
    }
    window.location.hash = "#autre-page"
}

function doFilter(e) {
    filter = document.getElementById('filter').value
    render()
}

render()