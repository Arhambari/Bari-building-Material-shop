import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Billing from "./pages/Billing";
import Calculator from "./pages/Calculator";
import Loan from "./pages/Loan";
import Records from "./pages/Record";
import Products from "./pages/Products";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/loan" element={<Loan />} />
        <Route path="/records" element={<Records />} />
        <Route path="/products" element={<Products />} /> 
      </Routes>
    </Router>
  );
}

export default App;
