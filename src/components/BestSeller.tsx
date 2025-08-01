import { useState } from "react";
import { useDispatch } from "react-redux";
import Heading from "./common/Heading";
import { products } from "@/data/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faHeart,
  faBalanceScale,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { addToCart, getCartTotal, type DataProps } from "@/redux/cartSlice";

type ItemProps = Omit<DataProps, "quantity" | "totalPrice">;

const BestSeller = () => {
  const [menuItem, setMenuItem] = useState(products);
  const dispatch = useDispatch();

  const categories = ["ALL", ...new Set(products.map((item) => item.name.toUpperCase()))];

  const filterItems = (category: string) => {
    if (category === "ALL") {
      setMenuItem(products);
    } else {
      const filtered = products.filter(
        (item) => item.name.toUpperCase() === category
      );
      setMenuItem(filtered);
    }
  };

  const handleAddToCart = (item: ItemProps) => {
    const quantity = 1;
    const totalPrice = quantity * Number(item.price);
    const tempProduct: DataProps = {
      ...item,
      quantity,
      totalPrice,
    };
    dispatch(addToCart(tempProduct));
    dispatch(getCartTotal());
  };

  return (
    <div className="mt-16 p-2 text-center relative bg-white">
      <Heading
        title="Best Seller"
        description="Shop the new selection of arrivals at our store. Fill out your wishes."
      />

      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {categories.map((category, idx) => (
          <button
            key={idx}
            className="bg-gray-200 px-4 py-2 text-black font-semibold rounded hover:bg-black hover:text-white transition-all duration-300"
            onClick={() => filterItems(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-10 text-center">
        {menuItem.map((val) => (
          <div className="mx-auto max-w-xs relative group" key={val.id}>
            <div className="hover:border hover:border-gray-300 relative hover:shadow-md overflow-hidden">
              <img src={val.img} alt={val.name} className="w-full h-auto" />

              <div className="absolute flex flex-col gap-4 top-3 right-3 bg-black/10 text-white transform translate-x-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 p-2 shadow-md cursor-pointer">
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  className="hover:text-amber-400"
                  onClick={() => handleAddToCart(val)}
                />
                <FontAwesomeIcon icon={faHeart} className="hover:text-red-400" />
                <FontAwesomeIcon icon={faBalanceScale} className="hover:text-green-800" />
                <FontAwesomeIcon icon={faEye} className="hover:text-black" />
              </div>
            </div>

            <div className="mt-4">
              <div className="font-semibold uppercase text-sm">{val.name}</div>
              <div className="text-gray-600 text-sm">${val.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
