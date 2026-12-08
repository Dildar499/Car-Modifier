import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import ServiceCard from '../components/services/ServiceCard';
import { LoadingState, ErrorState, EmptyState } from '../components/common/StateMessage';
import { serviceService } from '../services/serviceService';
import { getErrorMessage } from '../services/api';
import { carImages } from '../data/carImages';
import './Services.css';

const fallbackCategories = [
  { id: 'all', label: 'All Services' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'performance', label: 'Performance' },
  { id: 'care', label: 'Car Care' },
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState(fallbackCategories);
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await serviceService.list();
      setServices(data?.services || []);
      if (Array.isArray(data?.categories) && data.categories.length) {
        setCategories([{ id: 'all', label: 'All Services' }, ...data.categories.map((c) => ({ id: c.key, label: c.label.replace(' Modifications', '').replace(' Upgrades', '').replace(' and Protection', '') }))]);
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load services.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const category = s.category || s.categoryKey;
      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const q = query.trim().toLowerCase();
      const name = (s.name || s.title || '').toLowerCase();
      const shortDescription = (s.shortDescription || '').toLowerCase();
      const categoryLabel = (s.categoryLabel || '').toLowerCase();
      const matchesQuery = !q || name.includes(q) || shortDescription.includes(q) || categoryLabel.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [services, activeCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Modification Services"
        highlight="That Deliver"
        description="Explore our full range of car customization, performance, and protection services. Every build is tailored to your vehicle and your vision."
        image={carImages.heroCorolla}
      />

      <section className="section section-light">
        <div className="container-custom">
          <div className="services-toolbar">
            <div>
              <SectionHeading
                kicker="What We Do"
                title="Find the Right"
                highlight="Upgrade"
                subtitle="Browse by category or search for a service. All prices are starting estimates and final quotes depend on your vehicle and selected parts."
              />
            </div>
            <div className="services-search">
              <Search size={18} className="services-search-icon" />
              <input
                type="text"
                className="services-search-input"
                placeholder="Search services..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search services"
              />
            </div>
          </div>

          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading && <LoadingState title="Loading services..." message="Fetching the latest services from our workshop catalog." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && filtered.length > 0 && (
            <div className="row g-4">
              {filtered.map((service) => (
                <div className="col-lg-4 col-md-6" key={service._id || service.id || service.slug}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <EmptyState
              title="No services found"
              message={services.length === 0 ? 'Services will appear here once they are added by the admin.' : 'Try a different category or search term.'}
              action={services.length > 0 ? (
                <button className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={() => { setActiveCategory('all'); setQuery(''); }}>
                  Clear Filters
                </button>
              ) : null}
            />
          )}
        </div>
      </section>
    </>
  );
}
