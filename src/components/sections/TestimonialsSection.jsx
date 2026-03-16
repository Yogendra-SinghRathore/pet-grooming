// src/components/sections/TestimonialsSection.jsx
import React, { useState, useRef, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    text: "I've been bringing my dog here for over a year, and I couldn't be happier! The team is so patient and loving, and my pup always comes home looking and feeling fantastic. They truly care about the pets they groom and it shows in their work.",
    name: "Sarah M.",
    pet: "Golden Retriever Owner",
    image: "https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f552e8628aa2c0edf08878_Testimonial%201.webp",
    imageUrl: "https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f552e8628aa2c0edf08878_Testimonial%201.webp"
  },
  {
    id: 2,
    text: "My cat is very shy, but the staff made her feel so comfortable. I was worried about how she'd handle her first grooming session, but she came home calm and looking amazing! I'll definitely be back.",
    name: "Sarah M.",
    pet: "Golden Retriever Owner",
    image: "https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f552e8558bc8b45804869f_Testimonial%202.webp",
    imageUrl: "https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f552e8558bc8b45804869f_Testimonial%202.webp"
  }
];

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      },
      { threshold: 0.1 }
    );

    if (slideRef.current) {
      observer.observe(slideRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="section background-two testimonials-slider-section">
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="heading-left mg-bottom-64 center-tablet">
          <div className="wrap-heading-top-text-left center-tablet">
            <div className="top-text">testimonials</div>
            <h2 className="no-margins">Don't just take our word for it</h2>
          </div>
        </div>

        <div className="wrap-testimonials-slider">
          <div 
            ref={sliderRef}
            data-delay="4000" 
            data-animation="cross" 
            className="slider-testimonials w-slider" 
            data-autoplay="false" 
            data-easing="ease-in-out" 
            data-hide-arrows="false" 
            data-disable-swipe="false" 
            data-autoplay-limit="0" 
            data-nav-spacing="3" 
            data-duration="500" 
            data-infinite="true"
          >
            <div className="mask-full w-slider-mask">
              <div className="testimonial-slide w-slide">
                <div 
                  ref={slideRef} 
                  data-w-id="cf0b2725-7564-1459-47df-8c67c80be3b8"
                  className="grid-testimonials" 
                  style={{ opacity: 0 }}
                >
                  <div className="image-wrap-testimonials">
                    <img
                      sizes="(max-width: 767px) 56vw, (max-width: 991px) 46vw, 411px"
                      srcSet={`${testimonials[currentSlide].image.replace('.webp', '-p-500.webp')} 500w, ${testimonials[currentSlide].image.replace('.webp', '-p-800.webp')} 800w, ${testimonials[currentSlide].image} 870w`}
                      alt=""
                      src={testimonials[currentSlide].image}
                      loading="lazy"
                      className="image-testimonials"
                    />
                  </div>
                  <div className="block-testimonial">
                    <div className="text-testimonials">{testimonials[currentSlide].text}</div>
                    <div className="wrap-testimonial-name">
                      <div>{testimonials[currentSlide].name}</div>
                      <div>{testimonials[currentSlide].pet}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Second slide (hidden, controlled by slider) */}
              <div className="testimonial-slide w-slide">
                <div className="grid-testimonials">
                  <div className="image-wrap-testimonials">
                    <img
                      sizes="(max-width: 767px) 56vw, (max-width: 991px) 46vw, 411px"
                      srcSet={`${testimonials[1].image.replace('.webp', '-p-500.webp')} 500w, ${testimonials[1].image.replace('.webp', '-p-800.webp')} 800w, ${testimonials[1].image} 870w`}
                      alt=""
                      src={testimonials[1].image}
                      loading="lazy"
                      className="image-testimonials"
                    />
                  </div>
                  <div className="block-testimonial">
                    <div className="text-testimonials">{testimonials[1].text}</div>
                    <div className="wrap-testimonial-name">
                      <div>{testimonials[1].name}</div>
                      <div>{testimonials[1].pet}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="carousel-button testimonial-left w-slider-arrow-left" onClick={prevSlide}>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5529ffb62cf1f0c7683c0_Left.svg"
                alt="Previous"
                className="icon-slider"
              />
            </button>

            <button className="carousel-button testimonial-right w-slider-arrow-right" onClick={nextSlide}>
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5529ea9d86c8a4acc2300_Right.svg"
                alt="Next"
                className="icon-slider"
              />
            </button>

            <div className="slide-nav-hidden w-slider-nav w-round w-num"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;