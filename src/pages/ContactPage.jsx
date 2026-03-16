// src/pages/ContactPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ButtonArrow from '../components/common/ButtonArrow';

const teamMembers = [
  {
    id: 1,
    name: 'Emma Reed',
    role: 'Founder',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f5b2f0b05a65b766239e_Team%201-min.jpg',
    slug: 'emma-reed'
  },
  {
    id: 2,
    name: 'Lily Hart',
    role: 'Grooming Specialist',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f69aa86af37b9d1a9573_Team%202-min.jpg',
    slug: 'lily-hart'
  },
  {
    id: 3,
    name: 'Jake Ford',
    role: 'Bath Expert',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f6bdf0b05a65b7672ecb_Team%203-min.jpg',
    slug: 'jake-ford'
  },
  {
    id: 4,
    name: 'Mia Cole',
    role: 'De-shedding specialist',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f6e4085fe41c356e0e76_Team%204-min.jpg',
    slug: 'mia-cole'
  },
  {
    id: 5,
    name: 'Ryan Hale',
    role: 'Nail Expert',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f700fd63468ccbb4b4ea_Team%205-min.jpg',
    slug: 'ryan-hale'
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

const ContactPage = () => {
  const [openFaqs, setOpenFaqs] = useState({});
  const [formStatus, setFormStatus] = useState({ submitted: false, error: false });
  
  const leftSectionRef = useRef(null);
  const formSectionRef = useRef(null);
  const galleryRef = useRef(null);
  const quoteRef = useRef(null);
  const movingTeamRef = useRef(null);
  const movingGalleryRef = useRef(null);
  const animationRef = useRef(null);
  const galleryAnimationRef = useRef(null);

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

    if (leftSectionRef.current) observer.observe(leftSectionRef.current);
    if (formSectionRef.current) observer.observe(formSectionRef.current);
    if (galleryRef.current) observer.observe(galleryRef.current);
    if (quoteRef.current) observer.observe(quoteRef.current);

    // Team infinite scroll animation
    let teamPosition = 0;
    const teamSpeed = 0.5;
    
    const animateTeam = () => {
      if (movingTeamRef.current) {
        teamPosition -= teamSpeed;
        
        // Calculate the width of one complete set
        const firstRow = movingTeamRef.current.children[0];
        if (firstRow) {
          const rowWidth = firstRow.offsetWidth;
          const gap = 24; // Grid gap from CSS
          const totalWidth = rowWidth + gap;
          
          if (Math.abs(teamPosition) >= totalWidth) {
            teamPosition = 0;
          }
        }
        
        movingTeamRef.current.style.transform = `translate3d(${teamPosition}px, 0, 0)`;
      }
      animationRef.current = requestAnimationFrame(animateTeam);
    };

    // Gallery infinite scroll animation
    let galleryPosition = 0;
    const gallerySpeed = 1.3;
    
    const animateGallery = () => {
      if (movingGalleryRef.current) {
        galleryPosition -= gallerySpeed;
        
        // Calculate the width of one complete set for gallery
        const firstGalleryItem = movingGalleryRef.current.children[0];
        if (firstGalleryItem) {
          const itemWidth = firstGalleryItem.offsetWidth;
          const gap = 24; // Grid gap from CSS
          const totalWidth = (itemWidth + gap) * 3; // 3 images per set
          
          if (Math.abs(galleryPosition) >= totalWidth) {
            galleryPosition = 0;
          }
        }
        
        movingGalleryRef.current.style.transform = `translate3d(${galleryPosition}px, 0, 0)`;
      }
      galleryAnimationRef.current = requestAnimationFrame(animateGallery);
    };

    animateTeam();
    animateGallery();

    return () => {
      observer.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (galleryAnimationRef.current) {
        cancelAnimationFrame(galleryAnimationRef.current);
      }
    };
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ submitted: true, error: false });
    setTimeout(() => {
      setFormStatus({ submitted: false, error: false });
    }, 3000);
  };

  return (
    <>
      <Navbar />
      
      {/* Contact Hero Section */}
      <section className="section hero-contact">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-contact-halves">
            {/* Left Contact Info */}
            <div 
              id="w-node-_390ca366-9656-be55-6f40-d59b29bd3533-45d93410" 
              ref={leftSectionRef}
              data-w-id="390ca366-9656-be55-6f40-d59b29bd3533" 
              className="left-wrap-contact-section" 
              style={{ opacity: 0 }}
            >
              <h1>Let's talk</h1>
              <p className="subtitle">Ask us about our services, products or book a slot for your pet grooming.</p>
              
              <div className="divider-contact"></div>
              
              <div className="wrap-contact-links">
                <a href="mailto:hi@petgrooming.com" className="link-contact w-inline-block">
                  <div className="circle-link-contact">
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa27213aceafcdedac5784_send-mail.svg" 
                      alt="" 
                      className="icon-contact-section"
                    />
                  </div>
                  <div className="right-side-contact-link">
                    <div className="text-contact-heading-option">Our email</div>
                    <p className="text-contact-detail">hi@petgrooming.com</p>
                  </div>
                </a>
                
                <a href="tel:+1600000000" className="link-contact w-inline-block">
                  <div className="circle-link-contact">
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2721efc2ea9ee11218d8_phone.svg" 
                      alt="" 
                      className="icon-contact-section"
                    />
                  </div>
                  <div className="right-side-contact-link">
                    <div className="text-contact-heading-option">Phone us</div>
                    <p className="text-contact-detail">+1 600 000 000</p>
                  </div>
                </a>
                
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="link-contact w-inline-block">
                  <div className="circle-link-contact">
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa272180f0169f8d896763_pin-alt.svg" 
                      alt="" 
                      className="icon-contact-section"
                    />
                  </div>
                  <div className="right-side-contact-link">
                    <div className="text-contact-heading-option">Find us</div>
                    <p className="text-contact-detail">Open Google Maps</p>
                  </div>
                </a>
              </div>
              
              <div className="divider-contact"></div>
              
              <div className="w-layout-grid socials-grid">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="link-social w-inline-block">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703569bf012ae61232a_instagram.svg" 
                    alt="" 
                    className="icon-social"
                  />
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="link-social w-inline-block">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703490b93bd21f0bf4d_youtube.svg" 
                    alt="" 
                    className="icon-social"
                  />
                </a>
                <a href="https://www.telegram.com" target="_blank" rel="noopener noreferrer" className="link-social w-inline-block">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa270329dfadef4afd4666_telegram.svg" 
                    alt="" 
                    className="icon-social"
                  />
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="link-social w-inline-block">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2703cd2d8ca31542c248_linkedin.svg" 
                    alt="" 
                    className="icon-social"
                  />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div 
              id="w-node-_390ca366-9656-be55-6f40-d59b29bd355c-45d93410" 
              ref={formSectionRef}
              data-w-id="390ca366-9656-be55-6f40-d59b29bd355c" 
              className="tile-contact-form" 
              style={{ opacity: 0 }}
            >
              <div className="form-block-contact w-form">
                {formStatus.submitted ? (
                  <div className="success-message w-form-done" style={{ display: 'block' }}>
                    <div>Thank you! Your submission has been received!</div>
                  </div>
                ) : formStatus.error ? (
                  <div className="w-form-fail" style={{ display: 'block' }}>
                    <div>Oops! Something went wrong while submitting the form.</div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="form-contact">
                    <div className="input-wrap">
                      <label htmlFor="Name" className="field-label">Name</label>
                      <input 
                        className="field-contact w-input" 
                        maxLength="256" 
                        name="Name" 
                        placeholder="Your name" 
                        type="text" 
                        id="Name" 
                        required
                      />
                    </div>
                    
                    <div className="input-wrap">
                      <label htmlFor="Email" className="field-label">Email</label>
                      <input 
                        className="field-contact w-input" 
                        maxLength="256" 
                        name="Email" 
                        placeholder="Email" 
                        type="email" 
                        id="Email" 
                        required
                      />
                    </div>
                    
                    <div className="input-wrap">
                      <label htmlFor="Message" className="field-label">Message</label>
                      <textarea 
                        id="Message" 
                        name="Message" 
                        maxLength="5000" 
                        placeholder="I want to collaborate..." 
                        className="field-contact text-area w-input"
                        rows="4"
                        required
                      ></textarea>
                    </div>
                    
                    <button type="submit" className="cta-main big w-button">
                      Submit
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <img 
          src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa4361b662efe5751039a0_Abstract%20Contact%20Left.svg" 
          loading="lazy" 
          alt="" 
          className="abstract-contact-left"
        />
      </section>

      {/* Gallery Section */}
      <section className="section background-two playground-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div 
            ref={galleryRef} 
            data-w-id="e59ef06c-e743-3485-3e87-0c2b63a2730b" 
            className="heading-center mg-bottom-72" 
            style={{ opacity: 0 }}
          >
            <div className="wrap-heading-top-text-center">
              <div className="top-text">location</div>
              <h2 className="no-margins">Explore our playground</h2>
            </div>
            <div className="body-big">Nam commodo suscipit quam. Nulla sit amet est.</div>
          </div>
        </div>

        <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27313" className="master-moving-gallery">
          <div 
            ref={movingGalleryRef}
            data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27314" 
            className="move-moving-gallery"
            style={{ transform: 'translate3d(0px, 0px, 0px)' }}
          >
            <div className="single-moving-gallery">
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
            </div>
            <div className="single-moving-gallery">
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
            </div>
            <div className="single-moving-gallery">
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
              <img 
                sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp 1306w" 
                alt="" 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp" 
                loading="eager" 
                className="image-moving-gallery"
              />
            </div>
          </div>
          
          <img 
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5538e24022952dbe6b906_Abstract%20Testimonials%20Slider.svg" 
            loading="lazy" 
            alt="" 
            className="abstract-moving-gallery"
          />
        </div>

        <div className="w-layout-blockcontainer main-container w-container">
          <div 
            ref={quoteRef} 
            className="master-big-quote" 
            style={{ opacity: 0 }}
          >
            <img 
              src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa3a653b706c60156c146d_Icon%20Quote.svg" 
              loading="lazy" 
              data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27324" 
              alt="" 
              className="icon-quote"
            />
            <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27325" className="text-big-quote">
              We are committed to providing top-notch grooming, using only pet-safe products, and maintaining a clean, calm environment.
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
                <Link to="/contact" className="cta-main w-inline-block w--current">
                  <div>contact us</div>
                  <ButtonArrow />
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

      {/* Team Section */}
      <section className="section moving-team-section-background">
        <div className="w-layout-blockcontainer main-container w-container">
          <div data-w-id="723f3c81-9306-d7a4-d9e1-3de82d670a21" className="heading-center moving-team-top">
            <div className="wrap-heading-top-text-center">
              <div className="top-text">about us</div>
              <h2 className="no-margins">Bunch of loving people with passion to pets</h2>
            </div>
            <div className="limit-440">
              <div className="body-big">Nam commodo suscipit quam. Nulla sit amet est. Aenean viverra rhoncus pede.</div>
            </div>
            <div className="flex-cta-center mg-top-8">
              <Link to="/about" className="cta-main w-inline-block">
                <div>about us</div>
                <ButtonArrow />
              </Link>
            </div>
          </div>
        </div>

        <div data-w-id="723f3c81-9306-d7a4-d9e1-3de82d670a2f" className="master-moving-team">
          <div 
            ref={movingTeamRef}
            className="move-moving-team"
            style={{ transform: 'translate3d(0px, 0px, 0px)' }}
          >
            {/* First row */}
            <div className="wrapper-moving-team w-dyn-list">
              <div role="list" className="list-moving-team w-dyn-items">
                {teamMembers.map(member => (
                  <div key={member.id} role="listitem" className="item-moving-team w-dyn-item">
                    <Link to={`/team/${member.slug}`} className="tile-moving-team w-inline-block">
                      <div className="wrap-image-moving-team">
                        <img 
                          loading="lazy" 
                          src={member.image} 
                          alt={member.name}
                          className="image-moving-team"
                          srcSet={member.id > 1 ? `${member.image.replace('.jpg', '-p-500.jpg')} 500w, ${member.image} 680w` : undefined}
                          sizes="(max-width: 479px) 86vw, (max-width: 767px) 290px, 340px"
                        />
                      </div>
                      <div className="bottom-moving-team">
                        <div>{member.name}</div>
                        <div>-</div>
                        <div>{member.role}</div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Duplicate rows for infinite scroll */}
            <div className="wrapper-moving-team w-dyn-list">
              <div role="list" className="list-moving-team w-dyn-items">
                {teamMembers.map(member => (
                  <div key={`dup1-${member.id}`} role="listitem" className="item-moving-team w-dyn-item">
                    <Link to={`/team/${member.slug}`} className="tile-moving-team w-inline-block">
                      <div className="wrap-image-moving-team">
                        <img 
                          loading="lazy" 
                          src={member.image} 
                          alt={member.name}
                          className="image-moving-team"
                          srcSet={member.id > 1 ? `${member.image.replace('.jpg', '-p-500.jpg')} 500w, ${member.image} 680w` : undefined}
                          sizes="(max-width: 479px) 86vw, (max-width: 767px) 290px, 340px"
                        />
                      </div>
                      <div className="bottom-moving-team">
                        <div>{member.name}</div>
                        <div>-</div>
                        <div>{member.role}</div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="wrapper-moving-team w-dyn-list">
              <div role="list" className="list-moving-team w-dyn-items">
                {teamMembers.map(member => (
                  <div key={`dup2-${member.id}`} role="listitem" className="item-moving-team w-dyn-item">
                    <Link to={`/team/${member.slug}`} className="tile-moving-team w-inline-block">
                      <div className="wrap-image-moving-team">
                        <img 
                          loading="lazy" 
                          src={member.image} 
                          alt={member.name}
                          className="image-moving-team"
                          srcSet={member.id > 1 ? `${member.image.replace('.jpg', '-p-500.jpg')} 500w, ${member.image} 680w` : undefined}
                          sizes="(max-width: 479px) 86vw, (max-width: 767px) 290px, 340px"
                        />
                      </div>
                      <div className="bottom-moving-team">
                        <div>{member.name}</div>
                        <div>-</div>
                        <div>{member.role}</div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-big-video">
        <div 
          data-poster-url="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-poster-00001.jpg" 
          data-video-urls="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4,https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm" 
          data-autoplay="true" 
          data-loop="true" 
          data-wf-ignore="true" 
          className="video w-background-video w-background-video-atom"
        >
          <video autoPlay loop muted playsInline data-wf-ignore="true" data-object-fit="cover">
            <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4" data-wf-ignore="true" />
            <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm" data-wf-ignore="true" />
          </video>
          
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="wrap-video-content">
              <div data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fc8" className="wrap-based-in white-text-wrap">
                <img 
                  loading="lazy" 
                  src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa1ca4db906988c9bae1bd_map-pin-white.svg" 
                  alt="" 
                  className="icon-based-in"
                />
                <div>offering services in California</div>
              </div>
              <h1 data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fcc" className="h1-video-section">Let's take care of your buddy</h1>
              <div data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fce" className="flex-cta-center mg-top-8">
                <Link to="/services" className="cta-main big w-inline-block">
                  <div>see all services</div>
                  <ButtonArrow />
                </Link>
              </div>
            </div>
          </div>
          <div className="overlay-video"></div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactPage;