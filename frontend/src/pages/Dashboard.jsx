import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Dashboard(){
  const [employees,setEmployees]=useState([]);
  const [teams,setTeams]=useState([]);
  const [name,setName]=useState('');
  const [role,setRole]=useState('');
  const [teamName,setTeamName]=useState('');
  useEffect(()=>{ fetchAll(); },[]);
  const fetchAll = async ()=>{
    try {
      const [eRes,tRes] = await Promise.all([API.get('/employees'), API.get('/teams')]);
      setEmployees(eRes.data);
      setTeams(tRes.data);
    } catch (e) { console.error(e); }
  };
  const addEmployee = async () => {
    await API.post('/employees',{ name, role });
    setName(''); setRole(''); fetchAll();
  };
  const addTeam = async () => {
    await API.post('/teams',{ name: teamName });
    setTeamName(''); fetchAll();
  };
  const assign = async (empId, teamId) => {
    await API.post('/teams/assign',{ empId, teamId });
    fetchAll();
  };
  return (
    <div>
      <div className='card'>
        <h3>Create Employee</h3>
        <input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder='Role' value={role} onChange={e=>setRole(e.target.value)} />
        <button onClick={addEmployee}>Add Employee</button>
      </div>

      <div className='card'>
        <h3>Create Team</h3>
        <input placeholder='Team name' value={teamName} onChange={e=>setTeamName(e.target.value)} />
        <button onClick={addTeam}>Add Team</button>
      </div>

      <div className='card'>
        <h3>Employees</h3>
        {employees.map(emp=>(
          <div key={emp.id} style={{borderBottom:'1px solid #eee', padding:'8px 0'}}>
            <strong>{emp.name}</strong> — {emp.role} — Salary: {emp.salary || '-'}
            <div style={{marginTop:6}}>
              <select id={'sel-'+emp.id}>
                <option value=''>Assign to...</option>
                {teams.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <button onClick={()=>{ const sel=document.getElementById('sel-'+emp.id); assign(emp.id, sel.value); }}>Assign</button>
            </div>
            <div>
              Teams: {emp.Teams?.map(t=>t.name).join(', ') || '—'}
            </div>
          </div>
        ))}
      </div>

      <div className='card'>
        <h3>Teams</h3>
        {teams.map(t=>(
          <div key={t.id} style={{borderBottom:'1px solid #eee', padding:'8px 0'}}>
            <strong>{t.name}</strong>
            <div>Members: {t.Employees?.map(e=>e.name).join(', ') || '—'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
