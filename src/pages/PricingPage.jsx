// src/pages/PricingPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const pricingPlans = [
  {
    id: 1,
    name: 'Basic grooming',
    price: '$ 150.00 USD',
    description: 'Pets needing regular maintenance with no major grooming requirements.',
    features: [
      'relaxing bath',
      'brushing',
      'ear cleaning',
      'nail trimming'
    ],
    color: '#a6c1e7',
    textColor: '#1b3b6b',
    buttonColor: 'blue',
    slug: 'basic-grooming'
  },
  {
    id: 2,
    name: 'Standard grooming',
    price: '$ 250.00 USD',
    description: 'Pets that need a full grooming session including a fresh haircut.',
    features: [
      'same as basic+',
      'haircut',
      'teeth brushing',
      'basic medical check'
    ],
    color: '#fdcb6e',
    textColor: '#3f2e1f',
    buttonColor: 'yellow',
    slug: 'standard-grooming'
  },
  {
    id: 3,
    name: 'Pro grooming',
    price: '$ 400.00 USD',
    description: 'Pets requiring extra attention to their coat, teeth, and skin care.',
    features: [
      'same as standard +',
      'de-shedding',
      'coat whitening',
      'extra medical check'
    ],
    color: '#ff6f61',
    textColor: '#fcf8f1',
    buttonColor: 'red',
    slug: 'pro-grooming'
  }
];

const comparisonData = {
  basic: {
    bath: {
      shampoo: true,
      flea: false,
      blowDry: false
    },
    trimming: {
      nailClipping: true,
      earCleaning: false,
      sanitaryTrim: false
    },
    extras: {
      teethBrushing: false,
      pawMassage: false
    }
  },
  standard: {
    bath: {
      shampoo: true,
      flea: true,
      blowDry: false
    },
    trimming: {
      nailClipping: true,
      earCleaning: true,
      sanitaryTrim: false
    },
    extras: {
      teethBrushing: true,
      pawMassage: false
    }
  },
  pro: {
    bath: {
      shampoo: true,
      flea: true,
      blowDry: true
    },
    trimming: {
      nailClipping: true,
      earCleaning: true,
      sanitaryTrim: true
    },
    extras: {
      teethBrushing: true,
      pawMassage: true
    }
  }
};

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

