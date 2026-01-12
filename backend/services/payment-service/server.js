const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce_payments', {})
.then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));
// Transaction Model
const TransactionSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  amount: { type: Number, required: true },
  paymentMethod: { 
    type: String, 
    enum: ['cod', 'card', 'upi', 'netbanking'], 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['pending', 'completed', 'failed', 'refunded'], 
    default: 'pending' 
  },
  transactionId: String,
  gatewayResponse: Object
}, { timestamps: true });

const Transaction = mongoose.model('Transaction', TransactionSchema);

// Routes
// POST process payment
app.post('/api/payments/process', async (req, res) => {
  try {
    const { orderId, userId, amount, paymentMethod } = req.body;
    
    const transaction = new Transaction({
      orderId,
      userId,
      amount,
      paymentMethod,
      transactionId: 'TXN' + Date.now(),
      status: paymentMethod === 'cod' ? 'completed' : 'pending'
    });

    await transaction.save();
    
    // Simulate payment gateway response
    if (paymentMethod !== 'cod') {
      // In production, integrate with actual payment gateway
      setTimeout(async () => {
        transaction.status = 'completed';
        await transaction.save();
      }, 2000);
    }

    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET transaction by order
app.get('/api/payments/order/:orderId', async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ 
      orderId: req.params.orderId 
    });
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST initiate refund
app.post('/api/payments/refund/:transactionId', async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ 
      transactionId: req.params.transactionId 
    });
    
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    if (transaction.status !== 'completed') {
      return res.status(400).json({ 
        error: 'Can only refund completed transactions' 
      });
    }

    transaction.status = 'refunded';
    await transaction.save();

    res.json({ 
      message: 'Refund initiated successfully', 
      transaction 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3006;
app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});
