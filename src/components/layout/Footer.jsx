import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { services } from '../../data/services';
import './Footer.css';

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 12.3c0-2.3-.2-3.9-.5-5.1a2.8 2.8 0 0 0-2-1.9c-1.1-.3-3.2-.5-8.5-.5s-7.4.2-8.5.5a2.8 2.8 0 0 0-2 1.9C1.2 8.4 1 10 1 12.3c0 2.3.2 3.9.5 5.1.2 1 .9 1.7 2 1.9 1.1.3 3.2.5 8.5.5s7.4-.2 8.5-.5a2.8 2.8 0 0 0 2-1.9c.3-1.2.5-2.8.5-5.1ZM9.8 15.5v-6.4l5.7 3.2-5.7 3.2Z" />
    </svg>
  );
}

export default function Footer() {
  const topServices = services.slice(0, 5);
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div className="container-custom footer-cta-inner">
          <div>
            <p className="footer-cta-kicker">Ready to upgrade your ride?</p>
            <h3 className="footer-cta-title">Let’s Build Something <span className="accent">Extraordinary.</span></h3>
          </div>
          <Link to="/book-appointment" className="btn-brand btn-brand-primary">
            Book an Appointment <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="footer-main">
        <div className="container-custom">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand">
                <div className="footer-brand-mark">A</div>
                <div className="footer-brand-name">
                  <span className="footer-brand-apex">APEX</span>
                  <span className="footer-brand-sub">Autoworks</span>
                </div>
              </div>
              <p className="footer-about">{COMPANY.description}</p>
              <div className="footer-socials">
                <a href={COMPANY.socials.facebook} aria-label="Facebook" target="_blank" rel="noreferrer" className="footer-social"><FacebookIcon size={18} /></a>
                <a href={COMPANY.socials.instagram} aria-label="Instagram" target="_blank" rel="noreferrer" className="footer-social"><InstagramIcon size={18} /></a>
                <a href={COMPANY.socials.youtube} aria-label="YouTube" target="_blank" rel="noreferrer" className="footer-social"><YoutubeIcon size={18} /></a>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 col-6">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/recommendations">Recommendations</Link></li>
                <li><Link to="/budget-estimator">Budget Estimator</Link></li>
                <li><Link to="/offers">Offers</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 col-6">
              <h4 className="footer-title">Top Services</h4>
              <ul className="footer-links">
                {topServices.map((s) => (
                  <li key={s.id}><Link to={`/services/${s.id}`}>{s.name}</Link></li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="footer-title">Contact Info</h4>
              <ul className="footer-contact">
                <li>
                  <MapPin size={18} className="footer-contact-icon" />
                  <span>{COMPANY.address}</span>
                </li>
                <li>
                  <Phone size={18} className="footer-contact-icon" />
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{COMPANY.phone}</a>
                </li>
                <li>
                  <Mail size={18} className="footer-contact-icon" />
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </li>
                <li>
                  <Clock size={18} className="footer-contact-icon" />
                  <div>
                    {COMPANY.hours.map((h) => (
                      <div key={h.days} className="footer-hours-row">
                        <span className="footer-hours-days">{h.days}:</span> {h.time}
                      </div>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container-custom footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="footer-bottom-note">Prices shown are estimates. Final quote depends on vehicle condition and selected parts.</p>
        </div>
      </div>
    </footer>
  );
}
