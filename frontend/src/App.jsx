
import React, {useEffect, useState} from 'react';
import io from 'socket.io-client';
const socket = io('http://localhost:4000');

export default function App(){
  const [vehicles,setVehicles]=useState([]);
  const [name,setName]=useState('');
  const [chat,setChat]=useState([]);
  const [msg,setMsg]=useState('');

  useEffect(()=>{
    fetch('http://localhost:4000/api/vehicles')
      .then(r=>r.json()).then(setVehicles);
    socket.on('update', v=>setVehicles(x=>[...x,v]));
    socket.on('chat', m=>setChat(c=>[...c,m]));
  },[]);

  const add=()=>fetch('http://localhost:4000/api/vehicles',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name,status:'available'})
  });

  return (
    <div>
      <h1>Vehicle Rental & Repair</h1>
      <input onChange={e=>setName(e.target.value)}/>
      <button onClick={add}>Add Vehicle</button>
      <ul>{vehicles.map(v=><li key={v._id}>{v.name} - {v.status}</li>)}</ul>
      <h2>Live Chat</h2>
      <input onChange={e=>setMsg(e.target.value)}/>
      <button onClick={()=>socket.emit('chat',msg)}>Send</button>
      <ul>{chat.map((c,i)=><li key={i}>{c}</li>)}</ul>
    </div>
  );
}
