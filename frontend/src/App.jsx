import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import LeakRadar from './pages/LeakRadar';
import Simulator from './pages/Simulator';
import Reports from './pages/Reports';

export default function App(){
  const [tab,setTab] = useState('Dashboard');
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">💠 Revenue Guardian</div>
        <nav className="nav">
          {['Dashboard','Leak Radar','Simulator','Reports'].map(t=> (
            <a key={t} className={tab===t?'active':''} onClick={()=>setTab(t)} href="#" role="button">{t}</a>
          ))}
        </nav>
        <div style={{marginTop:'auto'}} className="footer">v1.2 • Dark UI • Proxy-ready</div>
      </aside>
      <main>
        <div className="appbar">
          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <span className="badge">{tab}</span>
          </div>
          <div style={{display:'flex', gap:8}}>
            <button>Theme</button>
            <button>Help</button>
          </div>
        </div>
        {tab==='Dashboard' && <Dashboard/>}
        {tab==='Leak Radar' && <LeakRadar/>}
        {tab==='Simulator' && <Simulator/>}
        {tab==='Reports' && <Reports/>}
      </main>
    </div>
  );
}
