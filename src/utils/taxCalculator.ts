import { Product } from '../models/Product.ts'

export const calculateTax = (product: Product, tax: number = .0475): number => {
    if (product.category === 'groceries') {
        tax = .03
        return product.price * tax
    } else {

        return product.price * tax
    }
}


// const book = new Product(1, 'The SBA', 'These are the details you need to pass', 'groceries', 100, 3.5, 10, 0)

// console.log(calculateTax(book))




