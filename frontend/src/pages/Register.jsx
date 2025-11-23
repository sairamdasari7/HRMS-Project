import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const register = async () => {
    if (!orgName || !email || !password) {
      setMsg('All fields are required');
      return;
    }

    try {
      const res = await API.post('/auth/register', { orgName, email, password });
      setMsg(res.data.msg || 'Registered successfully');
      // Optionally navigate to login page
      setTimeout(() => navigate('/login'), 1500);
    } catch (e) {
      setMsg(e.response?.data?.msg || 'Registration failed');
      console.error(e.response?.data);
    }
  };

  return (
    <div className='card'>
      <h2>Register</h2>
      <input
        placeholder='Organisation Name'
        value={orgName}
        onChange={e => setOrgName(e.target.value)}
      />
      <input
        placeholder='Email'
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type='password'
        placeholder='Password'
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={register}>Register</button>
      <p>{msg}</p>
    </div>
  );
}
