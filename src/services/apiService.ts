//functions to fetch list of products
export const getProducts = async () => {
    try {

        let response = await fetch(`https://dummyjson.com/products`)
        const data = await response.json()

        console.log(data)
        return data
    } catch (error) {
        console.log(error)
    }
}


//fetch a single product
export const getProduct = async (id: number) => {
    try {

        let response = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await response.json()

        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

// getProduct(25)


