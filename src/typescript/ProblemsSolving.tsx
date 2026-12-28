export default function toChangeNameToValue(value:string){
    const lowerCaseVal=value.toLowerCase()
    const splitVal=lowerCaseVal.split(" ")
    const finalValue=splitVal.join("")
   return finalValue

}