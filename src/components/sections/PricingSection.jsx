// src/components/sections/PricingSection.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

const pricingPlans = [
  {
    id: 1,
    name: 'Basic grooming',
    price: '$150.00 USD',
    description: 'Pets needing regular maintenance with no major grooming requirements.',
    features: ['relaxing bath', 'brushing', 'ear cleaning', 'nail trimming'],
    color: 'hsla(214.8148148148148, 77.14%, 20.59%, 1.00)',
    backgroundColor: '#a6c1e7',
    textColor: '#1b3b6b',
    slug: 'basic-grooming'
  },
  {
    id: 2,
    name: 'Standard grooming',
    price: '$250.00 USD',
    description: 'Pets that need a full grooming session including a fresh haircut.',
    features: ['same as basic+', 'haircut', 'teeth brushing', 'basic medical check'],
    color: '#3f2e1f',
    backgroundColor: '#fdcb6e',
    textColor: '#3f2e1f',
    slug: 'standard-grooming'
  },
  {
    id: 3,
    name: 'Pro grooming',
    price: '$400.00 USD',
    description: 'Pets requiring extra attention to their coat, teeth, and skin care.',
    features: ['same as standard +', 'de-shedding', 'coat whitening', 'extra medical check'],
    color: 'hsla(43.99999999999995, 100.00%, 97.06%, 1.00)',
    backgroundColor: '#ff6f61',
    textColor: '#fcf8f1',
    slug: 'pro-grooming'
  }
];

const PricingSection = () => {
  const headingRef = useRef(null);
  const pricingRef = useRef(null);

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

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }
    if (pricingRef.current) {
      observer.observe(pricingRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section pricing-section">
      <div className="w-layout-blockcontainer main-container w-container">
        <div 
          ref={headingRef} 
          data-w-id="47e8d86c-5835-807e-c769-ebf1a6aad6c4"
          className="heading-center mg-bottom-72" 
          style={{ opacity: 0 }}
        >
          <div className="wrap-heading-top-text-center">
            <div className="top-text">pricing</div>
            <h2 className="no-margins">We can help your buddies</h2>
          </div>
        </div>

        <div className="master-pricing-table">
          <div className="w-dyn-list">
            <div 
              ref={pricingRef} 
              data-w-id="5bd7d6ad-dd61-c3bc-134f-e7450bb7dbad"
              role="list" 
              className="grid-pricing-thirds w-dyn-items" 
              style={{ opacity: 0 }}
            >
              {pricingPlans.map(plan => (
                <div 
                  key={plan.id} 
                  id="w-node-_5bd7d6ad-dd61-c3bc-134f-e7450bb7dbae-c99190ae"
                  role="listitem" 
                  className="w-dyn-item"
                >
                  <div className="tile-pricing-thirds">
                    <div 
                      className="tag-price" 
                      style={{ backgroundColor: plan.backgroundColor, color: plan.color }}
                    >
                      <div data-wf-sku-bindings="%5B%7B%22from%22%3A%22f_price_%22%2C%22to%22%3A%22innerHTML%22%7D%5D">{plan.price}</div>
                    </div>
                    
                    <div className="top-pricing-tile">
                      <h3 className="no-margins">{plan.name}</h3>
                      <div>{plan.description}</div>
                    </div>
                    
                    <div className="divider-pricing-tile"></div>
                    
                    <div className="master-checlist-pricing">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="single-checklist">
                          <img
                            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f55506a270e3ee31fc13b2_check-solid.svg"
                            loading="lazy"
                            alt=""
                            className="icon-check"
                          />
                          <div>{feature}</div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="wrap-cta-pricing">
                      <Link
                        to={`/product/${plan.slug}`}
                        className="cta-main w-inline-block"
                        style={{ backgroundColor: plan.backgroundColor, color: plan.color }}
                      >
                        <div>get started</div>
                        <ButtonArrow />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f5560c0ef0bf4c4335638e_Left%20Pricing.svg"
            loading="lazy"
            alt=""
            className="abstract-pricing-left"
          />
          <img
            src="https://cdn.prod.website-files.com/66f4c90bc0e226cdc99190a7/66f55628650b621ca2697e70_Right%20Pricing.svg"
            loading="lazy"
            alt=""
            className="abstract-pricing-right"
          />
        </div>

        <div className="bottom-pricing-grid">
          <div className="text-under-pricing">We offer professional care for dogs, cats and other domestic pets.</div>
          <div className="text-under-pricing">
            compare plans <Link to="/pricing" className="link-underlined">here</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;