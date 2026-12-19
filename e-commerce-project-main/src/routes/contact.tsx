import { createFileRoute } from '@tanstack/react-router';
import { Contact } from '../pages/Support';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Let’s talk','Explore NEXORA’s fictional contact details and try a demonstration support form. No email is sent.'),component:Contact});
