import Navbar from "../components/Navbar/Navbar";

import Hero from "../components/Hero/Hero";

import Collections from "../components/Collections/Collections";

import BridalCollection from "../components/BridalCollection/BridalCollection";

import BlouseDesigns from "../components/BlouseDesigns/BlouseDesigns";

import Testimonials from "../components/Testimonials/Testimonials";

import Gallery from "../components/Gallery/Gallery";

import Footer from "../components/Footer/Footer";

import WhatsAppButton from "../components/WhatsAppButton/WhatsAppButton";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <Collections />

      <BridalCollection />

      <BlouseDesigns />

      <Testimonials />

      <Gallery />

      <Footer />

      <WhatsAppButton />
    </>
  );
};

export default Home;