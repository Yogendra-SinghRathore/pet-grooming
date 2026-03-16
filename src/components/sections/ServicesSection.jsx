// src/components/sections/ServicesSection.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

const services = [
  {
    id: 1,
    title: 'Full grooming',
    description: 'A comprehensive service that includes a bath, haircut, nail trimming, ear cleaning, and brushing for a fresh, clean look, ensuring your pet feels their best.',
    icon: 'heart.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    backgroundColor: '#a6c1e7',
    slug: 'full-grooming'
  },
  {
    id: 2,
    title: 'Bath & Brush',
    description: 'A soothing bath with pet-friendly shampoo, followed by brushing to remove loose fur, prevent matting, and leave your pet looking refreshed.',
    icon: 'bath-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    backgroundColor: '#fdcb6e',
    slug: 'bath-brush'
  },
  {
    id: 3,
    title: 'Nail Trimming',
    description: 'Quick and gentle nail clipping to keep your pet\'s paws healthy, preventing overgrown nails from causing discomfort or issues walking.',
    icon: 'cut-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    backgroundColor: '#ff6f61',
    slug: 'nail-trimming'
  }
];

const ServicesSection = () => {
  const headingRef = useRef(null);
  const servicesRef = useRef(null);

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

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }
    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getIconUrl = (iconName) => {
    const iconMap = {
      'heart.svg': '66f4f0236c3e7ab64173072b_heart.svg',
      'bath-solid.svg': '66f4f0406d8d681f65c9f752_bath-solid.svg',
      'cut-solid.svg': '66f4f3bdb185918e435bd622_cut-solid.svg'
    };
    return `https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/${iconMap[iconName]}`;
  };

  return (
    <section className="section services-section">
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="relative-wrap">
          <div 
            ref={headingRef} 
            data-w-id="30eed1b1-2ce4-c33e-694c-3cf45fce1c3c"
            className="heading-center mg-bottom-72" 
            style={{ opacity: 0 }}
          >
            <div className="wrap-heading-top-text-center">
              <div className="top-text">services</div>
              <h2 className="no-margins">We can help your buddies</h2>
            </div>
          </div>

          <div className="w-dyn-list">
            <div 
              ref={servicesRef} 
              data-w-id="81a790a3-31f8-5372-5948-19573d412ae5"
              role="list" 
              className="grid-services-thirds w-dyn-items" 
              style={{ opacity: 0 }}
            >
              {services.map(service => (
                <div 
                  key={service.id} 
                  id="w-node-_81a790a3-31f8-5372-5948-19573d412ae6-c99190ae"
                  role="listitem" 
                  className="w-dyn-item"
                >
                  <Link to={`/services/${service.slug}`} className="tile-service-thirds w-inline-block">
                    <div className="circle-service-tile" style={{ backgroundColor: service.color }}>
                      <img 
                        src={getIconUrl(service.icon)} 
                        loading="lazy" 
                        alt="" 
                        className="icon-circle-icon"
                      />
                    </div>
                    <div className="wrap-text-service-icon">
                      <h3 className="no-margins">{service.title}</h3>
                      <div>{service.description}</div>
                    </div>
                    <div className="text-read-more">read more</div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-cta-center mg-top-48">
            <Link to="/services" className="cta-main big w-inline-block">
              <div>see all services</div>
              <ButtonArrow />
            </Link>
          </div>

          <img
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5509758480e4e921f70df_Abstract%20Services%20Right.svg"
            loading="lazy"
            alt=""
            className="abstract-services-right"
          />
        </div>
      </div>
      <img
        src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f550980ffbb7d273abdf43_Abstract%20Services%20Left.svg"
        loading="lazy"
        alt=""
        className="abstract-services-left"
      />
    </section>
  );
};

export default ServicesSection;