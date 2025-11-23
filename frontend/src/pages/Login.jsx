import React, { useState } from 'react';
import API from '../api';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');
  const login = async () => {
    try {
      const res = await API.post('/auth/login',{ email, password });
      localStorage.setItem('token', res.data.token);
      setMsg('Logged in');
    } catch (e) { setMsg(e.response?.data?.msg || 'Login failed'); }
  };
  return (
    <div className='card'>
      <h2>Login</h2>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <p>{msg}</p>
    </div>
  );
}
