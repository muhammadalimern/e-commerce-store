import { createFileRoute } from '@tanstack/react-router';
import { Catalog } from '../pages/Catalog';
import { categories } from '../data/catalog';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/category/$slug')({head:({params})=>{const c=categories.find(c=>c.slug===params.slug);return pageHead(c?.name||'Collection not found',c?`Discover NEXORA ${c.name}. ${c.subtitle} Thoughtfully curated demo products.`:'Find your next favorite in the NEXORA collections.');},component:Category});
function Category(){const {slug}=Route.useParams();return <Catalog key={slug} slug={slug}/>;}
