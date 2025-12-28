// POST /products — Create a new product
// GET /products — Get all products
// GET /products/:id — Get a product by ID
// PUT /products/:id — Update a product by ID
// DELETE /products/:id — Delete a product by ID


// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory storage (array of products)
let products = [
  { id: 1, name: 'HP Laptop', price: 999.99, description: 'High-performance HP laptop' },
  { id: 2, name: 'Mouse', price: 19.99, description: 'Wireless optical mouse' },
  { id: 3, name: 'printer', price: 204.99, description: 'Wireless printer' }
];
let nextId = 4; // to auto-increment IDs

// TO GET /products — Retrieve all products
app.get('/products', (req, res) => {
  res.status(200).json(products);
});

// TO GET /products/:id — Retrieve product by ID
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.status(200).json(product);
});

// FOR POST /products — Create a new product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;

  // Basic validation
  if (!name || typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Invalid input: name and non-negative price required' });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    description: description || ''
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// TO PUT /products/:id — Update a product by ID
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, price, description } = req.body;

  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  // TO Validate updates
  if (name === undefined && price === undefined && description === undefined) {
    return res.status(400).json({ error: 'At least one field (name, price, description) must be provided' });
  }

  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ error: 'Price must be a non-negative number' });
  }

  // TO Update fields
  if (name !== undefined) products[productIndex].name = name;
  if (price !== undefined) products[productIndex].price = price;
  if (description !== undefined) products[productIndex].description = description;

  res.status(200).json(products[productIndex]);
});

// TO DELETE /products/:id — Delete a product by ID
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const deletedProduct = products.splice(productIndex, 2)[0];
  res.status(200).json({ message: 'Product deleted', product: deletedProduct });
});

// TO Start server
app.listen(PORT, () => {
  console.log(` Product CRUD API running on http://localhost:${PORT}`);
});






// "scripts": {
//   "start": "node index.js",
//   "dev": "nodemon index.js"
// }

