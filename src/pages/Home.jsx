import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Shield } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import BeforeAfter from '../components/home/BeforeAfter';
import Testimonials from '../components/home/Testimonials';
import FaqSection from '../components/home/FaqSection';
import SectionHeading from '../components/common/SectionHeading';
import ServiceCard from '../components/services/ServiceCard';
import OfferCard from '../components/offers/OfferCard';
import { LoadingState, ErrorState } from '../components/common/StateMessage';
import { serviceService } from '../services/serviceService';
import { recommendationService } from '../services/recommendationService';
import { offerService } from '../services/offerService';
import { getErrorMessage } from '../services/api';
import { COMPANY } from '../data/company';
import { formatPrice } from '../utils/format';
import { resolveImageUrl } from '../utils/image';
import { carImages } from '../data/carImages';
import './Home.css';

const parseStatValue = (rawValue) => {
  const value = String(rawValue ?? '');
  const match = value.match(/-?[\d,]+(?:\.\d+)?/);
  if (!match) {
    return { prefix: value, suffix: '', number: 0, decimals: 0, hasCommas: false };
  }

  const numericText = match[0];
  const number = Number(numericText.replace(/,/g, '')) || 0;
  const decimals = numericText.includes('.') ? (numericText.split('.')[1]?.length || 0) : 0;

  return {
    prefix: value.slice(0, match.index),
    suffix: value.slice((match.index || 0) + numericText.length),
    number,
    decimals,
    hasCommas: numericText.includes(','),
  };
};

const formatStatValue = (number, meta) => {
  const safe = Number.isFinite(number) ? number : 0;
  const fixed = meta.decimals > 0 ? safe.toFixed(meta.decimals) : String(Math.round(safe));
  const [intPart, decimalPart] = fixed.split('.');
  const withCommas = meta.hasCommas ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : intPart;
  return meta.prefix + (decimalPart ? withCommas + '.' + decimalPart : withCommas) + meta.suffix;
};

export default function Home() {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [popularUpgrades, setPopularUpgrades] = useState([]);
  const [featuredOffers, setFeaturedOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const statsRef = useRef(null);
  const hasAnimatedStatsRef = useRef(false);
  const [counts, setCounts] = useState(() => COMPANY.stats.map(() => 0));

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [servicesData, recData, offersData] = await Promise.all([
        serviceService.list(),
        recommendationService.list(),
        offerService.listActive(),
      ]);
      const services = (servicesData?.services || []).filter((s) => s.isFeatured || s.featured).slice(0, 4);
      const recs = (recData?.recommendations || []).filter((r) => r.recommended || r.isFeatured).slice(0, 4);
      const offers = (offersData || []).filter((o) => o.isFeatured || o.featured).slice(0, 3);
      setFeaturedServices(services.length ? services : (servicesData?.services || []).slice(0, 4));
      setPopularUpgrades(recs.length ? recs : (recData?.recommendations || []).slice(0, 4));
      setFeaturedOffers(offers.length ? offers : (offersData || []).slice(0, 3));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load homepage content.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const section = statsRef.current;
    if (!section || hasAnimatedStatsRef.current) return undefined;

    const metas = COMPANY.stats.map((stat) => parseStatValue(stat.value));
    let rafId = 0;

    const animateCounts = () => {
      if (hasAnimatedStatsRef.current) return;
      hasAnimatedStatsRef.current = true;
      const duration = 2000;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        setCounts(metas.map((meta) => meta.number * eased));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setCounts(metas.map((meta) => meta.number));
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      animateCounts();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          animateCounts();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <HeroSection />

      <section className="stats-strip" ref={statsRef}>
        <div className="container-custom">
          <div className="stats-strip-inner">
            {COMPANY.stats.map((stat, index) => {
              const meta = parseStatValue(stat.value);
              return (
                <div className="stats-strip-item" key={stat.label}>
                  <span className="stats-strip-value">
                    {formatStatValue(counts[index] ?? meta.number, meta)}
                  </span>
                  <span className="stats-strip-label">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container-custom">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
            <SectionHeading
              kicker="Our Services"
              title="Customization Built"
              highlight="Around You"
              subtitle="From bold exterior styling to refined interiors and performance upgrades — explore services designed to elevate every drive."
            />
            <div className="pb-md-4 flex-shrink-0">
              <Link to="/services" className="btn-brand btn-brand-outline-dark btn-sm-brand">
                View All Services <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {loading && <LoadingState title="Loading services..." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && (
            <div className="row g-4">
              {featuredServices.map((service) => (
                <div className="col-lg-3 col-md-6" key={service._id || service.id || service.slug}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-custom">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
            <SectionHeading
              kicker="Popular Upgrades"
              title="Smart Mods."
              highlight="Real Value."
              subtitle="Practical, high-impact upgrades our customers love — chosen for style, safety, comfort, and everyday usability."
            />
            <div className="pb-md-4 flex-shrink-0">
              <Link to="/recommendations" className="btn-brand btn-brand-outline-dark btn-sm-brand">
                All Recommendations <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          {loading && <LoadingState title="Loading recommendations..." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && (
            <div className="row g-4">
              {popularUpgrades.map((item) => (
                <div className="col-lg-3 col-md-6" key={item._id || item.id || item.slug}>
                  <article className="home-upgrade-card">
                    <div className="home-upgrade-media">
                      <img src={resolveImageUrl(item.image)} alt={item.name || item.title} loading="lazy" />
                    </div>
                    <div className="home-upgrade-body">
                      <p className="home-upgrade-tag">{item.category}</p>
                      <h3 className="home-upgrade-title">{item.name || item.title}</h3>
                      <p className="home-upgrade-benefit">{(item.benefits || [])[0] || item.description}</p>
                      <div className="home-upgrade-footer">
                        <span className="home-upgrade-price">From {formatPrice(item.price ?? item.estimatedBudget ?? 0)}</span>
                        <span className="home-upgrade-time">{item.installTime || item.installationTime || ''}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
          <p className="home-upgrades-note">
            *Compatibility and legality can vary by vehicle and region. We'll confirm the right fit before installation.
          </p>
        </div>
      </section>

      <WhyChooseUs />
      <BeforeAfter />

      <section className="home-process section section-dark">
        <div className="container-custom">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <SectionHeading
                kicker="How It Works"
                title="Your Build,"
                highlight="Made Simple"
                subtitle="A clear, professional process from idea to installation — so you always know what to expect."
                light
              />
              <div className="process-steps">
                <div className="process-step">
                  <span className="process-step-num">01</span>
                  <div>
                    <h4>Explore & Choose</h4>
                    <p>Browse services, get recommendations, and estimate your budget.</p>
                  </div>
                </div>
                <div className="process-step">
                  <span className="process-step-num">02</span>
                  <div>
                    <h4>Book a Consultation</h4>
                    <p>Pick a time that works for you and tell us about your vehicle and goals.</p>
                  </div>
                </div>
                <div className="process-step">
                  <span className="process-step-num">03</span>
                  <div>
                    <h4>We Build & Deliver</h4>
                    <p>Our team handles the work with care, precision, and on-time delivery.</p>
                  </div>
                </div>
              </div>
              <Link to="/budget-estimator" className="btn-brand btn-brand-primary mt-2">
                Estimate Your Budget <ChevronRight size={18} />
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="home-process-media">
                <img
                  src={carImages.detailingProcess}
                  alt="Car receiving professional paint polishing and detailing"
                  loading="lazy"
                />
                <div className="home-process-media-card">
                  <div className="home-process-media-icon"><Shield size={22} /></div>
                  <div>
                    <strong>Quality workmanship</strong>
                    <span>Backed by expert fitment & care</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container-custom">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
            <SectionHeading
              kicker="Special Offers"
              title="Seasonal Deals"
              highlight="Worth Grabbing"
              subtitle="Limited-time offers on popular services — premium upgrades, smarter prices."
            />
            <div className="pb-md-4 flex-shrink-0">
              <Link to="/offers" className="btn-brand btn-brand-outline-dark btn-sm-brand">
                View All Offers <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          {loading && <LoadingState title="Loading offers..." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && (
            <div className="row g-4">
              {featuredOffers.map((offer) => (
                <div className="col-lg-4 col-md-6" key={offer._id || offer.id || offer.slug}>
                  <OfferCard offer={offer} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Testimonials />
      <FaqSection />

      <section className="home-bottom-cta">
        <div className="home-bottom-cta-bg" aria-hidden="true">
          <img src={carImages.heroCorolla} alt="" />
        </div>
        <div className="home-bottom-cta-overlay" aria-hidden="true" />
        <div className="container-custom home-bottom-cta-content">
          <p className="section-kicker">Ready When You Are</p>
          <h2 className="home-bottom-cta-title">Your Dream Build <span className="text-accent">Starts Here.</span></h2>
          <p className="home-bottom-cta-text">
            Book an appointment today and let our team bring your vision to life with premium parts, expert workmanship, and a finish that stands out.
          </p>
          <div className="home-bottom-cta-actions">
            <Link to="/book-appointment" className="btn-brand btn-brand-primary">Book Appointment <ChevronRight size={18} /></Link>
            <Link to="/contact" className="btn-brand btn-brand-outline">Talk to Our Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
