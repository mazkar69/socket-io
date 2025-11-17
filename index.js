import express from 'express';
const app = express();
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeSocket } from './middleware/socketConfig.js';

dotenv.config();
const PORT = process.env.PORT || 9000;

app.use(cors());

// app.listen() returns an HTTP server instance. Which is equivalent to http.createServer(app).
const serverHttp = http.createServer(app);

// ============== Socket.io Setup ===============
// Initialize Socket.IO once and handle all connections in socketConfig.js
initializeSocket(serverHttp);


// =============== Express Setup ===============
app.get('/', (req, res) => {
    res.json({ message: 'Server is up and running' });
});

// Example: Using io in a route (import getIO from socketConfig.js)
import { getIO } from './middleware/socketConfig.js';
//When user hit /notify endpoint, notification is sent to all connected clients
app.post('/notify', (req, res) => {
    const io = getIO();
    io.emit('notification', { message: 'Hello all clients!' });
    res.json({ success: true });
});


// ==============================================

serverHttp.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


