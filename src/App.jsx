import { useState } from "react";
import Nav from "./components/Nav/Nav";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contacts/Contact";
import Footer from "./components/Footer/Footer";
import Service from "./pages/Services/Service";
import { Routes, Route } from "react-router-dom";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Nav  />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about"element={<About />} />
      <Route path="/contact" element={<Contact />} /> 
      <Route path="/services" element={<Service />} />
    </Routes>
      <Footer />
    </>
  );
}
