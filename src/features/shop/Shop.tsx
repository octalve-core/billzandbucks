import { getProducts } from '@/lib/products';
import Hero from './component/hero';
import Catalogue from './component/catalogue';
export default async function Shop() { return <><Hero/><Catalogue products={await getProducts()}/></>; }
