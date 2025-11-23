import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Register from './pages/Register';

export default function App(){
  return (
    <div>
      <nav className='navbar'>
        <Link to='/'>Dashboard</Link>
        <Link to='/logs'>Logs</Link>
        <Link to='/login'>Login</Link>
        <Link to='/register'>Register</Link>
      </nav>
      <main className='container'>
        <Routes>
          <Route path='/' element={<Dashboard/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/logs' element={<Logs/>} />
        </Routes>
      </main>
    </div>
  )
}
