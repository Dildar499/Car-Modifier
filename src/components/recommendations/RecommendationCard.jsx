import { Clock, Wrench, CheckCircle2 } from 'lucide-react';
import { formatPriceRange } from '../../utils/format';
import { resolveImageUrl } from '../../utils/image';
import './RecommendationCard.css';

export default function RecommendationCard({ item }) {
  const name = item?.name || item?.title;
  const price = item?.price ?? item?.estimatedBudget ?? 0;
  const installTime = item?.installTime || item?.installationTime || '—';
  const benefits = item?.benefits || [];

  return (
    <article className="rec-card card-premium">
      <div className="rec-card-media">
        <img src={resolveImageUrl(item?.image)} alt={item?.imageAlt || name} className="img-cover" loading="lazy" />
        {(item?.recommended || item?.isFeatured) && <span className="badge-accent rec-card-badge">Recommended</span>}
      </div>
      <div className="rec-card-body">
        <div className="rec-card-top">
          <p className="rec-card-category">{item?.category}</p>
          <h3 className="rec-card-title">{name}</h3>
        </div>

        <ul className="rec-card-benefits">
          {benefits.slice(0, 3).map((b) => (
            <li key={b}><CheckCircle2 size={15} className="rec-benefit-icon" /><span>{b}</span></li>
          ))}
        </ul>

        <div className="rec-card-meta">
          <div>
            <div className="price-tag">{formatPriceRange(price, item?.priceMax)}</div>
            <div className="price-note">Estimated budget</div>
          </div>
        </div>

        <div className="rec-card-footer">
          <span className="rec-meta-pill"><Clock size={14} /> {installTime}</span>
          <span className="rec-meta-pill"><Wrench size={14} /> {item?.difficulty || 'Standard'}</span>
        </div>
        <div className="rec-card-suitability">
          <span className="rec-suit-label">Suitability:</span> {item?.suitability || 'Most vehicles'}
        </div>
      </div>
    </article>
  );
}

