//functions to fetch data

export const getProducts = async () => {
    try {

        let response = await fetch('https://dummyjson.com/products')
        const data = await response.json()

        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

// getProducts()


