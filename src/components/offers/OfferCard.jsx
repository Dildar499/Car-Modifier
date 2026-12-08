import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowUpRight } from 'lucide-react';
import { resolveImageUrl } from '../../utils/image';
import './OfferCard.css';

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const raw = String(dateStr);
  const d = new Date(raw.includes('T') ? raw : `${raw}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export default function OfferCard({ offer }) {
  const id = offer?.id || offer?.slug || offer?._id;
  const discount = offer?.discount ?? offer?.discountPercentage ?? 0;
  const event = offer?.event || offer?.eventName || 'Offer';
  const eligible = offer?.eligible || offer?.eligibleServices || [];
  const validFrom = offer?.validFrom || offer?.startDate;
  const validTo = offer?.validTo || offer?.expiryDate;

  return (
    <article className="offer-card card-premium">
      <div className="offer-card-media">
        <img src={resolveImageUrl(offer?.image)} alt={offer?.imageAlt || offer?.title} className="img-cover" loading="lazy" />
        <div className="offer-card-badges">
          <span className="badge-accent">{discount}% OFF</span>
          <span className="offer-card-event">{event}</span>
        </div>
      </div>
      <div className="offer-card-body">
        <p className="offer-card-kicker">{offer?.badge || 'Special Offer'}</p>
        <h3 className="offer-card-title">{offer?.title}</h3>
        <p className="offer-card-desc">{offer?.description}</p>

        <div className="offer-card-meta">
          <div className="offer-card-meta-row">
            <Tag size={15} className="offer-meta-icon" />
            <span><strong>Eligible:</strong> {eligible.length ? eligible.join(', ') : 'Selected services'}</span>
          </div>
          <div className="offer-card-meta-row">
            <Calendar size={15} className="offer-meta-icon" />
            <span><strong>Valid:</strong> {formatDate(validFrom)} - {formatDate(validTo)}</span>
          </div>
        </div>

        <div className="offer-card-actions">
          <Link to={`/book-appointment?offer=${encodeURIComponent(id)}`} className="btn-brand btn-brand-primary btn-sm-brand">
            Book Now <ArrowUpRight size={16} />
          </Link>
          <span className="offer-card-terms-note">*T&amp;Cs apply</span>
        </div>
      </div>
    </article>
  );
}

