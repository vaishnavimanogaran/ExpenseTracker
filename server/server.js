
require('dotenv').config();

const http = require('http');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const app = require('./app');
const corsOptions = require('./corsOptions');

const server = http.createServer(app);

const io = new Server(server, {
  cors: corsOptions,
});

// Socket.IO JWT authentication
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;

  if (!token) {
    return next(new Error('No token'));
  }

  try {
    socket.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.user.name}`);

  socket.on('expenseActivity', (data) => {
    io.emit('expenseNotification', {
      ...data,
      senderId: socket.user.id,
    });
  });

  socket.on('sendmessage', ({ message }) => {
    io.emit('receiveMessage', {
      senderId: socket.user.id,
      senderName: socket.user.name,
      message,
    });
  });

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.user.name}`);
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
