// src/pages/TeamPage.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const teamMembers = [
  {
    id: 1,
    name: 'Emma Reed',
    role: 'Founder',
    description: 'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Vestibulum turpis sem, aliquet eget, lobortis pellentesque.',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f5b2f0b05a65b766239e_Team%201-min.jpg',
    slug: 'emma-reed'
  },
  {
    id: 2,
    name: 'Lily Hart',
    role: 'Grooming Specialist',
    description: 'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Vestibulum turpis sem, aliquet eget, lobortis pellentesque.',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f69aa86af37b9d1a9573_Team%202-min.jpg',
    slug: 'lily-hart'
  },
  {
    id: 3,
    name: 'Jake Ford',
    role: 'Bath Expert',
    description: 'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Vestibulum turpis sem, aliquet eget, lobortis pellentesque.',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f6bdf0b05a65b7672ecb_Team%203-min.jpg',
    slug: 'jake-ford'
  },
  {
    id: 4,
    name: 'Mia Cole',
    role: 'De-shedding specialist',
    description: 'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Vestibulum turpis sem, aliquet eget, lobortis pellentesque.',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f6e4085fe41c356e0e76_Team%204-min.jpg',
    slug: 'mia-cole'
  },
  {
    id: 5,
    name: 'Ryan Hale',
    role: 'Nail Expert',
    description: 'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Vestibulum turpis sem, aliquet eget, lobortis pellentesque.',
    image: 'https://cdn.prod.website-files.com/66f4edb68fbc5fb41678d394/66f4f700fd63468ccbb4b4ea_Team%205-min.jpg',
    slug: 'ryan-hale'
  }
];

const TeamPage = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      
      {/* Team Hero Section */}
      <section ref={heroRef} className="section hero-teams" style={{ opacity: 0 }}>
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="title-wrap-team">
            <h1>Meet the team</h1>
            <div className="subtitle">Proin faucibus arcu quis ante. Vivamus aliquet elit ac nisl.</div>
          </div>
          
          <div className="list-wrapper-team-big w-dyn-list">
            <div role="list" className="list-team-wide w-dyn-items">
              {teamMembers.map(member => (
                <div key={member.id} role="listitem" className="w-dyn-item">
                  <Link to={`/team/${member.slug}`} className="tile-team-wide w-inline-block">
                    <img 
                      src={member.image} 
                      loading="lazy" 
                      alt={member.name} 
                      className="image-team-wide"
                      srcSet={member.image.includes('Team%202') || member.image.includes('Team%203') || member.image.includes('Team%204') || member.image.includes('Team%205') 
                        ? `${member.image.replace('.jpg', '-p-500.jpg')} 500w, ${member.image} 680w` 
                        : undefined
                      }
                      sizes="(max-width: 479px) 74vw, (max-width: 767px) 340px, 34vw"
                    />
                    <div className="right-team-wide">
                      <div className="text-style-h3">{member.name}</div>
                      <div className="body-big">{member.description}</div>
                      <div className="text-read-more-team-big">Read more</div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <img 
          src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa54ce9e6470e9caa997db_Abstract%20Hero%20General%20Left.svg" 
          loading="lazy" 
          alt="" 
          className="abstract-hero-general-left"
        />
        <img 
          src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa54ce3725adb9693a8e35_Abstract%20Hero%20General%20Right.svg" 
          loading="lazy" 
          alt="" 
          className="abstract-hero-general-right"
        />
      </section>

      <Footer />
    </>
  );
};

export default TeamPage;