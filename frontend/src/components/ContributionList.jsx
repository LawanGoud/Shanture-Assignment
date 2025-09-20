import React from 'react';
export default function ContributionList({ items }){
  return (
    <div className="card">
      <h3 style={{marginTop:0}}>Top Contributors</h3>
      <table className="table">
        <thead><tr><th align="left">Dimension</th><th align="left">Value</th><th align="right">Contribution</th></tr></thead>
        <tbody>
          {(items||[]).map((x,i)=> (
            <tr key={i}><td>{x.dimension}</td><td>{x.value}</td><td align="right">{x.contributionPct.toFixed(1)}%</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
