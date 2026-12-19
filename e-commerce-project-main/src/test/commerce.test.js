import {describe,it,expect} from 'vitest';
import {addItem,updateQuantity,totals,sanitizeCart,coupons} from '../utils/commerce';
describe('Demo cart rules',()=>{
 it('merges matching variants',()=>{const cart=addItem(addItem([],'1',1,'Ivory',''),'1',2,'Ivory','');expect(cart).toHaveLength(1);expect(cart[0].quantity).toBe(3);});
 it('keeps different variants separate',()=>{const cart=addItem(addItem([],'1',1,'Ivory',''),'1',2,'Graphite','');expect(cart).toHaveLength(2);});
 it('never exceeds demo product stock across variants',()=>{const cart=addItem(addItem([],'1',11,'Ivory',''),'1',5,'Graphite','');expect(cart.reduce((s,i)=>s+i.quantity,0)).toBe(12);expect(addItem(cart,'1',1,'Ivory','')).toEqual(cart);});
 it('quantity cannot drop below one',()=>{const cart=addItem([],'1',2,'Ivory','');expect(updateQuantity(cart,cart[0].key,0)[0].quantity).toBe(1);});
 it('quantity updates cannot exceed available stock',()=>{const cart=addItem(addItem([],'1',3,'Ivory',''),'1',5,'Graphite','');expect(updateQuantity(cart,cart[0].key,99)[0].quantity).toBe(7);});
 it('out of stock product cannot be added',()=>{expect(addItem([],'16',1,'Linen','')).toEqual([]);});
 it('sanitizes invalid persisted items',()=>{expect(sanitizeCart([{id:'bad'},{id:'1',color:'Bad',size:'',quantity:2}])).toEqual([]);});
});
describe('Demo pricing rules',()=>{
 const cart=addItem([],'2',1,'Natural','');
 it('WELCOME10 applies a 10% merchandise discount',()=>{expect(coupons.WELCOME10).toBe(.1);expect(totals(cart,'WELCOME10').discount).toBe(4.9);expect(totals(cart,'WELCOME10').total).toBe(50.09);});
 it('NEXORA15 applies a 15% merchandise discount',()=>{expect(coupons.NEXORA15).toBe(.15);expect(totals(cart,'NEXORA15').discount).toBe(7.35);});
 it('standard delivery costs $5.99 below $100',()=>{expect(totals(cart).shipping).toBe(5.99);});
 it('standard delivery is free at a pre-discount subtotal of $100 or more',()=>{expect(totals(addItem([],'1',1,'Ivory',''),'NEXORA15').shipping).toBe(0);});
 it('express delivery costs $14.99',()=>{expect(totals(cart,'WELCOME10','express').shipping).toBe(14.99);expect(totals(cart,'WELCOME10','express').total).toBe(59.09);});
 it('invalid coupons do not change totals',()=>{expect(totals(cart,'INVALID').discount).toBe(0);});
 it('empty cart has no shipping fee',()=>{expect(totals([]).total).toBe(0);});
});
