//functions to fetch data

export const getProducts = async () => {
    try {

        let response = await fetch('https://dummyjson.com/products?limit=10')
        const data = await response.json()

        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

// getProducts()


