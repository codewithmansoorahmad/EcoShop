
import { Truck,ShieldCheck,Headset,BadgeCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"
export default function WhyShopWithUs(){
    const arrayUS:{icon:LucideIcon,title:string,para:string}[]=[
        {icon:Truck,title:"Free Shipping",para:"On orders over Rs. 5,000." },        
        {icon:ShieldCheck,title:"Secure Shopping",para:"A safe and reliable shopping experience." },        
        {icon:Headset,title:"Customer Support", para:"We're here to help you."},        
        {icon:BadgeCheck,title:"Quality Products",para:'Electronics and accessories for everyday use.' },        
    ]
    return <div className="mx-4 my-3 border-2 border-gray-300 p-2 rounded-lg">
        <h1 className="text-green-800 font-semibold text-2xl">Why Shop With Us?</h1>
        <p>A better shopping experience, every time.</p>

<div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-10 mt-5 ">
    {
        arrayUS.map((item,index)=>{
            const Icon=item.icon
            return <div key={index} className="flex flex-col gap-1 p-2 items-start">
                <Icon size={30} color="green" />
                <h1>{item.title}</h1>
                <p>{item.para}</p>



            </div>
        })
    }
</div>




    </div>
}