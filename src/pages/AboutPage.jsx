// src/pages/AboutPage.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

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

const AboutPage = () => {
  const heroRef = useRef(null);
  const numberRefs = useRef([]);
  const valuesRef = useRef(null);
  const [openFaqs, setOpenFaqs] = React.useState({});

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

    if (heroRef.current) observer.observe(heroRef.current);
    
    numberRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    if (valuesRef.current) observer.observe(valuesRef.current);

    // Infinite scroll animation for moving team
    let animationFrame;
    let position = 0;
    const movingRef = document.querySelector('.move-moving-team');
    
    const animate = () => {
      if (movingRef) {
        position -= 0.5;
        movingRef.style.transform = `translate3d(${position}px, 0, 0)`;
        
        if (Math.abs(position) >= movingRef.children[0]?.offsetWidth + 24) {
          position = 0;
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section ref={heroRef} data-w-id="9f26ab9f-a029-2469-41bc-425dd9fdbd14" className="section hero-about" style={{ opacity: 0 }}>
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="title-wrap-about">
            <div className="wrap-based-in">
              <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2d61689716374a16b34b_iconbasedin.svg" loading="lazy" alt="" className="icon-based-in" />
              <div>offering services in California</div>
            </div>
            <h1>Caring for Your Pets, One Groom at a Time.</h1>
            <div className="subtitle">Expert care, comfort, and style for your furry companions.</div>
          </div>
          
          <div className="relative-gallery-about">
            <div className="w-layout-grid grid-gallery-about">
              <img 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcdefc2ea9ee11a8505_About%20Hero%201.webp" 
                loading="lazy" 
                id="w-node-db0b96b9-f471-5128-624c-f7daaf34bfa2-695759c3" 
                sizes="(max-width: 479px) 93vw, (max-width: 925px) 94vw, 870px" 
                alt="" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcdefc2ea9ee11a8505_About%20Hero%201-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcdefc2ea9ee11a8505_About%20Hero%201-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcdefc2ea9ee11a8505_About%20Hero%201.webp 870w" 
                className="image-about-hero"
              />
              
              <div data-poster-url="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa30367cbb9e3d2d2b0935_4057322-hd_1080_2048_25fps-poster-00001.jpg" 
                data-video-urls="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa30367cbb9e3d2d2b0935_4057322-hd_1080_2048_25fps-transcode.mp4,https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa30367cbb9e3d2d2b0935_4057322-hd_1080_2048_25fps-transcode.webm" 
                data-autoplay="true" 
                data-loop="true" 
                data-wf-ignore="true" 
                id="w-node-_9d4820ad-292e-890a-4e1b-e1743e7ed710-695759c3" 
                className="video-about-hero w-background-video w-background-video-atom"
              >
                <video autoPlay loop muted playsInline data-wf-ignore="true" data-object-fit="cover">
                  <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa30367cbb9e3d2d2b0935_4057322-hd_1080_2048_25fps-transcode.mp4" data-wf-ignore="true" />
                  <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa30367cbb9e3d2d2b0935_4057322-hd_1080_2048_25fps-transcode.webm" data-wf-ignore="true" />
                </video>
              </div>
              
              <img 
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcd2ffcafcbe4713d1e_About%20Hero%202.webp" 
                loading="lazy" 
                id="w-node-_6214a776-056e-6d41-f54b-98a3d4ca74df-695759c3" 
                sizes="(max-width: 479px) 93vw, (max-width: 925px) 94vw, 870px" 
                alt="" 
                srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcd2ffcafcbe4713d1e_About%20Hero%202-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcd2ffcafcbe4713d1e_About%20Hero%202-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa2fcd2ffcafcbe4713d1e_About%20Hero%202.webp 870w" 
                className="image-about-hero"
              />
            </div>
            <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa311429dfadef4a071284_Abstract%20Hero%20About%20Left.svg" loading="lazy" alt="" className="abstract-hero-about-left" />
          </div>

          <div className="w-layout-grid grid-numbers-thirds">
            <div 
              ref={el => numberRefs.current[0] = el}
              id="w-node-ac428391-59d5-d417-62b4-064b3cb674b7-695759c3" 
              data-w-id="ac428391-59d5-d417-62b4-064b3cb674b7" 
              className="wrap-number"
            >
              <div className="text-big-number">10</div>
              <div className="bottom-number-thirds">
                <div className="text-sub-number">years of experience</div>
                <div className="text-subnumber-small">and more to come</div>
              </div>
            </div>
            
            <div 
              ref={el => numberRefs.current[1] = el}
              id="w-node-ac428391-59d5-d417-62b4-064b3cb674bf-695759c3" 
              data-w-id="ac428391-59d5-d417-62b4-064b3cb674bf" 
              className="wrap-number"
            >
              <div className="text-big-number">100%</div>
              <div className="bottom-number-thirds">
                <div className="text-sub-number">success rate</div>
                <div className="text-subnumber-small">with outstanding quality</div>
              </div>
            </div>
            
            <div 
              ref={el => numberRefs.current[2] = el}
              id="w-node-ac428391-59d5-d417-62b4-064b3cb674c7-695759c3" 
              data-w-id="ac428391-59d5-d417-62b4-064b3cb674c7" 
              className="wrap-number"
            >
              <div className="text-big-number">3</div>
              <div className="bottom-number-thirds">
                <div className="text-sub-number">states operated</div>
                <div className="text-subnumber-small">Washington, California, New York</div>
              </div>
            </div>
          </div>
        </div>
        <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa30f1cd2d8ca3154c5dc3_Abstract%20Hero%20About.svg" loading="lazy" alt="" className="abstract-hero-about-right" />
      </section>

      {/* Story Section */}
      <section className="section">
        <div className="w-layout-blockcontainer container-medium w-container">
          <div className="master-short-story">
            <div className="wrap-heading-top-text-left">
              <div className="top-text">our story</div>
              <h2 className="no-margins">We started Pet Grooming from passion to four-legged friends.</h2>
            </div>
            <div className="w-richtext">
              <p>At Pet Grooming, our journey began with a simple love for pets and a passion for their well-being. Founded in [Year], we set out with one goal in mind: to create a grooming experience where every pet feels cared for, comfortable, and cherished.</p>
              <p>‍</p>
              <p>What started as a small, home-based grooming service has blossomed into a full-fledged business, proudly serving our community and its furry friends. We believe that grooming is not just about keeping pets looking their best—it's about ensuring they feel their best, too. From the very beginning, we knew that each pet deserved personalized care, which is why we've built our reputation on trust, compassion, and expertise.</p>
              <p>‍</p>
              <p>As pet owners ourselves, we understand how important it is to leave your pet in loving hands.</p>
              <blockquote>That's why we treat every pet that walks through our doors as if they were our own.</blockquote>
              <p>Whether it's a simple bath or a full grooming session, we strive to make each visit a positive, stress-free experience that both pets and their owners can look forward to.</p>
              <p>‍</p>
              <p>Over the years, we've expanded our services, honed our skills, and formed lasting relationships with the pets we groom and the people who love them. We are committed to providing top-notch grooming, using only pet-safe products, and maintaining a clean, calm environment.</p>
            </div>
            <div className="master-owner-details">
              <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa32532ce68041b46732ff_Owner.webp" loading="lazy" alt="" className="image-owner-details" />
              <div className="right-owner-details">
                <div className="name-owner-details">Jessie Smith</div>
                <div className="subname-owner-details">founders of Pet Grooming</div>
              </div>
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
              <Link to="/about" className="cta-main w-inline-block w--current">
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
        </div>

        <div data-w-id="723f3c81-9306-d7a4-d9e1-3de82d670a2f" className="master-moving-team">
          <div className="move-moving-team">
            {/* First row */}
            <div className="wrapper-moving-team w-dyn-list">
              <div role="list" className="list-moving-team w-dyn-items">
                {teamMembers.map(member => (
                  <div key={member.id} role="listitem" className="item-moving-team w-dyn-item">
                    <Link to={`/team/${member.slug}`} className="tile-moving-team w-inline-block">
                      <div className="wrap-image-moving-team">
                        <img loading="lazy" src={member.image} alt="" className="image-moving-team" />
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
                        <img loading="lazy" src={member.image} alt="" className="image-moving-team" />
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
                        <img loading="lazy" src={member.image} alt="" className="image-moving-team" />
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

      {/* Values Section */}
      <section className="section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-values-halves">
            <div id="w-node-a981a579-9049-442b-e453-13b1f3389e24-695759c3" className="master-left-values-halves">
              <div ref={valuesRef} data-w-id="01818bfa-83d9-f68d-6d9b-a6213ccb1a04" className="sticky-values-halves" style={{ opacity: 0 }}>
                <div className="wrap-heading-top-text-left center-landscape">
                  <div className="top-text">why us</div>
                  <h2 className="no-margins">Why choose Pet Grooming services?</h2>
                </div>
                <div className="body-big">Nam commodo suscipit quam. Nulla sit amet est. Aenean viverra rhoncus pede.</div>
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
            </div>

            <div id="w-node-_4eeb0ce0-0575-b65d-a402-fe81f7a06fec-695759c3" className="right-values-halves">
              <div className="tile-value">
                <div className="circle-value-halve">
                  <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa34486b6fd608f792e1be_certificate-solid.svg" loading="lazy" alt="" className="icon-value-halve" />
                </div>
                <h3 className="no-margins">Certified groomers</h3>
                <div>Fusce a quam. Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. Nam eget dui. Phasellus nec sem in justo pellentesque facilisis. Suspendisse eu ligula.</div>
              </div>
              
              <div className="tile-value">
                <div className="circle-value-halve yellow-circle">
                  <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa3448201adf0c95ae2696_bath-solid.svg" loading="lazy" alt="" className="icon-value-halve" />
                </div>
                <h3 className="no-margins">Certified groomers</h3>
                <div>Fusce a quam. Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. Nam eget dui. Phasellus nec sem in justo pellentesque facilisis. Suspendisse eu ligula.</div>
              </div>
              
              <div className="tile-value">
                <div className="circle-value-halve red-circle">
                  <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa3448569bf012ae6db072_heart.svg" loading="lazy" alt="" className="icon-value-halve" />
                </div>
                <h3 className="no-margins">Relaxing and safe environment</h3>
                <div>Fusce a quam. Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. Nam eget dui. Phasellus nec sem in justo pellentesque facilisis. Suspendisse eu ligula.</div>
              </div>
              
              <div className="tile-value">
                <div className="circle-value-halve">
                  <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa3448a52d60f43f184901_dog-solid.svg" loading="lazy" alt="" className="icon-value-halve" />
                </div>
                <h3 className="no-margins">For every pet</h3>
                <div>Fusce a quam. Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi. Nam eget dui. Phasellus nec sem in justo pellentesque facilisis. Suspendisse eu ligula.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section background-two playground-section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a2730b" className="heading-center mg-bottom-72">
            <div className="wrap-heading-top-text-center">
              <div className="top-text">location</div>
              <h2 className="no-margins">Explore our playground</h2>
            </div>
            <div className="body-big">Nam commodo suscipit quam. Nulla sit amet est.</div>
          </div>
        </div>

        <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27313" className="master-moving-gallery">
          <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27314" className="move-moving-gallery">
            <div className="single-moving-gallery">
              <img sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp 1306w" alt="" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39baccb648cd29320b9b_Moving%20Gallery%201.webp" loading="eager" className="image-moving-gallery" />
              <img sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp 1306w" alt="" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39bab662efe575074d02_Moving%20Gallery%202.webp" loading="eager" className="image-moving-gallery" />
              <img sizes="(max-width: 479px) 240px, (max-width: 991px) 320px, 654px" srcSet="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-500.webp 500w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-800.webp 800w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203-p-1080.webp 1080w, https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp 1306w" alt="" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa39badbee463c9fef1f6d_Moving%20Gallery%203.webp" loading="eager" className="image-moving-gallery" />
            </div>
          </div>
          <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5538e24022952dbe6b906_Abstract%20Testimonials%20Slider.svg" loading="lazy" alt="" className="abstract-moving-gallery" />
        </div>

        <div className="w-layout-blockcontainer main-container w-container">
          <div className="master-big-quote">
            <img src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa3a653b706c60156c146d_Icon%20Quote.svg" loading="lazy" data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27324" alt="" className="icon-quote" />
            <div data-w-id="e59ef06c-e743-3485-3e87-0c2b63a27325" className="text-big-quote">We are committed to providing top-notch grooming, using only pet-safe products, and maintaining a clean, calm environment.</div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-big-video">
        <div data-poster-url="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-poster-00001.jpg" data-video-urls="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4,https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm" data-autoplay="true" data-loop="true" data-wf-ignore="true" className="video w-background-video w-background-video-atom">
          <video autoPlay loop muted playsInline data-wf-ignore="true" data-object-fit="cover">
            <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4" data-wf-ignore="true" />
            <source src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm" data-wf-ignore="true" />
          </video>
          <div className="w-layout-blockcontainer main-container w-container">
            <div className="wrap-video-content">
              <div data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fc8" className="wrap-based-in white-text-wrap">
                <img loading="lazy" src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa1ca4db906988c9bae1bd_map-pin-white.svg" alt="" className="icon-based-in" />
                <div>offering services in California</div>
              </div>
              <h1 data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fcc" className="h1-video-section">Let's take care of your buddy</h1>
              <div data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fce" className="flex-cta-center mg-top-8">
                <Link to="/services" className="cta-main big w-inline-block">
                  <div>see all services</div>
                  <div className="button-arrow w-embed">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="overlay-video"></div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-faq-halves">
            <div id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db8694-f5db8691" data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db8694" className="left-faq-halves">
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

            <div id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db86a1-f5db8691" data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db86a1" className="master-expandable-halves">
              {faqs.map(faq => (
                <div key={faq.id} className="expandable-single-faq" onClick={() => toggleFaq(faq.id)}>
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

export default AboutPage;