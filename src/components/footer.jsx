import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-scroll";
import "../App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h2 className="logo">EurikaLabs</h2>
          <p>
            Engineering exceptional creative solutions for forward-thinking
            brands.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
                <li>
      <Link to="service" smooth={true} duration={500} offset={-80}>
        Services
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
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <div className="socials">
            <a
              href="https://www.facebook.com/profile.php?id=61587271329159"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={18} />
            </a>

            <a
              href="https://www.instagram.com/eurikalabs/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://x.com/EurikaLabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div> 

      <div className="footer-bottom">
        <p>© 2026 EurikaLabs. All rights reserved.</p>
        <div className="links">
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </footer>
  );
}
