import Slider from "react-slick";
import { settings } from "./SlickUtils";
import Heading from "./common/Heading";
import { products } from "@/data/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faHeart,
  faBalanceScale,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart, getCartTotal, type DataProps } from "@/redux/cartSlice";

type ItemProps = Omit<DataProps, "quantity" | "totalPrice">;

const Arrival = () => {
  const [qty] = useState(1);
  const dispatch = useDispatch();
  

  function handleAddToCart(item: ItemProps) {
    const totalPrice = qty * Number(item.price); 
    const tempProduct = {
      ...item,
      quantity: qty,
      totalPrice,
    };

    dispatch(addToCart(tempProduct));
    dispatch(getCartTotal());
  }


  return (
    <div className="p-8 overflow-hidden text-center relative bg-gray-50 z-0">
      <Heading
        title="New Arrival"
        description="Shop the new selection of arrivals at our store. Fill out your wishes."
      />

      <Slider {...settings} className="p-4 py-10 gap-2">
        {products.slice(2, 8).map((val, key) => (
          <div
            className="mx-auto max-w-xs relative group"
            key={key}
          >
            <div className="hover:border  hover:border-gray-300 relative hover:shadow-md overflow-hidden">
              <img
                src={val.img}
                alt={val.name}
                className="w-full h-auto"
              />


              {/* Hover Icons (no autoFocus or tabIndex) */}
              <div className="absolute flex flex-col gap-4 top-3 right-3 bg-black/10 text-white transform translate-x-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 p-2 shadow-md cursor-pointer">
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  className="hover:text-amber-400"
                  onClick={() => handleAddToCart(val)}
                />
                <FontAwesomeIcon
                  icon={faHeart}
                  className="hover:text-red-400"
                />
                <FontAwesomeIcon
                  icon={faBalanceScale}
                  className="hover:text-green-800"
                />
                <FontAwesomeIcon
                  icon={faEye}
                  className="hover:text-black"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="mt-4">
              <div className="font-semibold uppercase text-sm">{val.name}</div>
              <div className="text-gray-600 text-sm">${val.price}</div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Arrival;
