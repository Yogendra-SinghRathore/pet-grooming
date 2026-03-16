// src/pages/ServiceDetailPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// All services data
const servicesData = {
  'full-grooming': {
    id: 1,
    title: 'Full grooming',
    description: 'A comprehensive service that includes a bath, haircut, nail trimming, ear cleaning, and brushing for a fresh, clean look, ensuring your pet feels their best.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'heart.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f0236c3e7ab64173072b_heart.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    backgroundColor: '#a6c1e7'
  },
  'bath-brush': {
    id: 2,
    title: 'Bath & Brush',
    description: 'A soothing bath with pet-friendly shampoo, followed by brushing to remove loose fur, prevent matting, and leave your pet looking refreshed.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'bath-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f0406d8d681f65c9f752_bath-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    backgroundColor: '#fdcb6e'
  },
  'nail-trimming': {
    id: 3,
    title: 'Nail Trimming',
    description: 'Quick and gentle nail clipping to keep your pet’s paws healthy, preventing overgrown nails from causing discomfort or issues walking.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'cut-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f3bdb185918e435bd622_cut-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    backgroundColor: '#ff6f61'
  },
  'teeth-brushing': {
    id: 4,
    title: 'Teeth Brushing',
    description: 'A thorough teeth cleaning with pet-safe toothpaste to maintain hygiene, reduce bad breath, and help prevent dental issues down the line.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'tooth-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f414efdfb829fb5fd1a8_tooth-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    backgroundColor: '#fdcb6e'
  },
  'de-shedding': {
    id: 5,
    title: 'De-shedding',
    description: 'Specialized grooming to reduce shedding and promote a smooth, healthy coat, perfect for pets with heavy fur or during shedding periods.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'dog-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f42ae6cc6a99643c02f1_dog-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    backgroundColor: '#ff6f61'
  },
  'puppys-first-groom': {
    id: 6,
    title: 'Puppy\'s First Groom',
    description: 'A gentle, stress-free introduction to grooming for puppies, including a light trim, bath, nail trimming, and extra care to ensure a positive experience.',
    longDescription: `
      <p>Our expert team provides a personalized and thorough approach to ensure every pet receives top-quality care and attention during their grooming experience. From the moment you walk through our doors, we focus on your pet’s comfort and well-being, utilizing safe, high-quality products and proven techniques tailored specifically to their unique needs. Whether your furry friend requires a standard treatment or a specialized option, we take the time to understand their individual personality and grooming requirements, ensuring that each session is uniquely suited to them.</p>
      <h2>Enjoyable and stress-free</h2>
      <p>We believe that grooming should be an enjoyable and stress-free experience for your pet. That’s why we create a calm, welcoming environment where your furry friend can relax and feel safe while we work our magic. Our groomers are trained not only in the latest grooming techniques but also in handling pets with care, patience, and gentleness. Each session is designed to be enjoyable, allowing your pet to leave with a shiny coat and a happy demeanor.</p>
      <h3>Great looks, healthy fur</h3>
      <p>Every visit leaves pets looking and feeling their absolute best, with long-lasting results that enhance their overall health, appearance, and happiness. We take pride in our meticulous attention to detail, ensuring that every aspect of the grooming process, from bathing and brushing to nail trimming and styling, is carried out with precision and care.</p>
      <blockquote>At Pet Grooming, we also believe in fostering open communication with pet owners, ensuring you are informed and confident in the grooming process.</blockquote>
      <p>Our dedicated team is always available to answer any questions or address any concerns you may have, making the experience as seamless and enjoyable as possible. We understand that your pet is a cherished member of your family, and we strive to treat them as such.</p>
      <p>We pride ourselves on building lasting relationships with both pets and their owners, creating a welcoming environment that fosters trust and satisfaction. With a commitment to excellence in every service we provide, we ensure that every pet leaves our salon not only looking fabulous but also feeling loved and cared for. Your pet deserves the best, and that’s exactly what we aim to deliver with every grooming session.</p>
    `,
    icon: 'paw-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f4584ea1055950bd3029_paw-solid.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    backgroundColor: '#a6c1e7'
  }
};

// Gallery images (same for all services based on the HTML)
const galleryImages = [
  {
    id: 1,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bfc12ceb1ffc4774_Service%20Gal%201-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bfc12ceb1ffc4774_Service%20Gal%201-min-p-500.jpg',
    alt: 'Service Gallery 1'
  },
  {
    id: 2,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff217a909f8c4c18a0e_Service%20Gal%202-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff217a909f8c4c18a0e_Service%20Gal%202-min-p-500.jpg',
    alt: 'Service Gallery 2'
  },
  {
    id: 3,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bf8de9c343228c61_Service%20Gal%203-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bf8de9c343228c61_Service%20Gal%203-min-p-500.jpg',
    alt: 'Service Gallery 3'
  },
  {
    id: 4,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2edcba58378c5151a_Service%20Gal%204-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2edcba58378c5151a_Service%20Gal%204-min-p-500.jpg',
    alt: 'Service Gallery 4'
  },
  {
    id: 5,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2ad08bc3b39f4b597_Service%20Gal%205-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2ad08bc3b39f4b597_Service%20Gal%205-min-p-500.jpg',
    alt: 'Service Gallery 5'
  },
  {
    id: 6,
    url: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bf8de9c343228c1d_Service%20Gal%206-min.jpg',
    thumbnail: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4eff2bf8de9c343228c1d_Service%20Gal%206-min-p-500.jpg',
    alt: 'Service Gallery 6'
  }
];

