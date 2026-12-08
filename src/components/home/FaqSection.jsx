import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { faqs } from '../../data/faq';
import './FaqSection.css';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section section-alt">
      <div className="container-custom">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-5">
            <SectionHeading
              kicker="FAQs"
              title="Common Questions,"
              highlight="Clear Answers"
              subtitle="Everything you need to know before booking your next car modification or customization service."
            />
            <div className="faq-side-card">
              <p className="faq-side-label">Still have questions?</p>
              <p className="faq-side-text">Our team is happy to help you choose the right upgrade for your vehicle and budget.</p>
              <a href="/contact" className="btn-brand btn-brand-primary btn-sm-brand">Contact Us</a>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
                    <button
                      className="faq-question"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-icon">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
                    </button>
                    <div className="faq-answer" style={{ maxHeight: isOpen ? '260px' : '0px' }}>
                      <div className="faq-answer-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
