// file generated
// backend/src/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import penjualanRoutes from './routes/penjualanRoutes.js';
import { loadData } from './dataLoader.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load CSV data on startup
console.log('Loading CSV data...');
await loadData();
console.log('CSV data loaded successfully!');

// Routes
app.use('/api/penjualan', penjualanRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.path
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api/penjualan`);
});