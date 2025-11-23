import React, { useEffect, useState } from 'react';

export default function Logs(){
  const [text,setText]=useState('');
  useEffect(()=>{ fetch('/logs.txt').then(r=>r.text()).then(setText).catch(()=>setText('Logs not available in frontend dev server.')); },[]);
  return (
    <div className='card'>
      <h2>Logs</h2>
      <pre style={{whiteSpace:'pre-wrap'}}>{text}</pre>
    </div>
  );
}
