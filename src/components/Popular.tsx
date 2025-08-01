import Slider from "react-slick";
import { NextArrow, PrevArrow } from "./SlickUtils";
import Heading from "./common/Heading";
import { products, sliderdata } from "@/data/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faBalanceScale,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch } from "react-redux";
import { addToCart, getCartTotal, type DataProps } from "@/redux/cartSlice";

const settings = {
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
};

const Popular = () => {
  const dispatch = useDispatch();

  type ItemProps = Omit<DataProps, "quantity" | "totalPrice">;

  const handleAddToCart = (item: ItemProps) => {
    const quantity = 1;
    const totalPrice = quantity * item.price;

    const tempProduct: DataProps = {
      ...item,
      quantity,
      totalPrice,
    };

    dispatch(addToCart(tempProduct));
    dispatch(getCartTotal());
  };

  return (
    <div className="mt-16 bg-gray-100 text-center relative w-full overflow-x-hidden">
      <Heading
        title="Top Popular"
        description="Shop the new selection of arrivals at our store. Fill out your wishes."
      />

      <div className="flex flex-col md:flex-row h-auto md:h-[600px] w-full">
        {/* Left: Slider Section */}
        <div className="flex-1">
          <div className="flex items-center justify-center h-full min-h-[500px]">
            <Slider {...settings} className="w-full max-w-md px-4">
              {products.slice(2, 8).map((val) => (
                <div key={val.id} className="flex justify-center items-center">
                  <div className="relative w-80 group bg-white p-4 rounded shadow hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between">
                    <div className="relative overflow-hidden">
                      <img
                        src={val.img}
                        alt={val.name}
                        className="w-full h-[250px] object-cover"
                      />
                      <div className="absolute flex flex-col gap-4 top-3 right-3 bg-black/10 text-white transform translate-x-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 p-2 shadow-md cursor-pointer">
                        <FontAwesomeIcon icon={faHeart} className="hover:text-red-400" />
                        <FontAwesomeIcon icon={faBalanceScale} className="hover:text-green-800" />
                        <FontAwesomeIcon icon={faEye} className="hover:text-black" />
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="font-semibold uppercase text-sm">{val.name}</div>
                      <div className="text-gray-600 text-sm">${val.price}</div>
                    </div>

                    <div className="mt-5">
                      <button
                        className="bg-black text-white px-6 py-3 rounded hover:bg-amber-500 transition duration-300"
                        onClick={() => handleAddToCart(val)}
                      >
                        Add To Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* Right: Image Section */}
        <div className="flex-1 h-auto md:h-full flex items-center justify-center p-4">
          <img
            src={sliderdata[1].img}
            alt="Popular Banner"
            className="w-full h-full object-contain max-h-[500px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Popular;
