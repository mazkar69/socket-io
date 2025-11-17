import { Server } from 'socket.io';

let io;

export const initializeSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: '*',
        },
    });

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
        });

        // Example: Listen to custom events
        socket.on('greet', (message) => {
            console.log(`Greet message from ${socket.id}: ${message}`);
            socket.emit('greet', 'Hello from server!');
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized! Call initializeSocket first.');
    }
    return io;
};


//Note: We can't add io to the req.io in middleware because socket.io works on a different protocol (WebSocket) than HTTP. Each HTTP request does not have a persistent socket connection associated with it. And if a user hit 100 endpoints, 100 different socket connections will be created which is not efficient. So we initialize socket.io once and use getIO() to access the io instance wherever needed.