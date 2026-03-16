// src/components/sections/HeroSection.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

const HeroSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      data-w-id="cb5cceff-4b29-b7fd-8fd0-6fa263d967ed" 
      className="section background-two hero-home" 
      style={{ opacity: 0 }}
    >
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="w-layout-grid grid-hero-home">
          <div id="w-node-_921509d0-c553-e2aa-3c4c-bf6fe7d2cb99-c99190ae" className="left-hero-home">
            <h1>Pamper your pet with expert care</h1>
            <div className="limit-subtitle-home">
              <div className="subtitle">
                Providing expert care and personalized grooming for happy, healthy pets every time
              </div>
            </div>
            <div className="flex-cta-left mg-top-8">
              <Link to="/pricing" className="cta-main big w-inline-block">
                <div>Book appointment</div>
                <ButtonArrow />
              </Link>
            </div>
          </div>
          <img
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f530dff843236906c1fff8_Pet%20Grooming.webp"
            loading="lazy"
            id="w-node-_51b517bc-cbe1-eddc-2283-6504f42b3ef8-c99190ae"
            sizes="(max-width: 479px) 93vw, (max-width: 767px) 94vw, (max-width: 991px) 95vw, (max-width: 1416px) 97vw, 1374px"
            alt=""
            srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f530dff843236906c1fff8_Pet%20Grooming-p-500.png 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f530dff843236906c1fff8_Pet%20Grooming.webp 1374w"
            className="image-hero-home"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;