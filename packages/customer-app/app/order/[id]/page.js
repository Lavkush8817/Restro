
'use client';
import {useEffect,useState} from 'react';
import axios from 'axios';

export default function OrderPage({params}){
 const [order,setOrder]=useState(null);
 useEffect(()=>{axios.get('/api/order/'+params.id).then(r=>setOrder(r.data.order));},[]);
 if(!order) return <div>Loading...</div>;
 return (
  <div>
   <h2>Order #{order.id}</h2>
   <p>Status: {order.status}</p>
  </div>
 );
}
