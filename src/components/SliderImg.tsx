import { sliderdata } from "@/data/data";
import { useRef } from "react";
import Slider from "react-slick";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// FontAwesome icons must be registered in your fontawesome.ts file
// OR you can directly import faAngleLeft, faAngleRight and use them

const SliderImg = () => {
  const sliderRef = useRef<Slider | null>(null);

  const nextSlide = () => {
    sliderRef.current?.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current?.slickPrev();
  };

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false, 
  };

  return (
    <>
      <div className="w-full h-20"></div>
      <div className="relative w-screen h-screen overflow-hidden">
        {/* Custom Prev Button */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white px-4 py-2 rounded hover:bg-black"
        >
          <FontAwesomeIcon icon="angle-left" />
        </button>

        {/* Custom Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white px-4 py-2 rounded hover:bg-black"
        >
          <FontAwesomeIcon icon="angle-right" />
        </button>

        {/* Slider Content */}
        <Slider {...settings} ref={sliderRef}>
          {sliderdata.map((val, index) => (
            <div key={index}>
              <img
                src={val.img}
                alt={`slide-${index}`}
                className="w-full h-[80vh] object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
};

export default SliderImg;
