# Socket.IO Emit Cheatsheet

## Server-Side Emit Patterns

### Basic Emits

```javascript
io.on("connection", (socket) => {
  
  // Emit to sender only
  socket.emit(/* ... */);
  
  // Emit to all clients EXCEPT sender
  socket.broadcast.emit(/* ... */);
  
  // Emit to ALL connected clients (including sender)
  io.emit(/* ... */);
  
});
```

### Room-Based Emits

```javascript
// To all clients in room1 EXCEPT sender
socket.to("room1").emit(/* ... */);

// To multiple rooms EXCEPT sender
socket.to(["room1", "room2"]).emit(/* ... */);

// To all clients in room1 (including sender if in room)
io.in("room1").emit(/* ... */);

// To room1 and/or room2 EXCEPT those in room3
io.to(["room1", "room2"]).except("room3").emit(/* ... */);
```

Here is a **short, clean, ready-to-paste Markdown note** for your Socket.IO documentation:

---

##  🔹 Difference Between `io.to()` and `io.in()`

Although both are used to emit events to rooms, they are essentially the same with minor semantic differences:

### **`io.to(room)`**

* Sends an event to **all clients in the specified room**.
* More readable and commonly used.
* Internally works as an alias of `io.in(room)`.
* Good for **simple, single-room emits**.

```js
io.to("room1").emit("event", data);
```

### **`io.in(room)`**

* Also sends an event to **all clients in the room**.
* Supports **chaining multiple rooms**:

```js
io.in("room1").in("room2").emit("event", data);
```

* Useful when you want to broadcast to multiple room groups at once.

### **Summary**

| Feature                      | `io.to()`       | `io.in()`   |
| ---------------------------- | --------------- | ----------- |
| Emits to a room              | ✔️              | ✔️          |
| Supports multi-room chaining | ❌               | ✔️          |
| More readable                | ✔️              | ❌           |
| Performance difference       | None            | None        |
| Under the hood               | Alias of `in()` | Core method |

**Conclusion:**
Both work the same.
Use **`io.to()`** for clarity.
Use **`io.in()`** only when chaining multiple rooms.

---


### Namespace Emits

```javascript
// To all clients in namespace "myNamespace"
io.of("myNamespace").emit(/* ... */);

// To all clients in room1 within namespace "myNamespace"
io.of("myNamespace").to("room1").emit(/* ... */);
```

### Private Messages

```javascript
// To individual socket by socketId (private message)
io.to(socketId).emit(/* ... */);
```

**⚠️ WARNING:** `socket.to(socket.id).emit()` will NOT work as expected. It sends to everyone in the room named `socket.id` except the sender. Use `socket.emit()` instead.

### Multi-Node Setup

```javascript
// To all clients on THIS node only (when using multiple nodes)
io.local.emit(/* ... */);
```

## Advanced Emit Options

### Acknowledgements

```javascript
// With acknowledgement callback
socket.emit("question", (answer) => {
  // Handle answer from client
});

// To all clients with acknowledgements
io.timeout(5000).emit("hello", "world", (err, responses) => {
  if (err) {
    // Some clients did not acknowledge within 5 seconds
  } else {
    console.log(responses); // Array of responses (one per client)
  }
});
```

### Compression

```javascript
// Disable compression for this emit
socket.compress(false).emit(/* ... */);
```

### Volatile Events

```javascript
// Event may be dropped if connection is not writable
socket.volatile.emit(/* ... */);
```

**Use Case:** Real-time data where missing an update is acceptable (e.g., game positions, live tracking)

### Timeout

```javascript
// Emit with timeout
socket.timeout(5000).emit("my-event", (err) => {
  if (err) {
    // Client did not acknowledge within 5 seconds
  }
});
```

---

## Client-Side Emit Patterns

### Basic Emit

```javascript
// Emit to server
socket.emit(/* ... */);
```

### With Acknowledgement

```javascript
socket.emit("question", (answer) => {
  // Handle answer from server
});
```

### Without Compression

```javascript
socket.compress(false).emit(/* ... */);
```

### Volatile Event

```javascript
// Event may be dropped if connection is not writable
socket.volatile.emit(/* ... */);
```

### With Timeout

```javascript
socket.timeout(5000).emit("my-event", (err) => {
  if (err) {
    // Server did not acknowledge within 5 seconds
  }
});
```

---

## Reserved Events

⚠️ **Do NOT use these event names in your application:**

| Event Name | Description |
|------------|-------------|
| `connect` | Fired when connection is established |
| `connect_error` | Fired when connection fails |
| `disconnect` | Fired when connection is closed |
| `disconnecting` | Fired before disconnect |
| `newListener` | Fired when a new listener is added |
| `removeListener` | Fired when a listener is removed |

### Example of What NOT to Do

```javascript
// ❌ BAD - Will throw an error
socket.emit("disconnecting");

// ✅ GOOD - Use custom event names
socket.emit("userDisconnecting");
```

---

## Quick Reference Table

| Pattern | Sends To |
|---------|----------|
| `socket.emit()` | Sender only |
| `socket.broadcast.emit()` | Everyone except sender |
| `io.emit()` | Everyone including sender |
| `socket.to("room").emit()` | Room members except sender |
| `io.in("room").emit()` | All room members |
| `io.to(socketId).emit()` | Specific socket (private) |
| `io.of("namespace").emit()` | Everyone in namespace |
| `io.local.emit()` | Clients on current node only |
