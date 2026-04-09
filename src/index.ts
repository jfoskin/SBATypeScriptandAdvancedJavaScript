import { Product } from '../src/models/Product.ts'
import { ErrorHandling } from '../src/utils/errorHandler.ts'
import { getProducts, getProduct } from '../src/services/apiService.ts'
import { calculateTax } from '../src/utils/taxCalculator.ts'
import { calculateDiscount } from '../src/utils/discountCalculator.ts'



const blanket = new Product(1, 'The warm', 'These are the details you need to pass', 'retail', 50.00, 3.7, 10, 0)
const camera = new Product(1, 'Sony', 'These are the details you need to pass about the camera', 'retail', 150.00, 2.7, 10, 0)




const getProductInstance = async (id: number) => {
    try {
        let response = await getProduct(id)
        console.log(response)

    } catch (error) {
        console.error(`hello Error:`, error)
    }

}


const getProductsInstances = async () => {
    try {
        let response = await getProducts()
        console.log(response)

    } catch (error) {
        console.error(`hello Error:`, error)
    }

}


const createProductInstance = async (newProduct: Product) => {
    try {
        let response = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProduct)
        })
        let data = await response.json()
        console.log(data)
    } catch (error) {
        console.error(`hello Error:`, error)
    }

}

// getProductInstance(2)

// createProductInstance(camera)


