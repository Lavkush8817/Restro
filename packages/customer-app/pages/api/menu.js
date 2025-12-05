
export default function handler(req,res){
 res.json({
  menu:[
   {id:1,name:'Cheese Burger',price:120},
   {id:2,name:'Veg Pizza',price:220}
  ]
 });
}
