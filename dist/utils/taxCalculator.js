"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("../models/Product");
const calculateTax = (product, tax = .0475) => {
    if (product.category === 'groceries') {
        tax = .03;
        return product.price * tax;
    }
    else {
        return product.price * tax;
    }
};
// const book = new Product(1, 'The SBA', 'These are the details you need to pass', 'groceries', 100, 3.5, 10, 0)
// console.log(calculateTax(book))
//# sourceMappingURL=taxCalculator.js.map