# Socket.IO Notes

## Setup

Socket.IO requires passing the server instance to it. This can be done in two ways:

```javascript
// Method 1: Using Express app.listen() (returns HTTP server instance)
const io = require('socket.io')(app.listen(3000));

// Method 2: Using http.createServer()
const server = http.createServer(app);
const io = require('socket.io')(server);
```

## Testing

Use WebSocket protocol for testing in Postman:
```
ws://localhost:9000
```

## Core Concepts

### IO vs Socket

- **`io`** - Main server instance that manages all connections
- **`socket`** - Individual client instance representing a connected user

**Key Difference:**
- `io.emit()` → Sends to **all** connected clients
- `socket.emit()` → Sends to **one specific** client

### Client vs Server

- **Server Side:** Has access to `io` instance (manages multiple sockets)
- **Client Side:** Only has `socket` instance (connected to one server)

## Events

### Basic Syntax

- **`emit`** - Trigger an event
- **`on`** - Listen to an event

### Connection Handling

```javascript
io.on('connection', (socket) => {
    console.log('New client connected');

    // Listen to event from client
    socket.on('messageFromClient', (data) => {
        console.log('Message from client:', data);
    });

    // Send event to client
    socket.emit('messageFromServer', { msg: 'Hello from server!' });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});
```

## Event Delivery Options

### Volatile Events

By default, Socket.IO buffers events if the client is disconnected and sends them when reconnected.

```javascript
// Skip buffering - event lost if client disconnected
socket.volatile.emit('eventName', data);
```

**Use Case:** Real-time data where old events aren't useful (e.g., live cursor positions)

## Broadcasting

Sending events to multiple clients:

```javascript
// To all clients EXCEPT sender
socket.broadcast.emit('eventName', data);

// To ALL clients INCLUDING sender
io.emit('eventName', data);
```

## Event Listeners

### One-Time Listeners

```javascript
socket.once('eventName', (data) => {
    console.log('This will be logged only once:', data);
});
```

**Note:** `once` listeners are per-connection, not global. They auto-remove when client disconnects.

### Removing Listeners

```javascript
// Remove specific listener
socket.off('eventName', listenerFunction);

// Remove all listeners for an event
socket.removeAllListeners('eventName');

// Add listener back
socket.on('eventName', listenerFunction);
```

### Catch-All Listeners

```javascript
// Listen to ALL events
socket.onAny((eventName, ...args) => {
    console.log(`Received event: ${eventName}`, args);
});

// Remove catch-all listener
socket.offAny(listenerFunction);
```

## Error Handling

Socket.IO doesn't have built-in try-catch error handling. Use **acknowledgements** instead:

```javascript
socket.on('eventName', (data, callback) => {
    try {
        // Process data
        callback({ status: 'ok' });
    } catch (error) {
        callback({ status: 'error', message: error.message });
    }
});
```

## Rooms

Rooms group sockets together for targeted messaging.

### Key Features
- A socket can join **multiple rooms**
- A socket can leave rooms dynamically
- Send messages to specific room members only

### Basic Operations

```javascript
io.on('connection', (socket) => {
    // Join a room
    socket.join('room1');

    // Leave a room
    socket.leave('room1');

    // Send message to all members in a room
    io.to('room1').emit('message', 'Hello room1 members!');
});
```

### Common Pattern

Create a room with the user's ID for private messaging:

```javascript
// User joins their own room
socket.join(socket.id);

// Send message to specific user
io.to(specificUserId).emit('privateMessage', 'Hello!');
```

## Resources

📚 **Best Quick Start Tutorial:** [Socket.IO Official Tutorial](https://socket.io/docs/v4/tutorial/introduction)
