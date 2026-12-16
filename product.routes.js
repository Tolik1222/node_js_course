const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

// handle get request for path /products
router.get('/products', (request, response) => {
    return response.json(products);
});

// handle get request for path /products/:brand
router.get('/products/:brand', blockSpecialBrand, (request, response) => {
    const { brand } = request.params; // Access the brand parameter from the URL

    // Filter products based on the brand parameter
    const filteredProducts = products.filter(product => product.brand === brand);

    response.json(filteredProducts); // Send the filtered products as a JSON response
});

router.get('/productswitherror', (request, response) => {
    let err = new Error("processing error ")
    err.statusCode = 400
    throw err
});

// Отримати продукт за id (додаткове завд)
// http://localhost:3000/products/id/1 має повернути JSON з об'єктом першого продукту (id: 1).
// http://localhost:3000/products/id/999 має повернути статус 404 і повідомлення {"message":"Product not found"}
router.get('/products/id/:id', (request, response) => {
    const id = Number(request.params.id);
    const product = products.find((item) => item.id === id);

    if (!product) {
        return response.status(404).json({ message: 'Product not found' });
    }

    return response.json(product);
});

module.exports = router;

