import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero/Hero";
import Feature from "../../components/Feature/Feature";
import Statistics from "../../components/Statistics/Statistics";
import CTA from "../../components/CTA";
import Footer from "../../components/Footer";
import Testimonials from "../../components/Testimonials/Testimonials";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      
      <Feature />
        <Statistics />
        <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;