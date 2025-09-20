import React from 'react';
export default function DateFilters({ start, end, setStart, setEnd, onRefresh }){
  return (
    <div className="card" style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
      <label>Start <input type="date" value={start} onChange={e=>setStart(e.target.value)} /></label>
      <label>End <input type="date" value={end} onChange={e=>setEnd(e.target.value)} /></label>
      <button className="primary" onClick={onRefresh}>Refresh</button>
      <div style={{marginLeft:'auto', display:'flex', gap:8}}>
        <button onClick={()=>{ const d=new Date(); const s=new Date(); s.setDate(d.getDate()-7); setStart(s.toISOString().slice(0,10)); setEnd(d.toISOString().slice(0,10)); }}>Last 7d</button>
        <button onClick={()=>{ const d=new Date(); const s=new Date(); s.setDate(d.getDate()-30); setStart(s.toISOString().slice(0,10)); setEnd(d.toISOString().slice(0,10)); }}>Last 30d</button>
        <button onClick={()=>{ const d=new Date(); const s=new Date(); s.setMonth(d.getMonth()-3); setStart(s.toISOString().slice(0,10)); setEnd(d.toISOString().slice(0,10)); }}>Last 90d</button>
      </div>
    </div>
  );
}
