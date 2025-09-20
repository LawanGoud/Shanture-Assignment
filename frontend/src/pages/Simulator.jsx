import React, { useState } from 'react';
import api from '../services/api';

export default function Simulator(){
  const [region,setRegion] = useState('South');
  const [priceDeltaPct,setPriceDeltaPct] = useState(-3);
  const [discountDeltaPct,setDiscountDeltaPct] = useState(-5);
  const [lift,setLift] = useState(8);
  const [res,setRes] = useState();

  async function run(){
    const { data } = await api.post('/simulator/run', {
      filters: { region },
      knobs: { priceDeltaPct, discountDeltaPct, campaignLiftPctByRegion: { [region]: lift } }
    });
    setRes(data);
  }

  return (
    <div className="grid" style={{padding:16}}>
      <div className="card" style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12}}>
        <label>Region
          <select value={region} onChange={e=>setRegion(e.target.value)}>
            {['North','South','East','West'].map(r=> <option key={r}>{r}</option>)}
          </select>
        </label>
        <label>Price Δ% <input type="number" value={priceDeltaPct} onChange={e=>setPriceDeltaPct(+e.target.value)}/></label>
        <label>Discount Δ% <input type="number" value={discountDeltaPct} onChange={e=>setDiscountDeltaPct(+e.target.value)}/></label>
        <label>Campaign Lift % <input type="number" value={lift} onChange={e=>setLift(+e.target.value)}/></label>
        <div style={{gridColumn:'1/-1'}}><button className="primary" onClick={run}>Run Simulation</button></div>
      </div>

      {res && (
        <div className="grid" style={{gridTemplateColumns:'repeat(2,1fr)'}}>
          <div className="card"><h3>Base</h3><p>Revenue: ₹{Math.round(res.base.revenue)}</p><p>Margin: ₹{Math.round(res.base.margin)}</p></div>
          <div className="card"><h3>Scenario</h3><p>Revenue: ₹{Math.round(res.scenario.revenue)}</p><p>Margin: ₹{Math.round(res.scenario.margin)}</p></div>
          <div className="card" style={{gridColumn:'1/-1'}}>
            <h3>Delta</h3>
            <p>Revenue: <b style={{color: res.delta.revenue>=0?'#62d26f':'#ff6b6b'}}>{Math.round(res.delta.revenue)}</b></p>
            <p>Margin: <b style={{color: res.delta.margin>=0?'#62d26f':'#ff6b6b'}}>{Math.round(res.delta.margin)}</b></p>
            <p>{res.notes}</p>
          </div>
        </div>
      )}
    </div>
  );
}
