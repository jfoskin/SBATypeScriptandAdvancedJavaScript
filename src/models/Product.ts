export class Product {
    id: number
    title: string
    description: string
    category: string
    price: number
    discountPercentage: number
    rating: number
    stock: number

    constructor(id: number, title: string, description: string, category: string, price: number, discountPercentage: number, rating: number, stock: number) {
        this.id = id
        this.title = title
        this.description = description
        this.category = category
        this.price = price
        this.discountPercentage = discountPercentage
        this.rating = rating
        this.stock = stock
    }

    displayDetails(): string {
        return `${this.title} ${this.category}${this.description}  ${this.rating} ${this.stock} ${this.price}`
    }

    getPriceWithDiscount(): number {
        return this.price - (this.price * this.discountPercentage)
    }
}