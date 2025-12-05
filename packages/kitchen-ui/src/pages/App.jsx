
import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import axios from 'axios'

const socket = io(import.meta.env.VITE_SOCKET_URL)

export default function App(){
  const [restaurantId,setRestaurantId] = useState('rest1')
  const [orders,setOrders] = useState([])

  const joinRoom = ()=>{
    socket.emit('join_restaurant', restaurantId)
    loadOrders()
  }

  const loadOrders = async ()=>{
    const res = await axios.get(import.meta.env.VITE_API_URL + '/api/orders?restaurantId=' + restaurantId)
    setOrders(res.data.orders)
  }

  useEffect(()=>{
    socket.on('order_created', o => setOrders(prev => [o, ...prev]))
    socket.on('order_updated', o => setOrders(prev => prev.map(x => x.id===o.id? o : x)))
    return ()=>{ socket.off('order_created'); socket.off('order_updated') }
  },[])

  const update = async(id,status)=>{
    await axios.patch(import.meta.env.VITE_API_URL + '/api/orders/'+id+'/status', {status})
    loadOrders()
  }

  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h2>Kitchen Dashboard</h2>
      <input value={restaurantId} onChange={e=>setRestaurantId(e.target.value)} />
      <button onClick={joinRoom}>Connect</button>
      <div style={{marginTop:20}}>
        {orders.map(o=>(
          <div key={o.id} style={{padding:12, marginBottom:10, background:'#fff', borderRadius:8, boxShadow:'0 2px 6px rgba(0,0,0,0.1)'}}>
            <b>Order #{o.id}</b> • Table {o.tableCode}<br/>
            Status: {o.status}<br/>
            {o.items.map(i=> <div key={i.id}>{i.qty}× {i.name}</div>)}
            <button onClick={()=>update(o.id,'PREPARING')}>Preparing</button>
            <button onClick={()=>update(o.id,'READY')}>Ready</button>
          </div>
        ))}
      </div>
    </div>
  )
}
