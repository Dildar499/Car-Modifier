import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, BadgePercent } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import OfferCard from '../components/offers/OfferCard';
import { LoadingState, ErrorState, EmptyState } from '../components/common/StateMessage';
import { offerService } from '../services/offerService';
import { getErrorMessage } from '../services/api';
import { resolveImageUrl } from '../utils/image';
import { carImages } from '../data/carImages';
import './Offers.css';

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await offerService.listActive();
      setOffers(data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load offers.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const featured = offers[0];

  return (
    <>
      <PageHero
        eyebrow="Offers & Discounts"
        title="Premium Upgrades."
        highlight="Smarter Prices."
        description="Explore seasonal and limited-time offers on our most popular car modification and care services. Book early to secure your slot."
        image={carImages.heroPrado}
      />

      <section className="section section-light">
        <div className="container-custom">
          {loading && <LoadingState title="Loading offers..." message="Fetching active offers from the server." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && offers.length === 0 && (
            <EmptyState title="No active offers right now" message="Please check back soon for new seasonal promotions." />
          )}

          {!loading && !error && featured && (
            <>
              <div className="offers-featured">
                <div className="offers-featured-media">
                  <img src={resolveImageUrl(featured.image)} alt={featured.title} />
                  <div className="offers-featured-overlay" />
                </div>
                <div className="offers-featured-content">
                  <p className="section-kicker">Featured Campaign</p>
                  <h2 className="offers-featured-title">{featured.title}</h2>
                  <p className="offers-featured-desc">{featured.description}</p>
                  <div className="offers-featured-meta">
                    <span className="offers-featured-pill"><BadgePercent size={16} /> {(featured.discount ?? featured.discountPercentage)}% OFF</span>
                    <span className="offers-featured-pill"><Calendar size={16} /> Limited slots available</span>
                  </div>
                  <Link to={`/book-appointment?offer=${encodeURIComponent(featured.id || featured.slug)}`} className="btn-brand btn-brand-primary">
                    Claim This Offer <ChevronRight size={18} />
                  </Link>
                </div>
              </div>

              <SectionHeading
                kicker="Current Promotions"
                title="Seasonal Offers"
                highlight="& Packages"
                subtitle="Active offers are fetched live from our backend. Terms and availability apply."
              />

              <div className="row g-4">
                {offers.map((offer) => (
                  <div className="col-lg-4 col-md-6" key={offer._id || offer.id || offer.slug}>
                    <OfferCard offer={offer} />
                    <div className="offer-terms">
                      <p className="offer-terms-title">Terms</p>
                      <ul>
                        {(offer.terms || offer.termsAndConditions || []).map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
