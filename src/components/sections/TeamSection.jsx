// src/components/sections/TeamSection.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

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

const TeamSection = () => {
  const headingRef = useRef(null);
  const movingRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      },
      { threshold: 0.1 }
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    // Infinite scroll animation
    let position = 0;
    const scrollSpeed = 0.5;
    
    const animate = () => {
      if (movingRef.current) {
        position -= scrollSpeed;
        
        // Reset position when we've scrolled the width of one set
        const firstRowWidth = movingRef.current.children[0]?.offsetWidth || 0;
        const gap = 24; // grid gap from CSS
        const totalWidth = (firstRowWidth + gap) * teamMembers.length;
        
        if (Math.abs(position) >= totalWidth) {
          position = 0;
        }
        
        movingRef.current.style.transform = `translate3d(${position}px, 0, 0)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      observer.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <section className="section moving-team-section">
      <div className="w-layout-blockcontainer main-container w-container">
        <div 
          ref={headingRef} 
          data-w-id="768591ee-00da-2987-da37-4e198234e887" 
          className="heading-center moving-team-top" 
          style={{ opacity: 0 }}
        >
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

      <div 
        ref={movingRef} 
        data-w-id="c7bd43ba-e771-e02d-574c-0e3e2c328caf" 
        className="master-moving-team"
      >
        <div className="move-moving-team">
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

          {/* Duplicate rows for infinite scroll effect */}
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
  );
};

export default TeamSection;