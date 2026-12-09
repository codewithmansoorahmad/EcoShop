import { Heart, Leaf,  Search,  ShoppingBag,  User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchPage from "../SearchPage";

export default function HeaderNav(){
    const [isSearch,setIsSearch]=useState<boolean>(false)



    const navigate=useNavigate()
    return <div className="flex justify-between items-center px-5 py-4">
<div>
   <h1 className="flex items-center text-2xl font-semibold gap-1"> <span><Leaf className=" text-green-700 text-xs"/></span> EcoShop</h1>
</div>
<div className=" flex gap-3 ">
    <span
    onClick={()=>{ 
        setIsSearch(true)
    }}

    className=" p-2   rounded-md cursor-pointer bg-gray-100">< Search strokeWidth={1.5} className="size-5  sm:size-6"/></span>
    <span onClick={()=>{navigate("/Login")}} className=" p-2   rounded-md cursor-pointer bg-gray-100">< User strokeWidth={1.5} className="size-5  sm:size-6"/></span>
    <span onClick={()=>{navigate("/Favorites")}} className=" p-2  rounded-md cursor-pointer bg-gray-100">< Heart strokeWidth={1.5} className="size-5  sm:size-6"/></span>
    <span onClick={()=>{navigate("/Cart")}} className=" p-2 cursor-pointer rounded-md  bg-gray-100">< ShoppingBag strokeWidth={1.5} className="size-5 sm:size-6"/></span>
</div>
{isSearch&&<SearchPage setIsSearch={setIsSearch} />}
    </div>
}
