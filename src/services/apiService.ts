//functions to fetch data

const getProducts = async () => {
    let data = await fetch('https://dummyjson.com/products')
        .then(res => res.json())

    console.log(data)
}

getProducts()
