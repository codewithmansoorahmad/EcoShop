import { X } from "lucide-react";
import HeaderSearch from "./headerPage/HeaderSearch";
import type  { Dispatch,SetStateAction } from "react";
import FavoritesPage from "../pages/Favorites";

export default function SearchPage({setIsSearch}:{setIsSearch:Dispatch<SetStateAction<boolean>>}){
    
    return <>
     <div className="fixed inset-0 z-40 backdrop-blur-sm " onClick={()=>setIsSearch(false)}></div>
         <div className="fixed inset-0  z-50 bg-gray-200 mx-12 my-16 rounded-xl overflow-y-auto px-3 py-2 ">

     <div className="flex justify-between my-2">
        <h1 className="text-2xl text-green-700">EcoShop</h1>
        <button onClick={()=>setIsSearch(false)} className="rounded-full p-1 cursor-pointer hover:bg-gray-300"><X/></button>
    </div>
    <HeaderSearch/>
    <div className="my-2 flex flex-col gap-2">
        <h1>Popular Categories</h1>
        <div className="flex gap-3">

        <button className="py-2 px-4 cursor-pointer bg-white rounded-full">chargers</button>
        <button className="py-2 px-4 cursor-pointer bg-white rounded-full">power banks </button>
        <button className="py-2 px-4 cursor-pointer bg-white rounded-full">chargers</button>
        <button className="py-2 px-4 cursor-pointer bg-white rounded-full">airpods</button>
    </div>
        </div>
<FavoritesPage/>






        </div>

    
    
</>

}