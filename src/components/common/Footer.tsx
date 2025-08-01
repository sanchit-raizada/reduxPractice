import { aweicon, footer } from "@/data/data";

const Footer = () => {
  return (
    <div className="bg-white text-black py-8 px-4">
      <div className="flex flex-col gap-4 lg:flex-row  justify-between">
        <div className="flex-1">
          <div className="flex justify-around uppercase">
            {footer.map((val, index) => (
              <div key={index}>
                <div className="text-xl font-semibold mb-2 text-amber-500">
                  {val.header}
                </div>
                <div className="flex flex-col">
                  {val.title.map((item, key) => (
                    <span key={key} className="mr-2 mb-2 text-sm hover:text-yellow-500">
                      {item.subtitle}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 p-6 bg-gray-100 rounded-lg shadow-md">
          <h1 className="text-2xl font-semibold mb-4 capitalize">
            signup for newsletter
          </h1>
          <p className="text-gray-600 mb-4">
            don't miss out on exciting promotions and latest shopping news
          </p>
          <div className="space-x-2">
            <input
              type="text"
              name="useremail"
              placeholder="Your Email Address"
              className="w-2/3 p-4 border outline-none border-gray-300  bg-white rounded mb-4"
            />
            <button className="bg-black py-4 px-4 text-white font-thin hover:bg-amber-400 transition-colors duration-300  ">
              Subsribe
            </button>
          </div>
          <div className="flex space-x-1">
            {aweicon.slice(2).map((value, index) => (
              <div key={index} className="bg-white p-2  pl-6 text-2xl flex items-center justify-center  hover:bg-amber-400 duration-200 hover:text-white">{value.icon}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
