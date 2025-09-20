import React, { useState } from 'react';
import api from '../services/api';

export default function Reports(){
  const [shareId,setShareId] = useState('');
  const [loaded,setLoaded] = useState();

  async function save(){
    const { data } = await api.post('/reports', { filters:{}, snapshots:{} });
    setShareId(data.shareId);
  }
  async function open(){
    if(!shareId) return;
    const { data } = await api.get(`/reports/${shareId}`);
    setLoaded(data);
  }

  return (
    <div className="grid" style={{padding:16}}>
      <div className="card">
        <button className="primary" onClick={save}>Save Current Report</button>
        <div style={{marginTop:12, display:'flex', gap:8}}>
          <input placeholder="shareId" value={shareId} onChange={e=>setShareId(e.target.value)} />
          <button onClick={open}>Open</button>
        </div>
        {loaded && <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(loaded,null,2)}</pre>}
      </div>
    </div>
  );
}
