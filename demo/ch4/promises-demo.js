async function getPainsChocolats() {
    return new Promise((resolve, reject) => {
        // ...
        // ...
        console.log('Promise')
        setTimeout(() => {
            if (Math.random() > 0.1) resolve('ok')
            else reject('ko')
        }, 1000)
    })
}
// avant 2019
// getPainsChocolats().then((data) => console.log(data), (err) => console.log(err))
// depuis es2019 async + await

async function main() {
    try {
        console.log('T1')
        const data = await getPainsChocolats() // attente 2000ms
        console.log('T2')
        console.log(data)

        const data2 = await getPainsChocolats()
        console.log(data2)
    } catch (err) {
        console.log('T3')
        console.error(err)
    }
    console.log('T4')
}

main()