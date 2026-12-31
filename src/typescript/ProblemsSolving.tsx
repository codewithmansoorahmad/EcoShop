import type {Product} from "./ProductsCode"
import type { SetStateAction ,Dispatch} from "react"

export  function toChangeNameToValue(value:string){
    const lowerCaseVal=value.toLowerCase()
    const splitVal=lowerCaseVal.split(" ")
    const finalValue=splitVal.join("")
   return finalValue

}

export function getCategoryProdcuts(products:Product[],cat:string|undefined,setCategoryProducts:Dispatch<SetStateAction<Product[]>>){

    const categoryProducts=products.filter((item:Product)=>toChangeNameToValue(item.category)===cat)
    setCategoryProducts( categoryProducts)

}