import Arrival from "@/components/Arrival";
import BestSeller from "@/components/BestSeller";
import Category from "@/components/Category";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import Popular from "@/components/Popular";
import SliderImg from "@/components/SliderImg";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Brand from "@/components/Brand";

const Home = () => {
  return (
    <>
      <Header />
        <SliderImg />
        <Category />
        <Arrival />
        <Popular />
        <BestSeller />
      <Banner />
      <Brand />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
