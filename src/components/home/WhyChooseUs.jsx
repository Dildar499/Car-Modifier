import { ShieldCheck, Wrench, BadgeDollarSign, Clock3 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { carImages } from '../../data/carImages';
import './WhyChooseUs.css';

const points = [
  {
    icon: Wrench,
    title: 'Expert Craftsmanship',
    text: 'Skilled technicians with hands-on experience in styling, fitment, and performance upgrades.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality You Can Trust',
    text: 'We use reliable parts and proven installation methods for a finish that looks great and lasts.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Transparent Estimates',
    text: 'Clear pricing guidance and honest recommendations based on your vehicle and your goals.',
  },
  {
    icon: Clock3,
    title: 'On-Time Delivery',
    text: 'Planned workflows and careful scheduling so you get your car back when promised.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section section-dark why-section">
      <div className="container-custom">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-5">
            <SectionHeading
              kicker="Why Choose Us"
              title="Built Around"
              highlight="Quality & Trust"
              subtitle="We don't just modify cars — we craft personalized driving experiences with the right balance of style, safety, and performance."
              light
            />
            <div className="why-image-wrap">
              <img
                src={carImages.interiorAmbient}
                alt="Car interior with ambient lighting and premium customization"
                className="why-image"
                loading="lazy"
              />
              <div className="why-image-badge">
                <span className="why-image-badge-value">10+</span>
                <span className="why-image-badge-label">Years of Craft</span>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="row g-4">
              {points.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="col-md-6" key={item.title}>
                    <div className="why-card">
                      <div className="why-card-icon">
                        <Icon size={26} />
                      </div>
                      <h3 className="why-card-title">{item.title}</h3>
                      <p className="why-card-text">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="why-note">
              <p>
                <strong>Real advice, real results.</strong> We recommend upgrades that fit your vehicle and local road/legal considerations — not just what looks good in photos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
