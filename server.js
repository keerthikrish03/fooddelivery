const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample users database (in-memory)
const users = [
  { id: 1, username: 'user1', password: 'pass1' },
  { id: 2, username: 'user2', password: 'pass2' },
];

// Sample menu items
const menuItems = [
  { id: 1, name: 'Pizza', price: 9.99 },
  { id: 2, name: 'Burger', price: 7.99 },
  { id: 3, name: 'Sushi', price: 14.99 },
];

// Store orders
const orders = [];

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    // For simplicity, just return user id and username as "token"
    res.json({ message: 'Login successful', userId: user.id, username: user.username });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Get menu items
app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

// Place a new order
app.post('/api/orders', (req, res) => {
  const { userId, items } = req.body;

  if (!userId || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Invalid order data' });
  }

  const orderId = orders.length + 1;
  const order = {
    id: orderId,
    userId,
    items,
    status: 'pending',
    createdAt: new Date(),
  };

  orders.push(order);
  res.status(201).json({ message: 'Order placed successfully', orderId });
});

// Get all orders (for admin or user)
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
