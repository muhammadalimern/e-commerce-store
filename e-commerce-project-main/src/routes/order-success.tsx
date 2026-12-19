import { createFileRoute } from '@tanstack/react-router';
import { OrderSuccess } from '../pages/Checkout';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/order-success')({head:()=>pageHead('Your demo order','Review your latest NEXORA demo order, delivery selection and order totals. Nothing will be shipped.'),component:OrderSuccess});
