import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import Footer from "./components/Footer/Footer";
import VaraIntro from "./components/VaraIntro/VaraIntro";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import About from "./Pages/About/About";
import Services from "./Pages/Services/Services";
import Contact from "./Pages/Contact/Contact";
import DiscussProject from "./Pages/DiscussProject/DiscussProject";
import Projects from "./Pages/Projects/Projects";
import ArunResidence from "./Pages/Projects/ArunResidence/ArunResidence";
import KavithaResidence from "./Pages/Projects/KavithaResidence/KavithaResidence";
import SharmaResidence from "./Pages/Projects/SharmaResidence/SharmaResidence";
import MohanrajResidence from "./Pages/Projects/MohanrajResidence/MohanrajResidence";
import RamkumarResidence from "./Pages/Projects/RamkumarResidence/RamkumarResidence";
import SivachandranResidence from "./Pages/Projects/SivachandranResidence/SivachandranResidence";
import EaswaranFoodCourt from "./Pages/Projects/EaswaranFoodCourt/EaswaranFoodCourt";

const App = () => {
  return (
    <>
      <VaraIntro>
        <Navbar />
        <ScrollToTop />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route
              path="/projects/arun-residence"
              element={<ArunResidence />}
            />
            <Route
              path="/projects/kavitha-residence"
              element={<KavithaResidence />}
            />
            <Route
              path="/projects/sharma-residence"
              element={<SharmaResidence />}
            />
            <Route
              path="/projects/mohanraj-residence"
              element={<MohanrajResidence />}
            />
            <Route
              path="/projects/ramkumar-residence"
              element={<RamkumarResidence />}
            />
            <Route
              path="/projects/sivachandran-residence"
              element={<SivachandranResidence />}
            />
            <Route
  path="/projects/easwaran-kovil-bridge-food-court"
  element={<EaswaranFoodCourt />}
/>

            <Route path="/contact" element={<Contact />} />
            <Route path="/discuss-project" element={<DiscussProject />} />
          </Routes>
          <WhatsAppButton />
        </main>

        <Footer />
      </VaraIntro>
    </>
  );
};

export default App;
