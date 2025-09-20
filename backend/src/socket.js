export function setupSockets(io){
  io.on('connection', (socket)=>{
    const t = setInterval(()=> socket.emit('tick', { ts: Date.now() }), 15000);
    socket.on('disconnect', ()=> clearInterval(t));
  });
}
