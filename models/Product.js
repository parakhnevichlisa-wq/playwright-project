class Product {
    constructor(name, price, category) {
        this.name = name;
        this.price = price;
        this.category = category;
    }

    getDiscountedPrice(discount) {
        if (discount < 0 || discount > 100) {
            throw new Error('Discount must be between 0 and 100');
        }

        return this.price * (1 - discount / 100);
    }

}

module.exports = Product;