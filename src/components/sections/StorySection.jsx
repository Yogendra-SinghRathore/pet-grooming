// src/components/sections/StorySection.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

const StorySection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const abstractRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    if (imageRef.current) {
      observer.observe(imageRef.current);
    }
    if (abstractRef.current) {
      observer.observe(abstractRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section background-two">
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="w-layout-grid grid-combo-halves">
          <div 
            id="w-node-a0c648b9-3de9-6b98-dd91-f3137ad19463-7ad19460"
            ref={sectionRef} 
            data-w-id="a0c648b9-3de9-6b98-dd91-f3137ad19463"
            className="right-combo-halves" 
            style={{ opacity: 0 }}
          >
            <div className="top-combo-halves">
              <div className="wrap-heading-top-text-left center-tablet">
                <div className="top-text">our story</div>
                <h2 className="no-margins">Caring for pets in California since 2006</h2>
              </div>
              <div className="body-big">
                Nam commodo suscipit quam. Nulla sit amet est. Aenean viverra rhoncus pede.
              </div>
            </div>

            <div className="master-icons-list">
              <div className="single-icon-list">
                <img 
                  loading="lazy" 
                  src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f533f572b75420c52b5792_group.svg" 
                  alt="" 
                  className="icon-icons-list"
                />
                <div>Trusted by thousands</div>
              </div>
              <div className="single-icon-list">
                <img 
                  loading="lazy" 
                  src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f533f5085fe41c35a84678_shield-check.svg" 
                  alt="" 
                  className="icon-icons-list"
                />
                <div>Certificate awarded</div>
              </div>
              <div className="single-icon-list">
                <img 
                  loading="lazy" 
                  src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f533f409f39102b696daa5_heart.svg" 
                  alt="" 
                  className="icon-icons-list"
                />
                <div>Made by professionals</div>
              </div>
            </div>

            <div className="flex-cta-left mg-top-16">
              <Link to="/about" className="cta-main w-inline-block">
                <div>about us</div>
                <ButtonArrow />
              </Link>
            </div>
          </div>

          <div 
            id="w-node-a0c648b9-3de9-6b98-dd91-f3137ad1947e-7ad19460" 
            className="relative-combo-halves"
          >
            <div 
              ref={imageRef} 
              data-w-id="a0c648b9-3de9-6b98-dd91-f3137ad1947f" 
              className="wrap-image-combo-halves" 
              style={{ opacity: 0 }}
            >
              <img
                sizes="(max-width: 479px) 93vw, (max-width: 767px) 90vw, (max-width: 991px) 520px, 97vw"
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves.webp 1328w"
                alt="Pet grooming"
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves.webp"
                loading="lazy"
                className="image-combo-halves"
              />
              <img
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f53437dd633a6cf11708ce_Abstract%20Combo%20On%20Image.svg"
                loading="lazy"
                alt=""
                className="abstract-combo-halves"
              />
            </div>
            <img
              ref={abstractRef}
              src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5343ca86af37b9d58353f_Abstract%20Combo%20Halves.svg"
              loading="lazy"
              data-w-id="a0c648b9-3de9-6b98-dd91-f3137ad19482"
              alt=""
              className="abstract-combo-halves-under"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;