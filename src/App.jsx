import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutTeam from "./components/AboutTeam";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Portfolio from "./components/portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
    
      <Navbar />
      <Hero />
      <AboutTeam />
      <AboutUs />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
      </div>
  );
}

export default App;
