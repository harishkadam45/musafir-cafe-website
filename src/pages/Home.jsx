import Hero from "../components/Hero";
import InfoStrip from "../components/InfoStrip";
// import AboutSection from "../components/AboutSection";
import FeaturedMenu from "../components/FeaturedMenu";
import WhyVisitUs from "../components/WhyVisitUs";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import LocationSection from "../components/LocationSection";

function Home() {
  return (
    <>
      <Hero />
      <InfoStrip />
      {/* <AboutSection /> */}
      <FeaturedMenu />
      <WhyVisitUs />
      <Gallery />
      <Testimonials />
      <LocationSection />
    </>
  );
}

export default Home;
