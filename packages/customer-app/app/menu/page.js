
'use client';
import axios from 'axios';
import {useState,useEffect} from 'react';
import Link from 'next/link';

export default function MenuPage(){
 const [items,setItems]=useState([]);
 const [cart,setCart]=useState([]);

 useEffect(()=>{axios.get('/api/menu').then(r=>setItems(r.data.menu));},[]);

 const add=(i)=>{
  const c=[...cart];
  const f=c.find(x=>x.id===i.id);
  if(f) f.qty+=1;
  else c.push({...i,qty:1});
  setCart(c);
 };

 return (
  <div>
   <h2>Menu</h2>
   {items.map(i=>(
    <div className='card' key={i.id}>
     <b>{i.name}</b><br/>
     ₹{i.price}<br/>
     <button className='btn' onClick={()=>add(i)}>Add</button>
    </div>
   ))}
   {cart.length>0 && (
    <Link href={{pathname:'/checkout',query:{cart:JSON.stringify(cart)}}}>
     <div className='btn' style={{marginTop:20}}>Go to Cart →</div>
    </Link>
   )}
  </div>
 );
}
