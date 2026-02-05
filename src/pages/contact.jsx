import React from "react"
import { Send,Calendar } from "lucide-react";

import "../App.css"


function Contact(){
    return(
        <>
    <section className="contact-section" id="contact">
      <h1 className="title">Let's Create Something Exceptional</h1>
      <p className="subtitle">
        Ready to elevate your brand? Get in touch and let's discuss your project.
      </p>

      <div className="contact-grid"  >
        <div className="contact-card" data-aos="fade-right">
          <label>Name *</label>
          <input type="text" placeholder="Enter Your Name" />

          <label>Email *</label>
          <input type="email" placeholder="abc@example.com" />

          <label>Project Type *</label>
          <select>
            <option>Select a project type</option>
            <option>Web Design</option>
            <option>Development</option>
            <option>Branding</option>
          </select>

          <label>Details *</label>
          <textarea placeholder="Tell us about your project..." />

          <button className="send-btn">
            Send Message         <Send size={18} />

          </button>
        </div>

        <div className="right-col"  >
          <div className="contact-card" data-aos="fade-left">
            <h3>Quick Connect</h3>

            <div className="quick-box">
              <strong><Calendar size={30} className="book-icon"/> Book Consultation</strong>
              <p>Free 30-minute discovery call</p>
            </div>

            
          </div>

          <div className="promise-box" data-aos="fade-left">
            <h4>OUR PROMISE</h4>
            <ul>
              <li>Response within 24 hours</li>
              <li>Tailored proposals</li>
              <li>Transparent pricing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
        
        
        
        
        </>
    )
}
export default Contact;