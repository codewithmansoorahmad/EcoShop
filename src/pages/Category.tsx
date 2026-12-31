import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getCategoryProdcuts } from "../typescript/ProblemsSolving"
import { products } from "../typescript/ProductsCode"
import type {Product}  from "../typescript/ProductsCode"
import UsedProducts from "../components/UsedProductsMap"


export default function CategoryPage() {
    const {category}=useParams()
    const [categoryProducts,setCategoryProducts]=useState<Product[]>([])
    useEffect(()=>{
        getCategoryProdcuts(products,category,setCategoryProducts)
    },[category])
    const navigate=useNavigate()

 return <div className=" pr-1 mx-5 my-3 ">


 <h1> <span className="cursor-pointer text-xl hover:font-semibold" onClick={()=>navigate("/")}>Home  </span>/ <span className="text-green-700">{category}</span> </h1>

<h2 className="text-2xl text-black "> <span>{category}</span> products available</h2>
<p>Explore our collection of quality products at affordable prices. Find the right product for your needs.</p>

<div className="my-2 flex justify-between ">
    <p className="text-xl">{category==="all"?"All Products":"All " +category}</p>
    <p className="bg-gray-800 text-white p-2 rounded-md">{categoryProducts.length } Products</p>



</div>

<UsedProducts products={categoryProducts} />

</div>
}