import { createFileRoute } from '@tanstack/react-router';
import { Product } from '../pages/Product';
import { getProduct } from '../data/catalog';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/product/$id')({head:({params})=>{const p=getProduct(params.id);return pageHead(p?.name||'Product not found',p?.description||'Discover more thoughtful finds from NEXORA.');},component:ProductPage});
function ProductPage(){const {id}=Route.useParams();return <Product key={id} id={id}/>;}
