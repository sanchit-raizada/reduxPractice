import { brand } from "@/data/data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { settings } from "./SlickUtils";

const Brand = () => {
  return (
    <div className="my-10 py-10 px-4 overflow-hidden relative">
      <Slider {...settings}>
        {brand.map((val, index) => (
          <div key={index} className="px-2">
            <div className="rounded shadow-sm bg-gray-100 hover:shadow-md hover:scale-105 transition-transform duration-300">
              <div className="flex flex-col items-center justify-center p-4 sm:p-6">
                <div className="w-1/2 sm:w-full h-40 sm:h-44 flex items-center justify-center">
                  <img
                    src={val.brand}
                    alt={`slide-${index}`}
                    className="max-h-[20vh] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Brand;
