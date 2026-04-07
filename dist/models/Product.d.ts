export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    discountPercentage: number | 0;
    constructor(id: number, title: string, description: string, category: string, price: number, rating: number, stock: number, discountPercentage: number);
    displayDetails(): string;
    getPriceWithDiscount(): number;
}
//# sourceMappingURL=Product.d.ts.map