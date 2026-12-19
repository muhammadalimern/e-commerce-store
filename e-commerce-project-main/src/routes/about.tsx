import { createFileRoute } from '@tanstack/react-router';
import { About } from '../pages/Support';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/about')({head:()=>pageHead('Our story','Meet NEXORA: a fictional store with a thoughtful approach to everyday design, quality and shopping.'),component:About});
