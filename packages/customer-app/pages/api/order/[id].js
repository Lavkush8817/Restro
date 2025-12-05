
let ORDERS=[];
export default function handler(req,res){
 const {id}=req.query;
 const o=ORDERS.find(x=>x.id===id) || {id, status:'PROCESSING'};
 res.json({order:o});
}
