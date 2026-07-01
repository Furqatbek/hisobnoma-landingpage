import React from 'react';
    import { Hero } from './components/Hero';
    import { Features } from './components/Features';
    import { IdealCustomer } from './components/IdealCustomer';
    import { Benefits } from './components/Benefits';
    import { Testimonials } from './components/Testimonials';
    import { Pricing } from './components/Pricing';
    import { FAQ } from './components/FAQ';
    import { Footer } from './components/Footer';
    import { Header } from './components/Header';
import {ContactUs} from "./components/ContactUs.jsx";

    export const App = () => {
      return (
        <div className="min-h-screen bg-white">
          <Header />
          <div className="pt-16">
            <Hero />
            <Features />
            <IdealCustomer />
            <Benefits />
            <Testimonials />
            <Pricing />
            <FAQ />
                <ContactUs />
            <Footer />
          </div>
        </div>
      );
    };