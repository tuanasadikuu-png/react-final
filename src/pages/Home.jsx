import React from 'react'
import HeroSection from "../components/Home/HeroSection";
import AboutSection from "../components/Home/AboutSection";

import ServicesSection from '../components/Home/ServicesSection';
import Footer from '../components/Home/Footer';


function Home() {
    return (
        <>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <Footer />

        </>
    );
}

export default Home;