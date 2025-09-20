import React, { useState } from 'react';
import api from '../services/api';
import { useQuery } from '../hooks/useQuery';
import KpiTile from '../components/KpiTile';
import DateFilters from '../components/DateFilters';
import ChartCard from '../components/ChartCard';
import ErrorBanner from '../components/ErrorBanner';

function fmt(d){ return d.toISOString().slice(0,10); }
const today = new Date();
const thirtyAgo = new Date(); thirtyAgo.setDate(today.getDate()-30);

export default function Dashboard(){
  const [start,setStart] = useState(fmt(thirtyAgo));
  const [end,setEnd] = useState(fmt(today));
  const [refreshKey, setRefreshKey] = useState(0);

  const summaryQ = useQuery(()=> api.get(`/metrics/summary?start=${start}&end=${end}`), [start,end,refreshKey]);
  const tsQ = useQuery(()=> api.get(`/metrics/timeseries?metric=revenue&start=${start}&end=${end}`), [start,end,refreshKey]);
  const topQ = useQuery(()=> api.get(`/metrics/top-products?start=${start}&end=${end}&limit=5`), [start,end,refreshKey]);

  const series = (tsQ.data||[]).map(x=>x.value);
  const cats = (tsQ.data||[]).map(x=>x.date);

  return (
    <div className="grid" style={{padding:16}}>
      <ErrorBanner error={summaryQ.error || tsQ.error || topQ.error} />
      <DateFilters start={start} end={end} setStart={setStart} setEnd={setEnd} onRefresh={()=>setRefreshKey(x=>x+1)} />
      <div className="grid" style={{gridTemplateColumns:'repeat(4, 1fr)'}}>
        <KpiTile label="Revenue" value={summaryQ.data?.revenue} hint="Total"/>
        <KpiTile label="Orders" value={summaryQ.data?.orders}/>
        <KpiTile label="Units" value={summaryQ.data?.units}/>
        <KpiTile label="AOV" value={Math.round(summaryQ.data?.aov||0)} hint="₹/order"/>
      </div>
      <ChartCard title="Revenue (Daily)" series={series} categories={cats} />
      <div className="card">
        <h3 style={{marginTop:0}}>Top Products</h3>
        <table className="table">
          <thead><tr><th align="left">Product</th><th align="right">Qty</th><th align="right">Revenue</th></tr></thead>
          <tbody>
            {(topQ.data||[]).map((r,i)=> (
              <tr key={i}><td>{r._id}</td><td align="right">{r.qty}</td><td align="right">{Math.round(r.revenue)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
