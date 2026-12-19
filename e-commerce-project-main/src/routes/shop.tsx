import { createFileRoute } from '@tanstack/react-router';
import { Catalog } from '../pages/Catalog';
import { pageHead } from '../utils/seo';
export const Route=createFileRoute('/shop')({validateSearch:(search:Record<string,unknown>)=>({sort:typeof search['sort']==='string'?search['sort']:'featured',sale:search['sale']===true||search['sale']==='true'}),head:()=>pageHead('Shop the collection','Explore thoughtfully selected fashion, electronics, accessories, home and beauty products in the NEXORA demo store.'),component:Shop});
function Shop(){const {sort,sale}=Route.useSearch();return <Catalog key={`${sort}-${sale}`} slug={undefined} initialSort={sort} initialSale={sale}/>;}
