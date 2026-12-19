import { getProduct } from '../data/catalog';
export const coupons={WELCOME10:0.1,NEXORA15:0.15};
export const shippingFees={standard:5.99,express:14.99};
export function totals(cart,coupon='',delivery='standard') {
 const subtotal=Math.round(cart.reduce((sum,item)=>sum+(getProduct(item.id)?.price||0)*item.quantity,0)*100)/100;
 const discount=Math.round(subtotal*(coupons[coupon]||0)*100)/100;
 const shipping=subtotal===0?0:delivery==='express'?shippingFees.express:subtotal>=100?0:shippingFees.standard;
 return {subtotal,discount,shipping,total:Math.round((subtotal-discount+shipping)*100)/100};
}
export const itemKey=(id,color,size)=>`${id}|${color||''}|${size||''}`;
export function addItem(cart,id,quantity=1,color='',size='') {
 const product=getProduct(id);if(!product || product.stock===0)return cart;
 const key=itemKey(id,color,size),existing=cart.find(item=>item.key===key);
 const allocated=cart.filter(item=>item.id===id).reduce((sum,item)=>sum+item.quantity,0);
 const amount=Math.min(Math.max(1,Math.floor(quantity)||1),product.stock-allocated);
 if(amount<=0)return cart;
 return existing?cart.map(item=>item.key===key?{...item,quantity:item.quantity+amount}:item):[...cart,{key,id,color,size,quantity:amount}];
}
export function updateQuantity(cart,key,quantity){
 const item=cart.find(i=>i.key===key),product=item&&getProduct(item.id);if(!product)return cart;
 const other=cart.filter(i=>i.id===item.id&&i.key!==key).reduce((s,i)=>s+i.quantity,0);
 return cart.map(i=>i.key===key?{...i,quantity:Math.max(1,Math.min(Math.floor(quantity)||1,product.stock-other))}:i);
}
export function sanitizeCart(value){
 if(!Array.isArray(value))return [];
 return value.reduce((cart,item)=>{
  const p=getProduct(item?.id);if(!p||!p.colors.includes(item.color)||!(p.sizes.length?p.sizes.includes(item.size):item.size===''))return cart;
  return addItem(cart,item.id,item.quantity,item.color,item.size);
 },[]);
}
