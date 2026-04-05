export class Product {
    id: number
    title: string
    description: string
    category: string
    price: number
    rating: number
    stock: number
    discountPercentage: number | 0

    constructor(id: number, title: string, description: string, category: string, price: number, rating: number, stock: number, discountPercentage: number) {
        this.id = id
        this.title = title
        this.description = description
        this.category = category
        this.price = price
        this.rating = rating
        this.stock = stock
        this.discountPercentage = discountPercentage
    }

    displayDetails(): string {
        return `${this.title} ${this.category}${this.description}  ${this.rating} ${this.stock} ${this.price}`
    }

    getPriceWithDiscount(): number {
        return this.price - (this.price * this.discountPercentage)
    }
}


// const book = new Product(1, 'The SBA', 'These are the details you need to pass', 'groceries', 5.99, 3.5, 10, 0)

// console.log(book)