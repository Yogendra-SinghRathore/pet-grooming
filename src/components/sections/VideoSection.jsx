// src/components/sections/VideoSection.jsx
import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

const VideoSection = () => {
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const ctaRef = useRef(null);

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

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }
    if (titleRef.current) {
      observer.observe(titleRef.current);
    }
    if (ctaRef.current) {
      observer.observe(ctaRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-big-video">
      <div 
        data-poster-url="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-poster-00001.jpg"
        data-video-urls="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4,https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm"
        data-autoplay="true"
        data-loop="true"
        data-wf-ignore="true"
        className="video w-background-video w-background-video-atom"
      >
        <video
          ref={videoRef}
          id="d5d13624-f0a5-a889-84c0-b6767e831fc5-video"
          autoPlay
          loop
          muted
          playsInline
          style={{ backgroundImage: "url('https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-poster-00001.jpg')" }}
          data-wf-ignore="true"
          data-object-fit="cover"
        >
          <source
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.mp4"
            data-wf-ignore="true"
          />
          <source
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7%2F66fa1c5edb906988c9baad9d_1106011_1080p_Two_1280x720-transcode.webm"
            data-wf-ignore="true"
          />
        </video>

        <div className="w-layout-blockcontainer main-container w-container">
          <div className="wrap-video-content">
            <div 
              ref={contentRef}
              data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fc8"
              className="wrap-based-in white-text-wrap"
              style={{ opacity: 0 }}
            >
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa1ca4db906988c9bae1bd_map-pin-white.svg"
                alt=""
                className="icon-based-in"
              />
              <div>offering services in California</div>
            </div>
            
            <h1 
              ref={titleRef}
              data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fcc"
              className="h1-video-section"
              style={{ opacity: 0 }}
            >
              Let's take care of your buddy
            </h1>
            
            <div 
              ref={ctaRef}
              data-w-id="d5d13624-f0a5-a889-84c0-b6767e831fce"
              className="flex-cta-center mg-top-8"
              style={{ opacity: 0 }}
            >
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
  );
};

export default VideoSection;