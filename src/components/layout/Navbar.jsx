// components/layout/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Handle window resize to close mobile menu
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991 && isMenuOpen) {
        setIsMenuOpen(false);
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Close menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  };

  // Toggle dropdown in mobile
  const toggleDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div 
      data-animation="default" 
      className="navbar w-nav" 
      data-easing2="ease-in" 
      data-easing="ease-out" 
      data-collapse="medium" 
      data-w-id="a6cd0d87-199f-747c-6d66-e001325e728e" 
      role="banner" 
      data-no-scroll="1" 
      data-duration="400"
    >
      <div className="nav-container">
        <button
          className={`menu-button w-nav-button ${isMenuOpen ? 'w--open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="menu"
          aria-controls="w-nav-overlay-0"
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
        >
          <img
            loading="lazy"
            src="https://cdn.prod.website-files.com/664e180b0893ddfb81e65fa6/664e180b0893ddfb81e65feb_Menu.svg"
            alt=""
            className="menu-hamburger-icon"
          />
          <img
            loading="lazy"
            src="https://cdn.prod.website-files.com/664e180b0893ddfb81e65fa6/664e180b0893ddfb81e65fd9_X%20(1).svg"
            alt=""
            className="menu-close-icon"
          />
        </button>

        {/* Desktop Navigation - hidden on mobile via CSS */}
        <nav 
          role="navigation" 
          className="nav-menu w-nav-menu"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
          >
            home
          </NavLink>
          
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
          >
            about
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
          >
            services
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
          >
            pricing
          </NavLink>

          <div
            data-delay="0"
            data-hover="true"
            className="dropdown w-dropdown"
            onMouseEnter={() => window.innerWidth > 991 && setIsDropdownOpen(true)}
            onMouseLeave={() => window.innerWidth > 991 && setIsDropdownOpen(false)}
          >
            <div 
              className="dropdown-toggle w-dropdown-toggle"
              id="w-dropdown-toggle-0"
              aria-controls="w-dropdown-list-0"
              aria-haspopup="menu"
              aria-expanded={isDropdownOpen}
              role="button"
              tabIndex="0"
            >
              <div className="text-dropdown">other</div>
            </div>
            <nav 
              className={`dropdown-list w-dropdown-list ${isDropdownOpen ? 'w--open' : ''}`}
              id="w-dropdown-list-0"
              aria-labelledby="w-dropdown-toggle-0"
            >
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "link-dropdown w-dropdown-link w--current" : "link-dropdown w-dropdown-link"
                }
                tabIndex="0"
              >
                contact
              </NavLink>
              <NavLink
                to="/team"
                className={({ isActive }) =>
                  isActive ? "link-dropdown w-dropdown-link w--current" : "link-dropdown w-dropdown-link"
                }
                tabIndex="0"
              >
                team
              </NavLink>
              <NavLink
                to="/legal"
                className={({ isActive }) =>
                  isActive ? "link-dropdown w-dropdown-link w--current" : "link-dropdown w-dropdown-link"
                }
                tabIndex="0"
              >
                legal
              </NavLink>
            </nav>
          </div>

          <div className="menu-cta-wrap mobile">
            <Link to="/contact" className="cta-main big w-inline-block">
              <div>Contact Us</div>
              <div className="button-arrow w-embed">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </nav>

        <div className="nav-mid">
          <div className="brand-menu-wrap">
            <Link to="/" className="brand-link w-nav-brand">
              <img
                loading="lazy"
                src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f518fe65054fd396f8158b_Pet%20Grooming%20Logo.svg"
                alt=""
                className="brand-navbar"
              />
            </Link>
          </div>
        </div>

        <div className="nav-right">
          <div className="menu-cta-wrap desktop">
            <Link to="/contact" className="cta-main nav-cta w-inline-block">
              <div>Contact Us</div>
              <div className="button-arrow w-embed">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div 
        className="w-nav-overlay" 
        data-wf-ignore="" 
        id="w-nav-overlay-0" 
        style={{ display: isMenuOpen ? 'block' : 'none', height: 'auto' }}
      >
        <nav 
          className="nav-menu w-nav-menu w--nav-link-open" 
          style={{ 
            transform: 'translateY(0px) translateX(0px)', 
            transition: 'transform 400ms ease', 
            display: 'block',
            flexDirection: 'column',
            alignItems: 'flex-start'
          }}
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
            onClick={handleLinkClick}
            style={{ display: 'block', width: '100%', textAlign: 'center' }}
          >
            home
          </NavLink>
          
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
            onClick={handleLinkClick}
            style={{ display: 'block', width: '100%', textAlign: 'center' }}
          >
            about
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
            onClick={handleLinkClick}
            style={{ display: 'block', width: '100%', textAlign: 'center' }}
          >
            services
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? "nav-link w-nav-link w--current" : "nav-link w-nav-link"
            }
            onClick={handleLinkClick}
            style={{ display: 'block', width: '100%', textAlign: 'center' }}
          >
            pricing
          </NavLink>

          <div
            data-delay="0"
            data-hover="false"
            className="dropdown w-dropdown"
            style={{ width: '100%' }}
          >
            <div 
              className="dropdown-toggle w-dropdown-toggle"
              onClick={toggleDropdown}
              role="button"
              tabIndex="0"
              aria-expanded={isDropdownOpen}
              style={{ width: '100%'}}
            >
              <div className="text-dropdown">other</div>
              <div className="w-icon-dropdown-toggle" style={{ position: 'relative', margin: '0' }}></div>
            </div>
            <nav 
              className={`dropdown-list w-dropdown-list ${isDropdownOpen ? 'w--open' : ''}`}
              style={{ 
                display: isDropdownOpen ? 'block' : 'none',
                position: 'static',
                backgroundColor: 'transparent',
                boxShadow: 'none',
                paddingLeft: '20px'
              }}
            >
              <NavLink
                to="/contact"
                className="link-dropdown w-dropdown-link"
                onClick={handleLinkClick}
                style={{ display: 'block', padding: '10px 0' }}
              >
                contact
              </NavLink>
              <NavLink
                to="/team"
                className="link-dropdown w-dropdown-link"
                onClick={handleLinkClick}
                style={{ display: 'block', padding: '10px 0' }}
              >
                team
              </NavLink>
              <NavLink
                to="/legal"
                className="link-dropdown w-dropdown-link"
                onClick={handleLinkClick}
                style={{ display: 'block', padding: '10px 0' }}
              >
                legal
              </NavLink>
            </nav>
          </div>

          <div className="menu-cta-wrap mobile" style={{ width: '100%', marginTop: '20px' }}>
            <Link to="/contact" className="cta-main big w-inline-block" onClick={handleLinkClick} style={{ width: '100%' }}>
              <div>Contact Us</div>
              <div className="button-arrow w-embed">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;