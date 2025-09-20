import React from 'react';
export default function KpiTile({ label, value, hint }){
  return (
    <div className="card">
      <p className="kpiTitle">{label} {hint && <span className="badge">{hint}</span>}</p>
      <h2 className="kpiValue">{Intl.NumberFormat('en-IN',{maximumFractionDigits:0}).format(value||0)}</h2>
    </div>
  );
}
