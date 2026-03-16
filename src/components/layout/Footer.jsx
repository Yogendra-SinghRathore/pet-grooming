// components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="footer">
      <div className="main-container w-container">
        <div className="master-top-footer">
          <div className="left-top-footer">
            <div className="column-footer-links">
              <div className="heading-footer-links">Main pages</div>
              <Link to="/" className="link-footer w--current">Home</Link>
              <Link to="/about" className="link-footer">About</Link>
              <Link to="/contact" className="link-footer">Contact</Link>
              <Link to="/services" className="link-footer">Services</Link>
            </div>
            
            <div className="column-footer-links">
              <div className="heading-footer-links">Other</div>
              <Link to="/team" className="link-footer">Team</Link>
              <Link to="/pricing" className="link-footer">Pricing</Link>
              <Link to="/legal" className="link-footer">Legal</Link>
            </div>
            
            <div className="column-footer-links">
              <div className="heading-footer-links">CMS pages</div>
              <a href="" className="link-footer">Service single</a>
              <a href="" className="link-footer">Team inner</a>
            </div>
            
            
          </div>

          <div className="right-top-footer">
            <div className="tile-contact-footer">
              <div className="heading-footer-links">Let's talk</div>
              <div className="master-footer-contact-list">
                <a href="mailto:hi@petgrooming.com" className="single-footer-contact-list w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa27213aceafcdedac5784_send-mail.svg" alt="" className="icon-footer-contact-list" />
                  <div>hi@petgrooming.com</div>
                </a>
                <a href="tel:+1800000000" className="single-footer-contact-list w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2721efc2ea9ee11218d8_phone.svg" alt="" className="icon-footer-contact-list" />
                  <div>+1 800 000 000</div>
                </a>
                <a href="https://maps.google.com" className="single-footer-contact-list w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa272180f0169f8d896763_pin-alt.svg" alt="" className="icon-footer-contact-list" />
                  <div>California, USA</div>
                </a>
              </div>
              
              <div className="divider-contact-footer"></div>
              
              <div className="master-footer-socials">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="link-social-footer w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703569bf012ae61232a_instagram.svg" alt="" className="icon-social-footer" />
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="link-social-footer w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703490b93bd21f0bf4d_youtube.svg" alt="" className="icon-social-footer" />
                </a>
                <a href="https://www.telegram.com" target="_blank" rel="noopener noreferrer" className="link-social-footer w-inline-block">
                  <img width="16" loading="lazy" alt="" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa270329dfadef4afd4666_telegram.svg" className="icon-social-footer" />
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="link-social-footer w-inline-block">
                  <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703cd2d8ca31542c248_linkedin.svg" alt="" className="icon-social-footer" />
                </a>
              </div>
            </div>
            
            
          </div>
        </div>

        <div className="master-bottom-footer">
          <Link to="/" className="brand-link-footer w-inline-block w--current">
            <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f518fe65054fd396f8158b_Pet%20Grooming%20Logo.svg" alt="" className="brand-footer" />
          </Link>
          <div className="text-legal-footer">
            Template designed with love by <a href="https://www.wavesdesign.io/" target="_blank" rel="noopener noreferrer">Wavesdesign</a>, powered by no-code tool <a href="https://www.webflow.com" target="_blank" rel="noopener noreferrer">Webflow</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;