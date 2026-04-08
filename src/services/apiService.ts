//functions to fetch data

export const getProducts = async (id: number) => {
    try {

        let response = await fetch(`https://dummyjson.com/products?${id}`)
        const data = await response.json()

        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

// getProducts()


