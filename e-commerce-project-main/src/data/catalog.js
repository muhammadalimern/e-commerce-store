import p1 from '../assets/product-1.webp';
import p2 from '../assets/product-2.webp';
import p3 from '../assets/product-3.webp';
import p4 from '../assets/product-4.webp';
import p5 from '../assets/product-5.webp';
import p6 from '../assets/product-6.webp';
import p7 from '../assets/product-7.webp';
import p8 from '../assets/product-8.webp';
import p9 from '../assets/product-9.webp';
import p10 from '../assets/product-10.webp';
import p11 from '../assets/product-11.webp';
import p12 from '../assets/product-12.webp';
import p13 from '../assets/product-13.webp';
import p14 from '../assets/product-14.webp';
import p15 from '../assets/product-15.webp';
import p16 from '../assets/product-16.webp';
export const categories = [
 {slug:'fashion',name:'Fashion',subtitle:'Wear your own story.',image:p6},
 {slug:'electronics',name:'Electronics',subtitle:'Made for your everyday.',image:p1},
 {slug:'accessories',name:'Accessories',subtitle:'The finishing touches.',image:p4},
 {slug:'home-living',name:'Home & Living',subtitle:'Make space for better.',image:p7},
 {slug:'beauty-lifestyle',name:'Beauty & Lifestyle',subtitle:'A little care goes a long way.',image:p8},
];
const rows=[
 ['1','Aura Wireless Headphones','electronics',129,169,4.9,128,p1,12,'BESTSELLER',['Ivory','Graphite'],[],'Lose yourself in the details. Immersive sound, soft cushioned ear cups, and up to 40 hours of listening — beautifully balanced for wherever the day takes you.'],
 ['2','Everyday Canvas Tote','accessories',49,65,4.8,96,p2,18,'BESTSELLER',['Natural'],[],'Your daily companion, thoughtfully made. Heavyweight cotton canvas meets genuine leather handles, with generous space for all the essentials.'],
 ['3','Essential Court Sneakers','fashion',89,119,4.8,214,p3,15,'SALE',['White'],['36','37','38','39','40','41','42','43'],'A clean silhouette. An easy stride. Our everyday court sneaker pairs a soft leather upper with a comfortable, lightweight sole.'],
 ['4','Classic Steel Watch','accessories',159,199,4.9,83,p4,8,'BESTSELLER',['Silver'],[],'Precision in its simplest form. A refined black dial, brushed stainless steel case, and timeless bracelet made to go everywhere.'],
 ['5','Studio Round Sunglasses','accessories',39,49,4.7,72,p5,20,'SALE',['Black'],[],'A timeless frame with a modern perspective. Lightweight acetate and UV400 lenses bring effortless comfort to sun-filled days.'],
 ['6','Everyday Utility Jacket','fashion',99,0,4.8,51,p6,10,'NEW',['Sage'],['S','M','L','XL'],'A relaxed layer for changing seasons, with a clean silhouette and considered details. Made from a durable cotton blend.'],
 ['7','Sculpture Ceramic Vase','home-living',45,59,4.9,64,p7,14,'SALE',['Ivory'],[],'An artful addition to any corner. Hand-finished stoneware with a sculptural silhouette, beautiful with blooms or simply on its own.'],
 ['8','Botanical Glow Serum','beauty-lifestyle',32,0,4.8,112,p8,25,'NEW',['30 ml'],[],'A daily moment of care. A lightweight botanical-inspired formula, presented in a beautifully simple glass bottle. Demo skincare product.'],
 ['9','Pulse Portable Speaker','electronics',79,99,4.7,89,p9,16,'SALE',['Black'],[],'Big sound, small footprint. A portable wireless speaker with a textured finish and 12-hour demo battery specification.'],
 ['10','City Leather Crossbody','accessories',119,149,4.9,43,p10,7,'NEW',['Black'],[],'The everyday bag, elevated. Supple leather, a secure clasp and an adjustable strap for a perfect hands-free fit.'],
 ['11','Soft Cotton Sweatshirt','fashion',59,0,4.8,67,p11,12,'NEW',['Cream'],['S','M','L','XL'],'Slow mornings, busy afternoons. Soft brushed cotton and a relaxed fit make this a forever favorite.'],
 ['12','Morning Stoneware Mug','home-living',24,0,4.9,91,p12,30,'',['Natural'],[],'Make your everyday ritual a little more special. A tactile stoneware mug with a comfortable handle and softly glazed finish.'],
 ['13','Arc Table Lamp','home-living',89,109,4.7,38,p13,9,'SALE',['White'],[],'Warm light with a clean, sculptural presence. An adjustable task lamp that feels right at home on your desk or bedside.'],
 ['14','Frame Compact Camera','electronics',299,349,4.8,56,p14,5,'NEW',['Silver'],[],'Find beauty in the everyday. A beautifully compact digital camera with intuitive controls and a considered metal finish.'],
 ['15','Fine Gold Bracelet','accessories',69,0,4.9,42,p15,11,'NEW',['Gold'],[],'Less, but better. A fine gold-tone bracelet with a delicate clasp — understated enough for every day.'],
 ['16','Sunday Scented Candle','beauty-lifestyle',28,35,4.8,77,p16,0,'SALE',['Linen'],[],'A softer kind of Sunday. Clean linen notes in a minimal glass vessel, designed for a little everyday calm.'],
];
export const products=rows.map(([id,name,category,price,originalPrice,rating,reviews,image,stock,badge,colors,sizes,description],index)=>({id,name,category,price,originalPrice,rating,reviews,image,stock,badge,colors,sizes,description,keywords:`${name} ${category} premium everyday gift lifestyle`,newness:index}));
export const getProduct=id=>products.find(p=>p.id===id);
export const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
