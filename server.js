const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const socketUtil = require('./utils/socket');

app.use(cors());
app.use(express.json());

// Connect DB
const connectDB = require('./config/db');
connectDB();

// Initialize socket util
socketUtil.init(io);

// Simple health check
app.get('/', (req, res) => res.send('Community Safety Hub Backend is running'));

// Routes
const sosRoutes = require('./routes/sosRoutes');
app.use('/api/sos', sosRoutes);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  // Optional: responders can "join" a responders room to receive broadcasts if you want scoped broadcasts
  socket.on('join_responders', () => {
    socket.join('responders');
    console.log('Socket joined responders room:', socket.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
