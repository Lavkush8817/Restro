
'use client';
import {useSearchParams} from 'next/navigation';
import axios from 'axios';
import {useState} from 'react';

export default function Checkout(){
 const search=useSearchParams();
 const cart=JSON.parse(search.get('cart')||"[]");
 const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const [loading,setLoading]=useState(false);

 const pay=async()=>{
  setLoading(true);
  const res=await axios.post('/api/order',{cart});
  alert('Order ID: '+res.data.order.id);
  window.location.href='/order/'+res.data.order.id;
 };

 return (
  <div>
   <h2>Checkout</h2>
   {cart.map(i=>(
    <div className='card' key={i.id}>{i.qty} × {i.name} — ₹{i.price*i.qty}</div>
   ))}
   <h3>Total: ₹{total}</h3>
   <button className='btn' onClick={pay}>{loading?'Processing...':'Pay & Place Order'}</button>
  </div>
 );
}
