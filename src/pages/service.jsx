import "../App.css";
import { Palette, BookOpen, Code, Box, ArrowUpRight } from "lucide-react";

import Illustration from "../assets/illustration.webp";
import Ebook from "../assets/ebook.webp"
import Web from "../assets/web.webp"
import Rendering from "../assets/rendering.webp"

function Services() {
  const data = [
    {
      title: "Illustration",
      desc: "Custom illustrations that bring your brand story to life.",
      image: Illustration,
      icon: Palette,
    },
    {
      title: "Ebook Publishing",
      desc: "End-to-end ebook creation with professional design.",
      image: Ebook,
      icon: BookOpen,
    },
    {
      title: "Web Development",
      desc: "Premium websites engineered for performance.",
      image: Web,
      icon: Code,
    },
    {
      title: "2D/3D Rendering",
      desc: "Photorealistic renders that showcase products.",
      image: Rendering,
      icon: Box,
    },
  ];

  return (
    <div className="service-section" id="service" >
      <div className="service-content" data-aos="zoom-in-up">
        <h3>Our Expertise</h3>
        <h2>Featured Services</h2>
        <p>
          Comprehensive creative solutions tailored to your brand's unique
          vision
        </p>
      </div>
      <div className="cards-container"  >
        {data.map((item, index) => (
          <div
            className="service-card"  data-aos="zoom-in-up"
            key={index}
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="overlay"></div>
            <div className="icon">
              <item.icon />
            </div>
            <h3>{item.title}</h3>
            <span className="arrow">
              <ArrowUpRight />
            </span>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
   <section className="illustration-section">
  <div className="illustration-container">
    <div className="illustration-content" data-aos="zoom-in-up">
    <h1>Our Expertise</h1>
    <p>
      Comprehensive services designed to elevate your brand at every touchpoint
    </p>
</div>
    <div className="illustration-card" data-aos="fade-up">
      <h2 className="illustration-title">Illustration</h2>

      <p className="illustration-desc">
        We create bespoke illustrations that capture your brand's essence and communicate your message with visual impact. From editorial illustrations to brand mascots, our work combines artistic excellence with strategic thinking.
      </p>

      <div className="illustration-grid">
        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Custom character design and brand mascotss</li>
          <li data-aos="fade-right"><span className="check">✓</span>Infographics and data visualization</li>
          <li data-aos="fade-right"><span className="check">✓</span>Print and digital illustration packages</li>
        </ul>

        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Editorial and editorial-style illustrations</li>
          <li data-aos="fade-right"><span className="check">✓</span>Icon sets and visual systems</li>
        </ul>
      </div>
    </div>
     <hr className="section-divider" />
     




      <div className="illustration-card" data-aos="fade-up">
      <h2 className="illustration-title">Ebook Publishing</h2>

      <p className="illustration-desc">
       Transform your ideas into professionally published ebooks with our comprehensive publishing services. We handle everything from content design to distribution, ensuring your ebook stands out in a crowded market.
      </p>

      <div className="illustration-grid">
        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Professional layout and typography
          </li>
          <li data-aos="fade-right"><span className="check">✓</span>Multi-format conversion (EPUB, PDF, MOBI)
</li>
          <li data-aos="fade-right"><span className="check">✓</span>Marketing materials and promotional assets
</li>
        </ul>

        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Cover design and branding
</li>
          <li data-aos="fade-right"><span className="check">✓</span>Distribution strategy and platform setup
</li>
        </ul>
      </div>
    </div>
     <hr className="section-divider" />





      <div className="illustration-card" data-aos="fade-up">
      <h2 className="illustration-title">Web Design & Development</h2>

      <p className="illustration-desc">
       We engineer premium digital experiences that combine aesthetic excellence with technical sophistication. Our websites are built for performance, accessibility, and conversion, with every detail carefully considered.

      </p>

      <div className="illustration-grid">
        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Custom responsive design systems
</li>
          <li data-aos="fade-right"><span className="check">✓</span>WCAG accessibility compliance</li>
          <li data-aos="fade-right"><span className="check">✓</span>Ongoing support and maintenance</li>
        </ul>

        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Performance-optimized development
</li>
          <li data-aos="fade-right"><span className="check">✓</span>SEO-optimized architecture</li>
        </ul>
      </div>
    </div>
     <hr className="section-divider" />



      <div className="illustration-card" data-aos="fade-up">
      <h2 className="illustration-title">2D/3D Rendering</h2>

      <p className="illustration-desc">
       Bring your products and concepts to life with photorealistic renders and animations. Our technical expertise in 2D and 3D visualization helps you showcase products, spaces, and ideas with stunning clarity.


      </p>

      <div className="illustration-grid">
        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span>Product visualization and 360° views
</li>
          <li data-aos="fade-right"><span className="check">✓</span>Technical and exploded view diagrams
</li>
          <li data-aos="fade-right"><span className="check">✓</span>Virtual staging and mockups
</li>
        </ul>

        <ul className="illustration-list">
          <li data-aos="fade-right"><span className="check">✓</span> Architectural and interior renders
</li>
          <li data-aos="fade-right"><span className="check">✓</span>Animation and motion graphics
</li>
        </ul>
      </div>
    </div>
     <hr className="section-divider" />
  </div>
             






              

</section>


    </div>
  );
}

export default Services;
