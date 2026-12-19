import { createFileRoute } from '@tanstack/react-router';
import { Cart } from '../pages/Cart';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/cart')({head:()=>pageHead('Your shopping bag','Review your NEXORA finds, adjust quantities and apply a demo promotion code.'),component:Cart});
