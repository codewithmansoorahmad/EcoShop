import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getCategoryProdcuts } from "../typescript/ProblemsSolving"
import { products } from "../typescript/ProductsCode"
import type {Product}  from "../typescript/ProductsCode"
import UsedProducts from "../components/UsedProductsMap"


export default function CategoryPage() {
    const {category}=useParams()
    const [categoryProducts,setCategoryProducts]=useState<Product[]>([])
    useEffect(()=>{
        getCategoryProdcuts(products,category,setCategoryProducts)
console.log(categoryProducts)
    },[category])

 return <div className="px-5 py-3 ">


 <h1>Home / <span className="text-green-700">{category}</span> </h1>

<h2 className="text-2xl text-black "> <span>{category}</span> products available</h2>
<p>Compare Ecoshop <span className="text-xl text-green-700">{category}</span>  products with others you will find it better.The prices the quality we have is the best.</p>

<p>showing {categoryProducts.length} products. </p>

<UsedProducts products={categoryProducts} />

</div>
}