import UsedProducts from "../components/UsedProductsMap";
import { products } from "../typescript/ProductsCode";

export default function NewArrival() {

    const newProducts=products.filter((item)=>item.isNew)
  return (
    <div className="mx-4 px-2 py-3 my-6">
      <div className="bg-[#245C3A] rounded-md text-white gap-1 py-2 flex justify-center items-center flex-col">
        <h1 className="text-2xl text-center  ">New Arrivals</h1>
        <p>Discover the latest electronics and accessories.</p>
        <p className="border-2 border-gray-100 rounded-md px-2 py-1 text-xl font-semibold text-white">
          JUST LANDED
        </p>
      </div>

      <div>
        <h2 className="text-[22px] text-green-700 mt-2">Fresh Finds, Just for You</h2>
        <p>
          Explore our newest products, picked to upgrade your everyday tech.
        </p>

      </div>
      <div className="flex justify-between my-4">
        <h1 className="text-2xl text-green-800">New Arrivals </h1>
        <p className="border-2 border-gray-200 p-1 rounded-md">Showing latest products</p>
      </div>

      <UsedProducts products={newProducts}/>

    </div>
  );
}
