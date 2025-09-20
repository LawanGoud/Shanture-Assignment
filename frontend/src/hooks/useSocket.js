import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
export function useSocket(onTick){
  const ref = useRef();
  useEffect(()=>{
    ref.current = io('http://localhost:4000');
    ref.current.on('tick', onTick);
    return ()=> ref.current?.disconnect();
  },[onTick]);
}
