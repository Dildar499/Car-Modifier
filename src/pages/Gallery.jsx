import { useEffect, useMemo, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import { LoadingState, ErrorState, EmptyState } from '../components/common/StateMessage';
import { galleryService } from '../services/galleryService';
import { getErrorMessage } from '../services/api';
import { resolveImageUrl } from '../utils/image';
import { carImages } from '../data/carImages';
import './Gallery.css';

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'performance', label: 'Performance' },
  { id: 'before-after', label: 'Before & After' },
];

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('all');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await galleryService.list();
      setItems(data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load gallery projects.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    if (active === 'all') return items;
    return items.filter((item) => item.category === active);
  }, [items, active]);

  const openItem = (item) => setSelected(item);
  const closeItem = () => setSelected(null);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Crafted in"
        highlight="Every Detail"
        description="Explore our recent transformations — from exterior styling and interior upgrades to performance builds and before-and-after results on everyday cars."
        image={carImages.heroYaris}
      />

      <section className="section section-light">
        <div className="container-custom">
          <SectionHeading
            kicker="Our Work"
            title="A Showcase of"
            highlight="Transformations"
            subtitle="Browse by category to see the kind of finish, fitment, and attention to detail we bring to every build."
            align="center"
          />

          <div className="filter-bar justify-content-center">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${active === cat.id ? 'active' : ''}`}
                onClick={() => setActive(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading && <LoadingState title="Loading gallery..." />}
          {!loading && error && <ErrorState message={error} onRetry={load} />}
          {!loading && !error && filtered.length === 0 && (
            <EmptyState title="No projects found" message={items.length === 0 ? 'Gallery projects will appear here once added by the admin.' : 'Try another filter to explore more work.'} />
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="row g-4">
              {filtered.map((item) => {
                const image = resolveImageUrl(item.image || item.afterImage || item.beforeImage);
                return (
                  <div className="col-lg-4 col-md-6" key={item._id || item.id}>
                    <button className="gallery-card" onClick={() => openItem(item)} aria-label={`Open ${item.title}`}>
                      <div className="gallery-card-media">
                        <img src={image} alt={item.imageAlt || item.title} loading="lazy" />
                        <div className="gallery-card-overlay">
                          <span className="gallery-card-zoom"><ZoomIn size={22} /></span>
                          <span className="gallery-card-view">View Project</span>
                        </div>
                        <span className="gallery-card-tag">{item.category === 'before-after' ? 'Before & After' : item.category}</span>
                      </div>
                      <div className="gallery-card-body">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={closeItem}>
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" aria-label="Close preview" onClick={closeItem}>
              <X size={22} />
            </button>

            {selected.category === 'before-after' && selected.beforeImage && selected.afterImage ? (
              <div className="lightbox-ba">
                <div className="lightbox-ba-pane">
                  <span className="lightbox-ba-label">Before</span>
                  <img src={resolveImageUrl(selected.beforeImage)} alt={selected.beforeAlt || `${selected.title} before`} />
                </div>
                <div className="lightbox-ba-pane">
                  <span className="lightbox-ba-label after">After</span>
                  <img src={resolveImageUrl(selected.afterImage)} alt={selected.afterAlt || `${selected.title} after`} />
                </div>
              </div>
            ) : (
              <div className="lightbox-media">
                <img src={resolveImageUrl(selected.image || selected.afterImage)} alt={selected.imageAlt || selected.title} />
              </div>
            )}

            <div className="lightbox-caption">
              <p className="lightbox-caption-tag">{selected.category === 'before-after' ? 'Before & After' : selected.category}</p>
              <h3>{selected.title}</h3>
              <p>{selected.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
