const express = require('express');
const cors = require('cors');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100
});
app.use(limiter);

// Service URLs
const SERVICES = {
  product: 'http://localhost:3001',
  cart: 'http://localhost:3002',
  user: 'http://localhost:3003',
  order: 'http://localhost:3004',
  review: 'http://localhost:3005',
  payment: 'http://localhost:3006'
};

// Gateway Routes - Forward requests to microservices
app.use('/api/products', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.product}/api/products${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

app.use('/api/cart', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.cart}/api/cart${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

app.use('/api/users', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.user}/api/users${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

app.use('/api/orders', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.order}/api/orders${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

app.use('/api/reviews', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.review}/api/reviews${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

app.use('/api/payments', async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${SERVICES.payment}/api/payments${req.url}`,
      data: req.body,
      headers: req.headers
    });
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ 
      error: error.message 
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Gateway is running' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});