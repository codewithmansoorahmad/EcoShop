import {  useState } from "react"
import type productType from "../../typescript/ProductsType"
import UsedProducts from "../UsedProductsMap"
import Loading from "../Loading"

export default function HomeTopRatedProducts(){
    const [topRatedProducts,setTopRatedProducts]=useState<productType[]>([])
 
    

    return <div className="mx-4">
        <h1 className="text-green-900 font-semibold">Top Rated EcoShop Products</h1>
        {topRatedProducts.length>0?<UsedProducts products={topProducts} />:<Loading/>}
    </div>
}