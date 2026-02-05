import React, { useContext, useState, useEffect } from "react";
import "../App.css";
import { Moon, Sun, Menu, X } from "lucide-react";
import { ThemeContext } from "./ThemeContext";
import { Link } from "react-scroll"; 
import AOS from "aos";
import "aos/dist/aos.css";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
useEffect(() => {
    AOS.init({
  duration: 900,
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
  once: true,
});

  }, []);

  return (
    <>
      <div className={`navbar-container ${scrolled ? "scrolled" : ""}`} data-aos="fade-up">
        <div className="logo">
          <h1>EurikaLabs</h1>
        </div>

        <ul className="nav-links">
          <li>
            <Link to="service" smooth={true} duration={500} offset={-80}>
              Service
            </Link>
          </li>
          <li>
            <Link to="portfolio" smooth={true} duration={500} offset={-80}>
              Portfolio
            </Link>
          </li>
          <li>
            <Link to="process" smooth={true} duration={500} offset={-80}>
              Process
            </Link>
          </li>
          <li>
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={28} /> : <Moon size={28} />}
          </button>

          <button className="toggle-btn" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div className={`mobile-dropdown ${open ? "show" : ""}`}>
        <ul>
          <li>
            <Link
              to="service"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Service
            </Link>
          </li>
          <li>
            <Link
              to="portfolio"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Portfolio
            </Link>
          </li>
          <li>
            <Link
              to="process"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Process
            </Link>
          </li>
          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
