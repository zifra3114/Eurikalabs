import React, { useContext } from "react";
import { ThemeContext } from "./components/ThemeContext";
import Navbar from "./components/navbar";
import Hero from "./pages/hero";
import Service from "./pages/service";
import Portfolio from "./pages/portfolio";
import Process from "./pages/process";
import Contact from "./pages/contact";
import Footer from "./components/footer";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <Navbar />
      <Hero />
      <Service />
      <Portfolio />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;