// 5MB maximum
// clé valeur
// synchrone (bloque le UI thread)
// strings only

function write() {
    localStorage.user = 'alice'
    localStorage.age = 25
    localStorage.task = JSON.stringify({ id: '123', title: 'todo' })
}

function read() {
    console.log(typeof localStorage.age)
    console.log(localStorage.user, localStorage.age)
    console.log(JSON.parse(localStorage.task || '{"id":"456"}'))
}

function clear() {
    localStorage.clear()
}

document.getElementById('write')
    .addEventListener('click', write)
document.getElementById('read')
    .addEventListener('click', read)
document.getElementById('clear')
    .addEventListener('click', clear)

async function main() {

    // gestion du cache avec service worker
    if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.register('./sw.js')
        const registration = await navigator.serviceWorker.ready
        console.log('registered')

        navigator.serviceWorker.addEventListener("message", (event) => {
            console.log("Broadcast received:", event.data);
        });


        setInterval(() => {
            registration.active.postMessage('coucou')
            console.log('sent')
        }, 1000)

    }
}

main()