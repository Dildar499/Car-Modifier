import { Link } from 'react-router-dom';
import { ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { carImages } from '../../data/carImages';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <img
          src={carImages.heroCivic}
          alt="Modified Honda Civic at a professional car customization studio"
          className="hero-media-img"
        />
        <div className="hero-overlay" />
        <div className="hero-overlay-bottom" />
      </div>

      <div className="container-custom hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero-kicker">
            <span className="hero-kicker-line" />
            Premium Car Customization Studio
          </p>
          <h1 className="hero-title">
            Transform Your Ride.
            <span className="hero-title-accent">Define Your Style.</span>
          </h1>
          <p className="hero-lead">
            From head-turning exterior builds to refined interiors and performance upgrades — 
            APEX AUTOWORKS crafts modifications that match your vision, your vehicle, and your drive.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn-brand btn-brand-primary">
              Explore Modifications <ChevronRight size={18} />
            </Link>
            <Link to="/book-appointment" className="btn-brand btn-brand-outline">
              Book Appointment
            </Link>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-avatars">
              <img src="/assets/avatars/customer2.jpg" alt="" />
              <img src="/assets/avatars/customer1.jpg" alt="" />
              <img src="/assets/avatars/customer3.jpg" alt="" />
            </div>
            <div className="hero-trust-text">
              <span className="hero-trust-stars">★★★★★</span>
              <span>Trusted by 1,200+ car owners</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll">
        <span className="hero-scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
