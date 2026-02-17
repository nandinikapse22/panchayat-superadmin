import React from 'react';
import '../styles/global.css';
import Header from '../components/common/Header';
import Navbar from '../components/Navbar/Navbar';
import Gallery from '../components/common/Gallery';
import Footer from '../components/Footer/Footer';

const GalleryPage = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Gallery />
      <Footer />
    </div>
  );
};

export default GalleryPage;