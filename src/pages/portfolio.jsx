import React from "react";
import "../App.css";

import Brand from "../assets/brand.webp";
import Luxury from "../assets/luxury.webp";
import Rendering from "../assets/3d.webp";
import Ecommerce from "../assets/ecommerce.webp";
import Teach from "../assets/teach.webp";
import Product from "../assets/product.webp";

// ✅ projects outside component (important)
const projects = [
  {
    img: Brand,
    tag: "BRANDING",
    tittle: "Minimalist Brand Identity",
  },
  {
    img: Luxury,
    tag: "PRINT DESIGN",
    tittle: "Luxury Editorial",
  },
  {
    img: Rendering,
    tag: "3D RENDERING",
    tittle: "Architectural Visualization",
  },
  {
    img: Ecommerce,
    tag: "WEB DESIGN",
    tittle: "Modern E-Commerce",
  },
  {
    img: Teach,
    tag: "ILLUSTRATION",
    tittle: "Tech Startup Illustrations",
  },
  {
    img: Product,
    tag: "PACKAGING",
    tittle: "Organic Product Packaging",
  },
];

function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio" >
      <span className="portfolio-title" data-aos="zoom-in-up">OUR WORK</span>
      <h2 data-aos="zoom-in-up">Featured Projects</h2>
      <p className="portfolio-subtitle" data-aos="zoom-in-up">
        A curated selection of projects that showcase our commitment to excellence
      </p>

      <div className="portfolio-grid" data-aos="zoom-in-up">
        {projects.map((item, index) => (
          <div className="protfolio-card" key={index}>
            <div className="img-wrapper">
              <img src={item.img} alt={item.tag} />
            </div>
            <span className="tag">{item.tag}</span>
            <h1 className="project-tittle">{item.tittle}</h1>
          </div>
        ))}
      </div>
    </section>
  );
}

// ✅ React.memo yahan lagao (safe way)
export default React.memo(Portfolio);
