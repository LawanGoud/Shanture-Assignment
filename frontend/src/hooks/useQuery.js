import { useEffect, useState } from 'react';
export function useQuery(fn, deps){
  const [data,setData] = useState();
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState();
  useEffect(()=>{ let alive=true; (async()=>{
    try{ setLoading(true); const res = await fn(); if(alive) setData(res?.data); }
    catch(e){ if(alive) setError(e); }
    finally{ if(alive) setLoading(false); }
  })(); return ()=>{ alive=false; } }, deps);
  return { data, loading, error };
}
