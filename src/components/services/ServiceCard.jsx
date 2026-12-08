import { Link } from 'react-router-dom';
import { Clock, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../../utils/format';
import { resolveImageUrl } from '../../utils/image';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  const id = service?.id || service?.slug || service?._id;
  const name = service?.name || service?.title;
  const image = resolveImageUrl(service?.image);
  const category = service?.category || service?.categoryKey || 'exterior';
  const categoryLabel = service?.categoryLabel || service?.category || 'Service';
  const price = service?.price ?? service?.startingPrice ?? 0;
  const duration = service?.duration || service?.estimatedDuration || '—';

  return (
    <article className="service-card card-premium">
      <Link to={`/services/${id}`} className="service-card-media">
        <img src={image} alt={service?.imageAlt || name} className="img-cover" loading="lazy" />
        <span className="service-card-category">{categoryLabel}</span>
      </Link>
      <div className="service-card-body">
        <div className="service-card-top">
          <h3 className="service-card-title">
            <Link to={`/services/${id}`}>{name}</Link>
          </h3>
          <p className="service-card-desc">{service?.shortDescription || service?.description}</p>
        </div>
        <div className="service-card-meta">
          <div>
            <div className="price-tag">{formatPrice(price)}</div>
            <div className="price-note">Starting estimate</div>
          </div>
          <div className="service-card-duration">
            <Clock size={15} />
            <span>{duration}</span>
          </div>
        </div>
        <div className="service-card-actions">
          <Link to={`/services/${id}`} className="btn-brand btn-brand-outline-dark btn-sm-brand service-card-btn">
            View Details
          </Link>
          <Link
            to={`/book-appointment?service=${encodeURIComponent(id)}&category=${encodeURIComponent(category)}`}
            className="service-card-book"
          >
            Book Service <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

