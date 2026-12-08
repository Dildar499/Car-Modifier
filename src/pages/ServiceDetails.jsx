import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Clock, CheckCircle2, ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import ServiceCard from '../components/services/ServiceCard';
import { LoadingState, ErrorState, EmptyState } from '../components/common/StateMessage';
import { serviceService } from '../services/serviceService';
import { getErrorMessage } from '../services/api';
import { formatPrice, formatPriceRange } from '../utils/format';
import { resolveImageUrl } from '../utils/image';
import { carImages } from '../data/carImages';
import './ServiceDetails.css';

export default function ServiceDetails() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await serviceService.getByIdOrSlug(id);
        if (!mounted) return;
        setService(data);
        if (data?.category || data?.categoryKey) {
          const rel = await serviceService.listByCategory(data.category || data.categoryKey);
          if (!mounted) return;
          const items = (rel?.services || []).filter((s) => (s.id || s.slug) !== (data.id || data.slug)).slice(0, 3);
          setRelated(items);
        } else {
          setRelated([]);
        }
      } catch (err) {
        if (mounted) setError(getErrorMessage(err, 'Failed to load service details.'));
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [id]);

  if (loading) {
    return (
      <>
        <PageHero eyebrow="Service Details" title="Loading" highlight="Service" description="Fetching service details..." image={carImages.heroCivic} />
        <section className="section section-light"><div className="container-custom"><LoadingState title="Loading service..." /></div></section>
      </>
    );
  }

  if (error || !service) {
    return (
      <>
        <PageHero
          eyebrow="Service Not Found"
          title="Service"
          highlight="Not Found"
          description="The service you’re looking for may have been moved or doesn’t exist."
          image={carImages.heroCivic}
        />
        <section className="section section-light">
          <div className="container-custom">
            {error ? <ErrorState message={error} /> : (
              <EmptyState
                title="We couldn’t find that service"
                message="Browse our full list of services to find the right upgrade for your car."
                action={<Link to="/services" className="btn-brand btn-brand-primary btn-sm-brand">Back to Services</Link>}
              />
            )}
          </div>
        </section>
      </>
    );
  }

  const name = service.name || service.title;
  const price = service.price ?? service.startingPrice ?? 0;
  const duration = service.duration || service.estimatedDuration;
  const category = service.category || service.categoryKey;
  const categoryLabel = service.categoryLabel || service.category;
  const includes = service.includes?.length ? service.includes : (service.benefits || []);
  const image = resolveImageUrl(service.image);

  return (
    <>
      <PageHero
        eyebrow={categoryLabel}
        title={name}
        description={service.shortDescription || service.description}
        image={image}
      />

      <section className="section section-light">
        <div className="container-custom">
          <Link to="/services" className="back-link"><ArrowLeft size={16} /> Back to Services</Link>
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              <div className="detail-media">
                <img src={image} alt={service.imageAlt || name} />
              </div>
              <div className="detail-content">
                <p className="detail-category">{categoryLabel}</p>
                <h2 className="detail-title">{name}</h2>
                <p className="detail-desc">{service.description}</p>

                <h3 className="detail-subtitle">What’s Included</h3>
                <ul className="detail-includes">
                  {includes.map((item) => (
                    <li key={item}><CheckCircle2 size={18} className="detail-include-icon" /><span>{item}</span></li>
                  ))}
                </ul>

                <div className="detail-note">
                  <ShieldCheck size={20} className="detail-note-icon" />
                  <p><strong>Important:</strong> {service.note || 'Final pricing is confirmed after inspection and part selection.'} All prices are estimates; final quotation is confirmed after vehicle inspection and part selection.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <aside className="detail-sidebar">
                <div className="detail-price-card">
                  <p className="detail-price-label">Estimated Starting Price</p>
                  <div className="detail-price">{formatPriceRange(price, service.priceMax)}</div>
                  <p className="detail-price-note">*Final quote depends on vehicle condition, model, and selected parts.</p>

                  <div className="detail-meta-list">
                    <div className="detail-meta-row">
                      <span className="detail-meta-key"><Clock size={16} /> Estimated Duration</span>
                      <span className="detail-meta-val">{duration}</span>
                    </div>
                    <div className="detail-meta-row">
                      <span className="detail-meta-key">Category</span>
                      <span className="detail-meta-val">{categoryLabel}</span>
                    </div>
                  </div>

                  <Link
                    to={`/book-appointment?service=${encodeURIComponent(service.id || service.slug)}&category=${encodeURIComponent(category || '')}`}
                    className="btn-brand btn-brand-primary w-100 justify-content-center"
                  >
                    Book This Service <ArrowUpRight size={18} />
                  </Link>
                  <Link to="/budget-estimator" className="btn-brand btn-brand-outline-dark w-100 justify-content-center mt-3">
                    Estimate Budget
                  </Link>
                </div>

                <div className="detail-help-card">
                  <h4>Need help choosing?</h4>
                  <p>Not sure if this service is right for your car? Our team can recommend the best option based on your model and goals.</p>
                  <Link to="/contact" className="detail-help-link">Talk to our team <ArrowUpRight size={15} /></Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container-custom">
            <SectionHeading
              kicker="Related Services"
              title="You May Also"
              highlight="Like"
              subtitle="More services in the same category to complete your build."
            />
            <div className="row g-4">
              {related.map((s) => (
                <div className="col-lg-4 col-md-6" key={s._id || s.id || s.slug}>
                  <ServiceCard service={s} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
