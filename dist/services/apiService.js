"use strict";
//functions to fetch data
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = void 0;
const getProducts = async () => {
    try {
        let response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        console.log(data);
    }
    catch (error) {
        console.log(error);
    }
};
exports.getProducts = getProducts;
// getProducts()
//# sourceMappingURL=apiService.js.map