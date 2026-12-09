const URL = 'https://jsonplaceholder.typicode.com/todos/1'

const fetchButton = document.getElementById('fetch')
const cancelButton = document.getElementById('cancel')
cancelButton.disabled = true

let controller;

cancelButton.addEventListener('click', () => controller.abort())

fetchButton.addEventListener('click', async () => {
    controller = new AbortController()

    const signal = AbortSignal.any([
        controller.signal, // manuel
        AbortSignal.timeout(1000) // 1 seconde max
    ])

    fetchButton.disabled = true
    cancelButton.disabled = false
    try {
        const response = await fetch(URL, { signal })
        console.log(response)
        const status = response.status
        console.log(status)
        const todo = await response.json()
        console.log(todo)

    } catch (err) {
        console.error('boom', err)
    }
    cancelButton.disabled = true
    fetchButton.disabled = false
})