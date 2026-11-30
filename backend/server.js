
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const rooms = new Map();
const PORT = process.env.PORT || 3000;

const makeCode = () => crypto.randomBytes(3).toString('hex').toUpperCase();

app.get('/', (_req, res) => {
  res.json({ app: 'HeartSync', status: 'running' });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, socketio: true, rooms: rooms.size });
});

app.post('/api/rooms', (_req, res) => {
  let code = makeCode();

  while (rooms.has(code)) {
    code = makeCode();
  }

  rooms.set(code, {
    members: new Map(),
    history: [],
    createdAt: Date.now()
  });

  res.status(201).json({ code });
});

app.get('/api/rooms/:code', (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  const room = rooms.get(code);

  res.json({
    exists: !!room,
    online: room ? room.members.size : 0
  });
});

function getSnapshot(code) {
  const room = rooms.get(code);

  if (!room) {
    return {
      code,
      members: [],
      connected: false
    };
  }

  const members = [...room.members.entries()].map(([id, member]) => ({
    id,
    name: member.name,
    avatar: member.avatar
  }));

  return {
    code,
    members,
    connected: members.length >= 2
  };
}

function broadcastPresence(code) {
  if (!rooms.has(code)) return;

  io.to(code).emit('presence', getSnapshot(code));
}

function saveHistory(code, item) {
  const room = rooms.get(code);
  if (!room) return;

  room.history.push(item);

  if (room.history.length > 100) {
    room.history = room.history.slice(-100);
  }
}

function joinRoom(socket, code, name, avatar, callback) {
  const normalized = String(code || '').trim().toUpperCase();
  const room = rooms.get(normalized);

  if (!normalized || !room) {
    const result = {
      ok: false,
      error: 'Invalid room code. Ask your partner to create a room first.'
    };

    socket.emit('room-error', result.error);
    if (callback) callback(result);
    return;
  }

  if (room.members.size >= 2 && !room.members.has(socket.id)) {
    const result = {
      ok: false,
      error: 'This private room already has two people.'
    };

    socket.emit('room-error', result.error);
    if (callback) callback(result);
    return;
  }

  if (socket.data.roomCode) {
    const previousCode = socket.data.roomCode;
    const previousRoom = rooms.get(previousCode);

    if (previousRoom) {
      previousRoom.members.delete(socket.id);
      socket.leave(previousCode);
      broadcastPresence(previousCode);
    }
  }

  socket.data.roomCode = normalized;
  socket.data.name = String(name || 'Friend').trim().slice(0, 24);
  socket.data.avatar = avatar || '♡';

  room.members.set(socket.id, {
    name: socket.data.name,
    avatar: socket.data.avatar
  });

  socket.join(normalized);

  const snapshot = getSnapshot(normalized);

  socket.emit('presence', snapshot);

  const result = {
    ok: true,
    code: normalized,
    snapshot
  };

  if (callback) callback(result);

  broadcastPresence(normalized);
}

io.on('connection', socket => {
  console.log('Socket connected:', socket.id);

  socket.on('create-room', ({ name, avatar } = {}, callback) => {
    console.log('Create room request:', name);

    let code = makeCode();

    while (rooms.has(code)) {
      code = makeCode();
    }

    rooms.set(code, {
      members: new Map(),
      history: [],
      createdAt: Date.now()
    });

    joinRoom(socket, code, name, avatar, callback);
  });

  socket.on('join-room', ({ code, name, avatar } = {}, callback) => {
    console.log('Join room request:', code, name);
    joinRoom(socket, code, name, avatar, callback);
  });

  socket.on('emotion', payload => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    const data = {
      ...payload,
      sender: socket.data.name,
      time: Date.now()
    };

    saveHistory(code, { type: 'emotion', ...data });
    socket.to(code).emit('emotion', data);
  });

  socket.on('chat-message', payload => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    const data = {
      id: crypto.randomUUID(),
      message: String(payload?.message || '').slice(0, 1000),
      sender: socket.data.name,
      time: Date.now()
    };

    saveHistory(code, { type: 'chat-message', ...data });
    io.to(code).emit('chat-message', data);
  });

  socket.on('typing', payload => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    socket.to(code).emit('typing', {
      isTyping: Boolean(payload?.isTyping),
      sender: socket.data.name
    });
  });

  socket.on('heartbeat', payload => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    const data = {
      sender: socket.data.name,
      time: Date.now()
    };

    saveHistory(code, { type: 'heartbeat', ...data });
    socket.to(code).emit('heartbeat', data);
  });

  socket.on('character', payload => {
    const code = socket.data.roomCode;
    if (!code || !rooms.has(code)) return;

    const avatar = payload?.avatar || '♡';

    socket.data.avatar = avatar;

    rooms.get(code).members.set(socket.id, {
      name: socket.data.name,
      avatar
    });

    broadcastPresence(code);

    socket.to(code).emit('character', {
      sender: socket.data.name,
      avatar
    });
  });

  socket.on('disconnect', () => {
    const code = socket.data.roomCode;

    console.log('Socket disconnected:', socket.id);

    if (code && rooms.has(code)) {
      rooms.get(code).members.delete(socket.id);
      broadcastPresence(code);
    }
  });
});

server.listen(PORT, () => {
  console.log(`HeartSync server listening on port ${PORT}`);
});
