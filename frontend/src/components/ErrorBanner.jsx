import React from 'react';
export default function ErrorBanner({ error }){
  if(!error) return null;
  const msg = error?.response?.data?.error || error.message || 'Unknown error';
  return (
    <div className="card" style={{ borderColor:'#ff6b6b' }}>
      <b>Request failed:</b> {msg}
    </div>
  );
}
