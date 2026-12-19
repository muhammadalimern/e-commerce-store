import { createFileRoute } from '@tanstack/react-router';
import { Catalog } from '../pages/Catalog';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/search')({validateSearch:(search:Record<string,unknown>)=>({q:typeof search['q']==='string'?search['q']:''}),head:()=>pageHead('Search your next favorite','Search NEXORA’s complete collection of curated everyday essentials by product, category or keyword.'),component:SearchPage});
function SearchPage(){const {q}=Route.useSearch();return <Catalog key={q} slug={undefined} query={q}/>;}
