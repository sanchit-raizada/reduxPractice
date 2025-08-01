const Contact = () => {
  return (
    <div className="relative">
      {/* Background Image Section */}
      <div
        className="w-full h-[600px] bg-fixed bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/img/banners/id1-banner2.jpg')" }}
      >
        {/* This empty div just provides the fixed background */}
      </div>

      {/* Contact Box Section over background */}
      <div className="absolute top-0 w-full h-[600px] flex justify-end items-center px-8">
        <div className="bg-white text-black font-semibold p-10 max-w-md shadow-lg">
          <div className="p-5">
            <h4 className="text-2xl mb-4 uppercase">Hello Customer</h4>
            <h2 className="text-5xl uppercase">Visit Our Store</h2>
          </div>
          <div className="p-4 text-xl font-normal">
            <p className="mb-4">262/A Suray Nagar Bulandshahr</p>
            <p className="mb-4">woodcoom@domain.in</p>
            <p>+91 7409090972</p>
          </div>
          <div className="p-4">
            <button className="bg-amber-500 hover:bg-black py-4 px-8 uppercase text-xl text-white font-semibold">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Spacer content to simulate scroll */}
      <div className="h-[100px] bg-white"></div>
    </div>
  );
};

export default Contact;