// Other services to show in the "More services" section
const otherServices = [
  {
    id: 1,
    title: 'Full grooming',
    description: 'A comprehensive service that includes a bath, haircut, nail trimming, ear cleaning, and brushing for a fresh, clean look, ensuring your pet feels their best.',
    icon: 'heart.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f0236c3e7ab64173072b_heart.svg',
    color: 'hsla(215.07692307692307, 57.52%, 77.84%, 1.00)',
    slug: 'full-grooming'
  },
  {
    id: 2,
    title: 'Bath & Brush',
    description: 'A soothing bath with pet-friendly shampoo, followed by brushing to remove loose fur, prevent matting, and leave your pet looking refreshed.',
    icon: 'bath-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f0406d8d681f65c9f752_bath-solid.svg',
    color: 'hsla(39.02097902097901, 97.28%, 71.18%, 1.00)',
    slug: 'bath-brush'
  },
  {
    id: 3,
    title: 'Nail Trimming',
    description: 'Quick and gentle nail clipping to keep your pet’s paws healthy, preventing overgrown nails from causing discomfort or issues walking.',
    icon: 'cut-solid.svg',
    iconUrl: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f3bdb185918e435bd622_cut-solid.svg',
    color: 'hsla(5.316455696202534, 100.00%, 69.02%, 1.00)',
    slug: 'nail-trimming'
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

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [openFaqs, setOpenFaqs] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const heroRef = useRef(null);
  const headingRef = useRef(null);

  const service = servicesData[slug];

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
    if (headingRef.current) observer.observe(headingRef.current);

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  if (!service) {
    return (
      <>
        <Navbar />
        <section className="section hero-service-template">
          <div className="w-layout-blockcontainer main-container w-container">
            <h1>Service not found</h1>
            <Link to="/services" className="cta-main big w-inline-block">
              <div>Back to services</div>
            </Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      {/* Service Detail Hero Section */}
      <section ref={heroRef} className="section hero-service-template" style={{ opacity: 0 }}>
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="w-layout-grid grid-hero-service-template">
            <div id="w-node-_562467a7-09d0-0327-f1b7-3ad7c78dd389-6d11fb0c" className="left-service-template">
              <div className="top-service-template">
                <div className="circle-service-template" style={{ backgroundColor: service.backgroundColor }}>
                  <img src={service.iconUrl} loading="lazy" alt="" className="icon-service-template" />
                </div>
                <h1>{service.title}</h1>
                <div className="subtitle">{service.description}</div>
              </div>
              
              <div className="divider-service-template"></div>
              
              <div 
                className="w-richtext"
                dangerouslySetInnerHTML={{ __html: service.longDescription }}
              />
            </div>
            
            <div id="w-node-_350c4d33-0b18-4743-d126-e1489c167952-6d11fb0c" className="right-service-template">
              <div className="sticky-service-template">
                <div className="text-style-h3">Get started today</div>
                <div>Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Duis arcu tortor, suscipit eget, imperdiet nec.</div>
                <div className="flex-cta-center mg-top-8">
                  <Link to="/pricing" className="cta-main big w-inline-block">
                    <div>see pricing</div>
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
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section background-two">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="heading-center mg-bottom-72">
            <div className="wrap-heading-top-text-center">
              <div className="top-text">gallery</div>
              <h2 className="no-margins">Bunch of happy buddies</h2>
            </div>
          </div>
          
          <div className="w-dyn-list">
            <div role="list" className="grid-service-gallery w-dyn-items">
              {galleryImages.map(image => (
                <div key={image.id} role="listitem" className="w-dyn-item w-dyn-repeater-item">
                  <button 
                    onClick={() => openLightbox(image)}
                    className="lightbox-service-gallery w-inline-block w-lightbox"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                  >
                    <img 
                      src={image.thumbnail} 
                      loading="lazy" 
                      alt={image.alt} 
                      sizes="(max-width: 479px) 93vw, (max-width: 767px) 45vw, 30vw" 
                      srcSet={`${image.thumbnail} 500w, ${image.url} 870w`} 
                      className="image-service-gallery"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More Services Section */}
      <section className="section">
        <div className="w-layout-blockcontainer main-container w-container">
          <div ref={headingRef} data-w-id="57f4cffc-85de-903b-3714-c44a1497b756" className="flex-heading-cta mg-bottom-80" style={{ opacity: 0 }}>
            <div className="wrap-heading-top-text-left center-tablet">
              <div className="top-text">services</div>
              <h2 className="no-margins">More services for you</h2>
            </div>
            <Link to="/services" className="cta-main w-inline-block">
              <div>see all</div>
              <div className="button-arrow w-embed">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          </div>
          
          <div className="w-dyn-list">
            <div role="list" className="grid-services-thirds w-dyn-items">
              {otherServices.map(service => (
                <div key={service.id} id="w-node-_9b47aab7-eef0-73d0-584f-9b57831c92f8-6d11fb0c" role="listitem" className="w-dyn-item">
                  <Link to={`/services/${service.slug}`} className="tile-service-thirds w-inline-block">
                    <div className="circle-service-tile" style={{ backgroundColor: service.color }}>
                      <img src={service.iconUrl} loading="lazy" alt="" className="icon-circle-icon" />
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

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="w-lightbox-backdrop" style={{ zIndex: 2000, opacity: 1, display: 'flex' }}>
          <div className="w-lightbox-container">
            <div className="w-lightbox-content">
              <div className="w-lightbox-view" style={{ opacity: 1 }}>
                <div className="w-lightbox-frame">
                  <img 
                    src={selectedImage.url} 
                    className="w-lightbox-img" 
                    alt={selectedImage.alt}
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              </div>
              <button 
                className="w-lightbox-control w-lightbox-close" 
                onClick={closeLightbox}
                aria-label="Close lightbox"
                style={{ cursor: 'pointer' }}
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ServiceDetailPage;