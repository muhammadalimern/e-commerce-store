import { createFileRoute } from '@tanstack/react-router';
import { Checkout } from '../pages/Checkout';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/checkout')({head:()=>pageHead('Demo checkout','Complete your NEXORA demonstration order. No real payment credentials, charges or fulfillment.'),component:Checkout});
