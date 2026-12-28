export default interface productType{
    id: number;
    name: string;
    image: string;
    price: number;
    discountPercentage: number;
    rating: number;
    brand: string;
    category: string;
    description:string;
    
    availabilityStatus: string;
    stock: number;
}