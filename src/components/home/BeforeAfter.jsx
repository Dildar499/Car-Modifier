import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import { carImages } from '../../data/carImages';
import './BeforeAfter.css';

const transformations = [
  {
    id: 1,
    title: 'Suzuki Alto Daily-Drive Refresh',
    description: 'An affordable daily car refreshed with clean detailing, tasteful wheels, and practical styling upgrades.',
    before: carImages.dustyHatchback,
    after: carImages.altoExterior,
    beforeAlt: 'Dusty hatchback before cleaning and detailing',
    afterAlt: 'Suzuki Alto after exterior detailing and styling refresh',
  },
  {
    id: 2,
    title: 'Toyota Corolla Paint & Protection',
    description: 'A familiar Corolla brought back to life with paint correction, gloss enhancement, and protection.',
    before: carImages.corollaExterior,
    after: carImages.corollaWhite,
    beforeAlt: 'Toyota Corolla before paint correction',
    afterAlt: 'Toyota Corolla after paint correction and ceramic protection',
  },
];

export default function BeforeAfter() {
  return (
    <section className="section section-alt before-after">
      <div className="container-custom">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-2">
          <SectionHeading
            kicker="Before & After"
            title="Real Transformations."
            highlight="Real Impact."
            subtitle="See how the right upgrades can completely change the character of everyday cars."
          />
          <div className="pb-md-4 shrink-0">
            <Link to="/gallery" className="btn-brand btn-brand-outline-dark btn-sm-brand">View Full Gallery</Link>
          </div>
        </div>

        <div className="row g-4">
          {transformations.map((item) => (
            <div className="col-lg-6" key={item.id}>
              <article className="ba-card">
                <div className="ba-images">
                  <div className="ba-image-wrap">
                    <span className="ba-label">Before</span>
                    <img src={item.before} alt={item.beforeAlt} loading="lazy" />
                  </div>
                  <div className="ba-image-wrap">
                    <span className="ba-label after">After</span>
                    <img src={item.after} alt={item.afterAlt} loading="lazy" />
                  </div>
                  <div className="ba-divider" aria-hidden="true">
                    <span className="ba-divider-badge">VS</span>
                  </div>
                </div>
                <div className="ba-caption">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
