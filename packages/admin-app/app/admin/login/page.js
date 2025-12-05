
'use client';
import {useState} from 'react';
import axios from 'axios';

export default function Login(){
 const [email,setEmail]=useState('');
 const [pass,setPass]=useState('');
 const [err,setErr]=useState('');

 const login=async()=>{
  try{
   const r=await axios.post('/api/admin/login',{email,pass});
   localStorage.setItem('admin_token',r.data.token);
   window.location.href='/admin/dashboard';
  }catch(e){
   setErr(e.response?.data?.error||'Error');
  }
 };

 return (
  <div>
   <h2>Admin Login</h2>
   {err && <div style={{color:'red'}}>{err}</div>}
   <input className='input' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
   <input className='input' placeholder='Password' type='password' value={pass} onChange={e=>setPass(e.target.value)} />
   <button className='btn' onClick={login}>Login</button>
  </div>
 );
}
