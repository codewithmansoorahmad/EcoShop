import { products, type Product } from "../../typescript/ProductsCode"
import UsedProducts from "../UsedProductsMap"

export default function HomeTopRatedProducts(){
 
    const topRatedProducts=[...products].sort((a,b)=>b.rating-a.rating).slice(0,8)
console.log(topRatedProducts)
console.log(products)
    return <div className="mx-4">
        <h1 className="text-green-900 font-semibold">Top Rated Products.</h1>
        <UsedProducts products={topRatedProducts} />

   
    </div>
}