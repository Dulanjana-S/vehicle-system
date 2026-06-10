
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/vehicles');

const Vehicle = mongoose.model('Vehicle', new mongoose.Schema({
  name: String, status: String
}));

app.get('/api/vehicles', async (req,res)=>{
  res.json(await Vehicle.find());
});

app.post('/api/vehicles', async (req,res)=>{
  const v = await Vehicle.create(req.body);
  io.emit('update', v);
  res.json(v);
});

io.on('connection', socket => {
  socket.on('chat', msg => io.emit('chat', msg));
});

server.listen(4000, ()=>console.log('Backend on 4000'));
