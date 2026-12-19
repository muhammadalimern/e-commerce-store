import { createFileRoute } from '@tanstack/react-router';
import { FAQ } from '../pages/Support';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/faq')({head:()=>pageHead('A little clarity','Find answers about NEXORA demo orders, payments, shipping, returns, promotions and wishlists.'),component:FAQ});
