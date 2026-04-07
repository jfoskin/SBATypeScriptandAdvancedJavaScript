import { Product } from '../src/models/Product'
import { ErrorHandling } from '../src/utils/errorHandler'
import { getProducts } from '../src/services/apiService'
import { calculateTax } from '../src/utils/taxCalculator'
import { calculateDiscount } from '../src/utils/discountCalculator'


// const newProducts = async () => {
//     const books = await getProducts()
//     console.log(books)
// }

// newProducts()

const blanket = new Product(1, 'The warm', 'These are the details you need to pass', 'retail', 50.00, 3.7, 10, 0)
const camera = new Product(1, 'Sony', 'These are the details you need to pass about the camera', 'retail', 150.00, 2.7, 10, 0)


const createProductInstance = async (newProduct) => {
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


createProductInstance(camera)


