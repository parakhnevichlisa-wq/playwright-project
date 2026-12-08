const Product = require('./Product');
const assert = require('node:assert/strict');

const product = new Product('Hammer', 25, 'Tools');

assert.equal(product.name, 'Hammer');
assert.equal(product.price, 25);
assert.equal(product.category, 'Tools');

assert.equal(product.getDiscountedPrice(20), 20);

assert.equal(
    product.getDescription(),
    'Hammer (Tools) - $25.00'
);

assert.throws(
    () => product.getDiscountedPrice(150),
    /Discount must be between 0 and 100/
);

console.log('All Product tests passed!');