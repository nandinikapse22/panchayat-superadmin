import React from 'react';
import '../styles/global.css';
import Header from '../components/common/Header';
import Navbar from '../components/Navbar/Navbar';
import Marquee from '../components/common/Marquee';
import Hero from '../components/common/Hero';
import About from '../components/common/About';
import VisionMission from '../components/common/VisionMission';
import Services from '../components/common/Services';
import Notices from '../components/common/Notices';
import Contact from '../components/common/Contact';
import LogoCarousel from '../components/common/LogoCarousel';
import Footer from '../components/Footer/Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Marquee />
      <Hero />
      <About />
      <VisionMission />
      <Services />
      <Notices />
      <Contact />
      <LogoCarousel />
      <Footer />
    </div>
  );
};

export default Home;