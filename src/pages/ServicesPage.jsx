// src/pages/ServicesPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const services = [
  {
    id: 1,
    title: 'Full grooming',
    description: 'A comprehensive service that includes a bath, haircut, nail trimming, ear cleaning, and brushing for a fresh, clean look, ensuring your pet feels their best.',
    icon: 'heart.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    slug: 'full-grooming'
  },
  {
    id: 2,
    title: 'Bath & Brush',
    description: 'A soothing bath with pet-friendly shampoo, followed by brushing to remove loose fur, prevent matting, and leave your pet looking refreshed.',
    icon: 'bath-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    slug: 'bath-brush'
  },
  {
    id: 3,
    title: 'Nail Trimming',
    description: 'Quick and gentle nail clipping to keep your pet\'s paws healthy, preventing overgrown nails from causing discomfort or issues walking.',
    icon: 'cut-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    slug: 'nail-trimming'
  },
  {
    id: 4,
    title: 'Teeth Brushing',
    description: 'A thorough teeth cleaning with pet-safe toothpaste to maintain hygiene, reduce bad breath, and help prevent dental issues down the line.',
    icon: 'tooth-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    slug: 'teeth-brushing'
  },
  {
    id: 5,
    title: 'De-shedding',
    description: 'Specialized grooming to reduce shedding and promote a smooth, healthy coat, perfect for pets with heavy fur or during shedding periods.',
    icon: 'dog-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    slug: 'de-shedding'
  },
  {
    id: 6,
    title: 'Puppy\'s First Groom',
    description: 'A gentle, stress-free introduction to grooming for puppies, including a light trim, bath, nail trimming, and extra care to ensure a positive experience.',
    icon: 'paw-solid.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    slug: 'puppys-first-groom'
  }
];

const faqs = [
  {
    id: 1,
    question: 'Do you offer service only for dogs?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  },
  {
    id: 2,
    question: 'Do you offer discounts?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  },
  {
    id: 3,
    question: 'Why Pet Grooming is a great template?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  },
  {
    id: 4,
    question: 'What value Pet Grooming brings?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  },
  {
    id: 5,
    question: 'Who is Wavesdesign?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  },
  {
    id: 6,
    question: 'Why Wavesdesign templates are the best?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae posuere nisl. In dictum luctus arcu, eget feugiat quam varius at. Fusce magna ante,'
  }
];

const ServicesPage = () => {
  const [openFaqs, setOpenFaqs] = useState({});
  const storyRef = useRef(null);
  const imageRef = useRef(null);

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

    if (storyRef.current) {
      observer.observe(storyRef.current);
    }
    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getIconUrl = (iconName) => {
    const iconMap = {
      'heart.svg': '66f4f0236c3e7ab64173072b_heart.svg',
      'bath-solid.svg': '66f4f0406d8d681f65c9f752_bath-solid.svg',
      'cut-solid.svg': '66f4f3bdb185918e435bd622_cut-solid.svg',
      'tooth-solid.svg': '66f4f414efdfb829fb5fd1a8_tooth-solid.svg',
      'dog-solid.svg': '66f4f42ae6cc6a99643c02f1_dog-solid.svg',
      'paw-solid.svg': '66f4f4584ea1055950bd3029_paw-solid.svg'
    };
    return `https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/${iconMap[iconName]}`;
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Services Section */}
      <section className="section hero-service">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="title-wrap-services">
            <h1>Explore our services</h1>
          </div>
          
          <div className="w-dyn-list">
            <div role="list" className="grid-services-thirds w-dyn-items">
              {services.map(service => (
                <div 
                  key={service.id} 
                  id="w-node-c105d188-d0f8-d1dc-773f-236308a24e22-615dfae9" 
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
                      <div className="text-style-h3">{service.title}</div>
                      <div>{service.description}</div>
                    </div>
                    <div className="text-read-more">read more</div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section background-two">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-combo-halves">
            <div 
              id="w-node-a0c648b9-3de9-6b98-dd91-f3137ad19463-7ad19460" 
              ref={storyRef}
              data-w-id="a0c648b9-3de9-6b98-dd91-f3137ad19463" 
              className="right-combo-halves" 
              style={{ opacity: 0 }}
            >
              <div className="top-combo-halves">
                <div className="wrap-heading-top-text-left center-tablet">
                  <div className="top-text">our story</div>
                  <h2 className="no-margins">Caring for pets in California since 2006</h2>
                </div>
                <div className="body-big">Nam commodo suscipit quam. Nulla sit amet est. Aenean viverra rhoncus pede.</div>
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
                  <div className="button-arrow w-embed">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
            
            <div id="w-node-a0c648b9-3de9-6b98-dd91-f3137ad1947e-7ad19460" className="relative-combo-halves">
              <div ref={imageRef} data-w-id="a0c648b9-3de9-6b98-dd91-f3137ad1947f" className="wrap-image-combo-halves" style={{ opacity: 0 }}>
                <img 
                  sizes="(max-width: 479px) 93vw, (max-width: 767px) 90vw, (max-width: 991px) 520px, 97vw" 
                  srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5334a4268998fb1b9a3d9_Image%20Combo%20Halves.webp 1328w" 
                  alt="" 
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

      {/* FAQ Section */}
      <section className="section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-faq-halves">
            <div 
              id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db8694-f5db8691" 
              data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db8694" 
              className="left-faq-halves"
            >
              <div className="wrap-heading-top-text-left center-tablet">
                <div className="top-text">faq</div>
                <h2 className="no-margins">You've got questions, we've got answers</h2>
              </div>
              <div>Vivamus aliquet elit ac nisl. Aenean posuere, tortor sed cursus feugiat, nunc augue blandit.</div>
              <div className="flex-cta-left mg-top-8">
                <Link to="/contact" className="cta-main w-inline-block">
                  <div>contact us</div>
                  <div className="button-arrow w-embed">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
            
            <div 
              id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db86a1-f5db8691" 
              data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db86a1" 
              className="master-expandable-halves"
            >
              {faqs.map(faq => (
                <div 
                  key={faq.id} 
                  className="expandable-single-faq" 
                  onClick={() => toggleFaq(faq.id)}
                >
                  <div className="expandable-top">
                    <div className="heading-expandable">{faq.question}</div>
                    <div className="plus-expand-master">
                      <div className="plus-line"></div>
                      <div className={`plus-line vertical ${openFaqs[faq.id] ? 'open' : ''}`}></div>
                    </div>
                  </div>
                  {openFaqs[faq.id] && (
                    <div className="expandable-bottom">
                      <p className="faq-paragraph">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServicesPage;