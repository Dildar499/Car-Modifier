import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { COMPANY } from '../../data/company';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/recommendations', label: 'Recommendations' },
  { to: '/budget-estimator', label: 'Budget Estimator' },
  { to: '/offers', label: 'Offers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="nav-top d-none d-lg-block">
        <div className="container-custom nav-top-inner">
          <span className="nav-top-text">Premium Car Modification & Customization Studio</span>
          <a className="nav-top-phone" href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>
            <Phone size={14} />
            <span>{COMPANY.phone}</span>
          </a>
        </div>
      </div>
      <nav className="nav-main">
        <div className="container-custom nav-inner">
          <Link to="/" className="brand" aria-label={`${COMPANY.name} home`}>
            <span className="brand-mark">A</span>
            <span className="brand-name">
              <span className="brand-apex">APEX</span>
              <span className="brand-sub">Autoworks</span>
            </span>
          </Link>

          <button
            className="nav-toggle d-lg-none"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`nav-links-wrap ${open ? 'open' : ''}`}>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="nav-cta">
              <Link to="/book-appointment" className="btn-brand btn-brand-primary btn-sm-brand nav-book-btn">
                Book Appointment <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
