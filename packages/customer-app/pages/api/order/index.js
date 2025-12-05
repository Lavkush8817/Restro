
let ORDERS=[];
export default function handler(req,res){
 const {cart}=req.body;
 const order={id:Date.now().toString(),items:cart,status:'RECEIVED'};
 ORDERS.push(order);
 res.json({order});
}
