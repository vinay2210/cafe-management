// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Componenets/Header/Header.jsx";
import HeroSection from "./Componenets/HeroSection/HeroSection.jsx";
import AboutUs from "./Componenets/AboutUs/AboutUs.jsx";
import Services from "./Componenets/Services/Services.jsx";
import WhyUs from "./Componenets/WhyUs/WhyUs.jsx";
import Gallery from "./Componenets/Gallery/Gallery.jsx";
import Contact from "./Componenets/Contact/Contact.jsx";
import Footer from "./Componenets/Footer/Footer.jsx";
import BookTable from "./pages/Book_Table/Book_Table.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      
      <Routes>
        <Route path="/" element={
          <>
            <Header />
            <HeroSection />
            <AboutUs />
            <Services />
            <WhyUs />
            <Gallery />
            <Contact />
            <Footer />
          </>
        } />
        <Route path="/book-table" element={<BookTable />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
