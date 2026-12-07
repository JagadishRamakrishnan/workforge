import { useEffect } from "react";
import HeroBanner from "../component/HeroBanner";
import AOS from "aos";
import "aos/dist/aos.css";
import PropertyStorySection from "../component/PropertyStorySection";
import ArchitecturalStatsSection from "../component/ArchitecturalStatsSection";
import GallerySectionNew from "../component/GallerySectionNew";
import NewAboutSection from "../component/NewAboutSection";
import AcademicSection from "../component/AcademicSection";
import TestimonialSlider from "../component/TestimonialSlider";
import NewFooter from "../component/NewFooter";
import Solution from "../component/Solution";
import Amenities from "../component/Amenities";
import FAQSection from "../component/FAQSection";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-quart",
      once: true,
    });
  }, []);

  return (
    <>
      <HeroBanner />
      <ArchitecturalStatsSection />
      <NewAboutSection />
      <AcademicSection />
      <Solution />
      <Amenities />
      <PropertyStorySection />
      <TestimonialSlider />
      <FAQSection />
      <GallerySectionNew />

      <div className="">
        <NewFooter />
      </div>
    </>
  );
};

export default Home;
