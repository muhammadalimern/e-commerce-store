import { createContext,useContext,useState,useEffect } from 'react';
import { toast } from 'sonner';
import { addItem,updateQuantity,sanitizeCart,coupons } from '../utils/commerce';
import { getProduct } from '../data/catalog';
const StoreContext=createContext(null);
export function StoreProvider({children}){
 const [cart,setCart]=useState([]),[wishlist,setWishlist]=useState([]),[coupon,setCoupon]=useState(''),[order,setOrder]=useState(null),[ready,setReady]=useState(false);
 useEffect(()=>{try{const state=JSON.parse(localStorage.getItem('nexora-demo')||'{}');setCart(sanitizeCart(state.cart));setWishlist(Array.isArray(state.wishlist)?[...new Set(state.wishlist.filter(id=>getProduct(id)))]:[]);setCoupon(coupons[state.coupon]?state.coupon:'');setOrder(state.order||null);}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('nexora-demo',JSON.stringify({cart,wishlist,coupon,order}));}catch{}},[cart,wishlist,coupon,order,ready]);
 const add=(id,quantity=1,color,size)=>{const p=getProduct(id);if(!p)return;const allocated=cart.filter(i=>i.id===id).reduce((s,i)=>s+i.quantity,0);if(allocated>=p.stock){toast.error('Available demo stock is already in your bag.');return;}setCart(c=>addItem(c,id,quantity,color||p.colors[0],size||p.sizes[0]||''));toast.success(`${p.name} added to your bag`);};
 const toggleWishlist=id=>{setWishlist(w=>w.includes(id)?w.filter(i=>i!==id):[...w,id]);};
 const applyCoupon=code=>{const normalized=code.trim().toUpperCase();if(!coupons[normalized]){toast.error('That demo code is not valid. Try WELCOME10 or NEXORA15.');return false;}if(coupon===normalized){toast.info('This code is already applied.');return false;}setCoupon(normalized);toast.success('Your demo discount is applied.');return true;};
 return <StoreContext.Provider value={{cart,wishlist,coupon,order,ready,add,toggleWishlist,applyCoupon,setCoupon,update:(key,q)=>setCart(c=>updateQuantity(c,key,q)),remove:key=>setCart(c=>c.filter(i=>i.key!==key)),clear:()=>{setCart([]);setCoupon('');},placeOrder:value=>{setOrder(value);setCart([]);setCoupon('');},cartCount:cart.reduce((s,i)=>s+i.quantity,0)}}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
