"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("../src/models/Product");
const errorHandler_1 = require("../src/utils/errorHandler");
const apiService_1 = require("../src/services/apiService");
const taxCalculator_1 = require("../src/utils/taxCalculator");
const discountCalculator_1 = require("../src/utils/discountCalculator");
// const newProducts = async () => {
//     const books = await getProducts()
//     console.log(books)
// }
// newProducts()
const blanket = new Product_1.Product(1, 'The warm', 'These are the details you need to pass', 'retail', 50.00, 3.7, 10, 0);
const camera = new Product_1.Product(1, 'Sony', 'These are the details you need to pass about the camera', 'retail', 150.00, 2.7, 10, 0);
const createProductInstance = async (newProduct) => {
    try {
        let response = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProduct)
        });
        let data = await response.json();
        console.log(data);
    }
    catch (error) {
        console.error(`hello Error:`, error);
    }
};
createProductInstance(camera);
//# sourceMappingURL=index.js.map