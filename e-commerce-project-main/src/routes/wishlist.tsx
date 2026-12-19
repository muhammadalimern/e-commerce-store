import { createFileRoute } from '@tanstack/react-router';
import { Wishlist } from '../pages/Catalog';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/wishlist')({head:()=>pageHead('Your wishlist','A thoughtful place for all your favorite NEXORA finds. Save products and add them to your shopping bag.'),component:Wishlist});
