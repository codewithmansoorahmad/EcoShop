import { useNavigate } from "react-router-dom";
import {toChangeNameToValue} from "../../typescript/ProblemsSolving";
import { getCategoryName } from "../../redux/HeaderSlice";
import { useDispatch } from "react-redux";

export default function HomeCategory() {
  type porduct = {
    id: number;
    name: string;
    img: string;
  };
  const navigate=useNavigate()
  const dispatch=useDispatch()

  const products: porduct[] = [
    { id: 1, name: "Chargers", img: "/images/categories/chargersbanner.png" },
    { id: 2, name: "Air pods", img: "/images/categories/airpodsbanner.png" },
    { id: 3, name: "power banks", img: "/images/categories/powerbanksbanner.png" },
    { id: 4, name: "Smart watches", img: "/images/categories/smartwatchesbanner.png" },
    { id: 5, name: "Cables", img: "/images/categories/cablesbanner.png" },
    { id: 6, name: "Speakers", img: "/images/categories/speakersbanner.png" },
    { id: 7, name: "Car Accessories", img: "/images/categories/caraccessoriesbanner.png" },
    { id: 8, name: "Audio", img: "/images/categories/audiobanner.png" },
  ];
toChangeNameToValue(products[2].name)


  return (
    <div className="px-4 py-8">
      <h1 className="text-sm text-green-700 font-medium">
        Explore our Collection
      </h1>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Shop By Category
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            onClick={() =>{
              const itemName=toChangeNameToValue(item.name)
              navigate("/category/"+itemName+"/products")
dispatch(getCategoryName(itemName))
            }}
            className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <img
              className="w-full h-36 sm:h-44 object-cover lg:h-60 md:object-cover"
              src={item.img}
              alt={item.name}
            />

            <p className="p-3 text-center font-semibold text-gray-800">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
