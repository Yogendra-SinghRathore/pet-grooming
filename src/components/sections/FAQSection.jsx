// src/components/sections/FAQSection.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ButtonArrow from '../common/ButtonArrow';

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

const FAQSection = () => {
  const [openFaqs, setOpenFaqs] = useState({});
  const leftRef = useRef(null);
  const rightRef = useRef(null);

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

    if (leftRef.current) {
      observer.observe(leftRef.current);
    }
    if (rightRef.current) {
      observer.observe(rightRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (id) => {
    setOpenFaqs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="section">
      <div className="w-layout-blockcontainer main-container w-container">
        <div className="w-layout-grid grid-faq-halves">
          <div 
            id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db8694-f5db8691"
            ref={leftRef}
            data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db8694"
            className="left-faq-halves" 
            style={{ opacity: 0 }}
          >
            <div className="wrap-heading-top-text-left center-tablet">
              <div className="top-text">faq</div>
              <h2 className="no-margins">You've got questions, we've got answers</h2>
            </div>
            <div>Vivamus aliquet elit ac nisl. Aenean posuere, tortor sed cursus feugiat, nunc augue blandit.</div>
            <div className="flex-cta-left mg-top-8">
              <Link to="/contact" className="cta-main w-inline-block">
                <div>contact us</div>
                <ButtonArrow />
              </Link>
            </div>
          </div>

          <div 
            id="w-node-_6c0bae55-5ceb-1280-940d-a8e9f5db86a1-f5db8691"
            ref={rightRef}
            data-w-id="6c0bae55-5ceb-1280-940d-a8e9f5db86a1"
            className="master-expandable-halves"
            style={{ opacity: 0 }}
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
  );
};

export default FAQSection;