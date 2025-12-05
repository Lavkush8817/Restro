
'use client';
import {useEffect,useState} from 'react';

export default function Dashboard(){
 const [ok,setOk]=useState(false);

 useEffect(()=>{
  const token=localStorage.getItem('admin_token');
  if(!token){ window.location.href='/admin/login'; return; }

  fetch('/api/admin/verify',{headers:{Authorization:'Bearer '+token}})
   .then(r=>r.json())
   .then(d=>{ if(d.ok) setOk(true); else window.location.href='/admin/login'; });

 },[]);

 if(!ok) return <div>Loading...</div>;

 return (
  <div>
   <h2>Admin Dashboard</h2>
   <p>Welcome, Admin!</p>
  </div>
 );
}
