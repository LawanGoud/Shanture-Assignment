import React, { useState } from 'react';
import api from '../services/api';
import { useQuery } from '../hooks/useQuery';
import DateFilters from '../components/DateFilters';
import ContributionList from '../components/ContributionList';
import ErrorBanner from '../components/ErrorBanner';

function fmt(d){ return d.toISOString().slice(0,10); }
const today = new Date();
const sixtyAgo = new Date(); sixtyAgo.setDate(today.getDate()-60);

export default function LeakRadar(){
  const [start,setStart] = useState(fmt(sixtyAgo));
  const [end,setEnd] = useState(fmt(today));
  const [selectedDate,setSelectedDate] = useState();
  const [refreshKey, setRefreshKey] = useState(0);

  const scanQ = useQuery(()=> api.get(`/leak-radar/scan?start=${start}&end=${end}&metric=revenue`), [start,end,refreshKey]);
  const contribQ = useQuery(()=> selectedDate ? api.get(`/leak-radar/contributions?date=${selectedDate}`) : Promise.resolve({data:[]}), [selectedDate]);

  return (
    <div className="grid" style={{padding:16}}>
      <ErrorBanner error={scanQ.error || contribQ.error} />
      <DateFilters start={start} end={end} setStart={setStart} setEnd={setEnd} onRefresh={()=>setRefreshKey(x=>x+1)} />
      <div className="card">
        <h3 style={{marginTop:0}}>Anomalies</h3>
        <table className="table">
          <thead><tr><th align="left">Date</th><th>Metric</th><th>Direction</th><th>Score (|z|)</th><th></th></tr></thead>
          <tbody>
            {(scanQ.data?.anomalies||[]).map((a,i)=> (
              <tr key={i}>
                <td>{a.date}</td><td>{a.metric}</td><td>{a.direction}</td><td>{a.score.toFixed(2)}</td>
                <td><button onClick={()=>setSelectedDate(a.date)}>Investigate</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedDate && <ContributionList items={contribQ.data?.suspects||[]} />}
    </div>
  );
}