const PricingPage = () => {
  const [openFaqs, setOpenFaqs] = useState({});
  const heroRef = useRef(null);
  const comparisonRef = useRef(null);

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

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
    if (comparisonRef.current) {
      observer.observe(comparisonRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getButtonClass = (type) => {
    switch(type) {
      case 'blue':
        return 'cta-main big blue';
      case 'red':
        return 'cta-main big red';
      default:
        return 'cta-main big';
    }
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Pricing Section */}
      <section ref={heroRef} className="section hero-pricing" style={{ opacity: 0 }}>
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="title-wrap-pricing">
            <h1>Our packages</h1>
            <div className="subtitle">Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero.</div>
          </div>
          
          <div className="w-dyn-list">
            <div role="list" className="grid-pricing-thirds w-dyn-items">
              {pricingPlans.map(plan => (
                <div key={plan.id} role="listitem" className="w-dyn-item">
                  <div className="tile-pricing">
                    <div 
                      className="tag-pricing red-tag" 
                      style={{ 
                        color: plan.textColor, 
                        backgroundColor: plan.color 
                      }}
                    >
                      <div>{plan.price}</div>
                    </div>
                    
                    <div className="top-pricing-tile">
                      <div className="text-style-h3">{plan.name}</div>
                      <div>{plan.description}</div>
                    </div>
                    
                    <div className="divider-pricing"></div>
                    
                    <div className="list-checks-pricing">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="single-checklist-pricing">
                          <img 
                            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f55506a270e3ee31fc13b2_check-solid.svg" 
                            loading="lazy" 
                            alt="" 
                            className="icon-check-pricing"
                          />
                          <div>{feature}</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex-cta-pricing">
                      <Link 
                        to={`/product/${plan.slug}`} 
                        className={getButtonClass(plan.buttonColor)}
                        style={{ 
                          color: plan.textColor, 
                          backgroundColor: plan.color 
                        }}
                      >
                        <div>get started</div>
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

      {/* Comparison Table Section */}
      <section className="section background-two-comparison-table">
        <div className="w-layout-blockcontainer main-container w-container">
          <div className="heading-left mg-bottom-64 center-tablet">
            <h2 className="no-margins">Compare the plans</h2>
          </div>
          
          <div ref={comparisonRef} data-w-id="19ba5799-9dfa-66f5-cde2-35127c54adf4" className="master-comparison">
            <div className="w-layout-grid grid-comparison">
              {/* First Column - Feature Names */}
              <div id="w-node-_19ba5799-9dfa-66f5-cde2-35127c54adf6-7c54adef" className="column-pricing first-column">
                <div id="w-node-_19ba5799-9dfa-66f5-cde2-35127c54adf7-7c54adef" className="cell-top top-left"></div>
                
                <div className="cell left title">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa65cde88ab0c7b9f81f05_Bath.svg" 
                    alt=""
                  />
                  <div>Bath & brush</div>
                </div>
                <div className="cell left">
                  <div>Shampoo & Conditioner</div>
                </div>
                <div className="cell left">
                  <div>Flea Treatment</div>
                </div>
                <div className="cell left">
                  <div>Blow Dry</div>
                </div>
                
                <div className="cell left title">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa65cd27c00e4c9c0a3183_Trimming.svg" 
                    alt=""
                  />
                  <div>Trimming</div>
                </div>
                <div className="cell left">
                  <div>Nail Clipping</div>
                </div>
                <div className="cell left">
                  <div>Ear Cleaning</div>
                </div>
                <div className="cell left">
                  <div>Sanitary Trim</div>
                </div>
                
                <div className="cell left title">
                  <img 
                    loading="lazy" 
                    src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa65cd81b1f7268c9d3fdc_Extras.svg" 
                    alt=""
                  />
                  <div>Extras</div>
                </div>
                <div className="cell left">
                  <div>Teeth Brushing</div>
                </div>
                <div className="cell left">
                  <div>Paw Massage</div>
                </div>
              </div>

              {/* Basic Plan Column */}
              <div id="w-node-_19ba5799-9dfa-66f5-cde2-35127c54ae1c-7c54adef" className="column-pricing">
                <div className="cell-top first-cell-top">
                  <h3 className="no-margins">Basic</h3>
                  <div className="price-cell">$150</div>
                  <Link to="/product/basic-grooming" className="cta-main blue w-inline-block">
                    <div>get started</div>
                    <div className="button-arrow w-embed">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </Link>
                </div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.basic.bath.shampoo && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ecd2d8ca31580d4da_Check%20Blue.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Shampoo & Conditioner</div>
                </div>
                <div className="cell empty"></div>
                <div className="cell empty"></div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.basic.trimming.nailClipping && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ecd2d8ca31580d4da_Check%20Blue.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Nail Clipping</div>
                </div>
                <div className="cell empty"></div>
                <div className="cell"></div>
                
                <div className="cell title"></div>
                
                <div className="cell empty"></div>
                <div className="cell empty"></div>
              </div>

              {/* Standard Plan Column */}
              <div id="w-node-_19ba5799-9dfa-66f5-cde2-35127c54ae37-7c54adef" className="column-pricing">
                <div className="cell-top">
                  <h3 className="no-margins">Standard</h3>
                  <div className="price-cell">$250</div>
                  <Link to="/product/standard-grooming" className="cta-main w-inline-block">
                    <div>get started</div>
                    <div className="button-arrow w-embed">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </Link>
                </div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.standard.bath.shampoo && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659fdbee463c9f1c8c61_Check%20Yellow.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Shampoo & Conditioner</div>
                </div>
                <div className="cell">
                  {comparisonData.standard.bath.flea && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659fdbee463c9f1c8c61_Check%20Yellow.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Flea Treatment</div>
                </div>
                <div className="cell empty"></div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.standard.trimming.nailClipping && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659fdbee463c9f1c8c61_Check%20Yellow.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Nail Clipping</div>
                </div>
                <div className="cell">
                  {comparisonData.standard.trimming.earCleaning && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659fdbee463c9f1c8c61_Check%20Yellow.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Ear Cleaning</div>
                </div>
                <div className="cell"></div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.standard.extras.teethBrushing && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659fdbee463c9f1c8c61_Check%20Yellow.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Teeth Brushing</div>
                </div>
                <div className="cell empty"></div>
              </div>

              {/* Pro Plan Column */}
              <div id="w-node-_19ba5799-9dfa-66f5-cde2-35127c54ae5b-7c54adef" className="column-pricing">
                <div className="cell-top top-right">
                  <h3 className="no-margins">Pro</h3>
                  <div className="price-cell">$450</div>
                  <Link to="/product/pro-grooming" className="cta-main red w-inline-block">
                    <div>get started</div>
                    <div className="button-arrow w-embed">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </Link>
                </div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.pro.bath.shampoo && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Shampoo & Conditioner</div>
                </div>
                <div className="cell">
                  {comparisonData.pro.bath.flea && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Flea Treatment</div>
                </div>
                <div className="cell">
                  {comparisonData.pro.bath.blowDry && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Blow Dry</div>
                </div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.pro.trimming.nailClipping && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Nail Clipping</div>
                </div>
                <div className="cell">
                  {comparisonData.pro.trimming.earCleaning && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Ear Cleaning</div>
                </div>
                <div className="cell">
                  {comparisonData.pro.trimming.sanitaryTrim && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Sanitary Trim</div>
                </div>
                
                <div className="cell title"></div>
                
                <div className="cell">
                  {comparisonData.pro.extras.teethBrushing && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Teeth Brushing</div>
                </div>
                <div className="cell">
                  {comparisonData.pro.extras.pawMassage && (
                    <img 
                      loading="lazy" 
                      src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa659ea75a4833afc1b980_Check%20Red.svg" 
                      alt=""
                    />
                  )}
                  <div className="show-from-tablet-comparison">Paw Massage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <img 
          src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66fa6821cac7b5a1cca6c6b8_Abstract%20Comparison.svg" 
          loading="lazy" 
          alt="" 
          className="abstract-comparison"
        />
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

export default PricingPage;