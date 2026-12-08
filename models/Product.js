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

    getDescription() {
        return `${this.name} (${this.category}) - $${this.price.toFixed(2)}`;
    }

}

module.exports = Product;