"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    id;
    title;
    description;
    category;
    price;
    rating;
    stock;
    discountPercentage;
    constructor(id, title, description, category, price, rating, stock, discountPercentage) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.price = price;
        this.rating = rating;
        this.stock = stock;
        this.discountPercentage = discountPercentage;
    }
    displayDetails() {
        return `${this.title} ${this.category}${this.description}  ${this.rating} ${this.stock} ${this.price}`;
    }
    getPriceWithDiscount() {
        return this.price - (this.price * this.discountPercentage);
    }
}
exports.Product = Product;
// const book = new Product(1, 'The SBA', 'These are the details you need to pass', 'groceries', 5.99, 3.5, 10, 0)
// console.log(book)
//# sourceMappingURL=Product.js.map