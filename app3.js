const express = require('express');
const app = express();
app.use(express.json());

let cart = [];

// Add Item to Cart → POST /cart
app.post('/cart', (req, res) => {
  const { id, product, price } = req.body;
  if (!id || !product || price === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  cart.push({ id, product, price });
  res.status(201).json({ message: 'Item added to cart', item: { id, product, price } });
});

// Get All Items → GET /cart
app.get('/cart', (req, res) => {
  res.json(cart);
});

// Get Cart Total → GET /cart/total
app.get('/cart/total', (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ total });
});

// Update Cart Item → PUT /cart/:id
app.put('/cart/:id', (req, res) => {
  const item = cart.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  const { product, price } = req.body;
  if (product !== undefined) item.product = product;
  if (price !== undefined) item.price = price;

  res.json({ message: 'Item updated', item });
});

// Delete Cart Item → DELETE /cart/:id
app.delete('/cart/:id', (req, res) => {
  const index = cart.findIndex(i => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Item not found' });
  cart.splice(index, 1);
  res.json({ message: 'Item deleted' });
});

// Clear Cart → DELETE /cart
app.delete('/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

// Cart Info → GET /cart/info
app.get('/cart/info', (req, res) => {
  const items = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ items, totalPrice });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🛒 Shopping Cart API running on port ${PORT}`));
