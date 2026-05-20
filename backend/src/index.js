const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

// Routes - commented out until structure is ready
// const authRoutes = require('./routes/auth');
// const scooterRoutes = require('./routes/scooters');
// const serviceRoutes = require('./routes/services');
// const paymentRoutes = require('./routes/payments');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH'],
  },
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb' }));

// Routes - uncomment when ready
// app.use('/api/auth', authRoutes);
// app.use('/api/scooters', scooterRoutes);
// app.use('/api/services', serviceRoutes);
// app.use('/api/payments', paymentRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  socket.on('service_update', (data) => {
    io.emit('service_update', data);
  });
  
  socket.on('payment_status', (data) => {
    io.emit('payment_status', data);
  });
  
  socket.on('mechanic_quote', (data) => {
    io.emit('mechanic_quote', data);
  });
});

// Make io accessible to routes
app.locals.io = io;

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});

module.exports = { app, server, io };
