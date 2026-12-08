import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import RecommendationCard from '../components/recommendations/RecommendationCard';
import { LoadingState, ErrorState, EmptyState } from '../components/common/StateMessage';
import { recommendationService } from '../services/recommendationService';
import { getErrorMessage } from '../services/api';
import { carImages } from '../data/carImages';
import './Recommendations.css';

const fallbackCategories = [
  { id: 'all', label: 'All' },
  { id: 'budget', label: 'Budget Friendly' },
  { id: 'premium', label: 'Premium Upgrades' },
  { id: 'safety', label: 'Safety Improvements' },
  { id: 'tech', label: 'Modern Technology' },
  { id: 'exterior', label: 'Exterior Styling' },
  { id: 'interior', label: 'Interior Comfort' },
];

export default function Recommendations() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('all');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await recommendationService.list();
      setItems(data?.recommendations || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load recommendations.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    let list = items.filter((r) => {
      if (active === 'all') return true;
      return r.categoryKey === active || (r.tags || []).includes(active) || r.category === fallbackCategories.find((c) => c.id === active)?.label;
    });

    const price = (r) => Number(r.price ?? r.estimatedBudget ?? 0);
    if (sort === 'price-low') list = [...list].sort((a, b) => price(a) - price(b));
    if (sort === 'price-high') list = [...list].sort((a, b) => price(b) - price(a));
    if (sort === 'featured') list = [...list].sort((a, b) => Number(Boolean(b.recommended || b.isFeatured)) - Number(Boolean(a.recommended || a.isFeatured)));
    return list;
  }, [items, active, sort]);

  return (
    <>
      <PageHero
        eyebrow="Recommendations"
        title="Smart Upgrades"
        highlight="For Your Car"
        description="Explore practical, modern, and high-impact modifications chosen for real-world value — from safety and tech to comfort and style."
        image={carImages.heroBrv}
      />

      <section className="section section-light">
        <div className="container-custom">
          <div className="recs-toolbar">
            <SectionHeading
              kicker="Curated For You"
              title="Find the Right"
              highlight="Modification"
              subtitle="Filter by category to discover upgrades that match your goals and budget. Every vehicle is different — we confirm compatibility before installation."
            />
            <div className="recs-sort">
              <label className="recs-sort-label" htmlFor="rec-sort"><SlidersHorizontal size={16} /> Sort by</label>
              <select id="rec-sort" className="form-select-brand recs-sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Recommended first</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="filter-bar">
            {fallbackCategories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${active === cat.id ? 'active' : ''}`}
                onClick={() => setActive(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="recs-note">
            <strong>Note:</strong> Recommendations are general guidance. Suitability, fitment, and legality may vary by vehicle model, year, and local regulations. We confirm details during consultation.
          </div>

          {loading && <LoadingState title="Loading recommendations..." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && filtered.length > 0 && (
            <div className="row g-4">
              {filtered.map((item) => (
                <div className="col-lg-4 col-md-6" key={item._id || item.id || item.slug}>
                  <RecommendationCard item={item} />
                </div>
              ))}
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <EmptyState
              title="No recommendations found"
              message={items.length === 0 ? 'Recommendations will appear here once added by the admin.' : 'Try another filter to see more upgrades.'}
              action={items.length > 0 ? <button className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={() => setActive('all')}>Show All</button> : null}
            />
          )}
        </div>
      </section>
    </>
  );
}
