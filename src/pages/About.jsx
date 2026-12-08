import { Link } from 'react-router-dom';
import { Target, Eye, Wrench, Users, BadgeCheck, ChevronRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import { COMPANY } from '../data/company';
import { carImages } from '../data/carImages';
import './About.css';

const values = [
  { icon: Wrench, title: 'Precision Craftsmanship', text: 'Every install is handled with care, proper fitment, and attention to the smallest details.' },
  { icon: BadgeCheck, title: 'Honest Recommendations', text: 'We suggest what suits your vehicle, budget, and goals — not unnecessary upsells.' },
  { icon: Users, title: 'Customer-First Service', text: 'Clear communication, transparent estimates, and a smooth experience from booking to delivery.' },
];

const process = [
  { step: '01', title: 'Consultation', text: 'We understand your vision, vehicle, and budget, then recommend the right options.' },
  { step: '02', title: 'Planning & Quote', text: 'You get a clear estimate, timeline, and part options before work begins.' },
  { step: '03', title: 'Expert Installation', text: 'Our technicians carry out the work with professional tools and proven methods.' },
  { step: '04', title: 'Quality Check & Delivery', text: 'We inspect the finish, test functionality, and hand over your transformed ride.' },
];

const team = [
  { name: 'Hassan Ali', role: 'Lead Customization Specialist', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Ayesha Noor', role: 'Customer Experience Manager', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80' },
  { name: 'Bilal Ahmed', role: 'Performance & Fitment Technician', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Passion for Cars."
        highlight="Precision in Craft."
        description="APEX AUTOWERKS is a premium car modification studio built for drivers who want more than stock — more style, more comfort, and more personality."
        image={carImages.heroCivic}
      />

      <section className="section section-light">
        <div className="container-custom">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <div className="about-media">
                <img src={carImages.corollaExterior} alt="Customized Toyota Corolla at APEX AUTOWERKS" className="about-media-main" />
                <div className="about-media-badge">
                  <span className="about-media-badge-value">10+</span>
                  <span className="about-media-badge-label">Years of Experience</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <SectionHeading
                kicker="Who We Are"
                title="Built for Drivers"
                highlight="Who Want More"
                subtitle={COMPANY.description}
              />
              <p className="about-text">
                We started APEX AUTOWERKS with a simple belief: every car has the potential to reflect its owner’s personality. Whether it’s a subtle styling upgrade, a comfort-focused interior refresh, or a performance-oriented build, we approach every project with the same commitment to quality.
              </p>
              <p className="about-text">
                Our team combines technical skill with a passion for automotive culture. We focus on clean fitment, reliable parts, and practical advice so you get results that look great and feel right on the road.
              </p>
              <Link to="/services" className="btn-brand btn-brand-primary mt-2">Explore Our Services <ChevronRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-custom">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="about-mv-card">
                <div className="about-mv-icon"><Target size={24} /></div>
                <h3>Our Mission</h3>
                <p>To deliver premium car customization that blends style, performance, and practicality — with honest guidance, quality workmanship, and a customer experience you can trust.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="about-mv-card">
                <div className="about-mv-icon"><Eye size={24} /></div>
                <h3>Our Vision</h3>
                <p>To become the most trusted name in car modification, known for transforming everyday vehicles into personalized machines that owners are proud to drive.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container-custom">
          <SectionHeading
            kicker="Why Customers Trust Us"
            title="Values That"
            highlight="Drive Our Work"
            subtitle="The standards we bring to every build, big or small."
            light
            align="center"
          />
          <div className="row g-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div className="col-md-4" key={v.title}>
                  <div className="about-value-card">
                    <div className="about-value-icon"><Icon size={26} /></div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container-custom">
          <SectionHeading
            kicker="Our Process"
            title="How We"
            highlight="Work"
            subtitle="A simple, transparent process that keeps you informed at every step."
            align="center"
          />
          <div className="row g-4">
            {process.map((p) => (
              <div className="col-lg-3 col-md-6" key={p.step}>
                <div className="about-process-card">
                  <span className="about-process-step">{p.step}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeading
            kicker="Our Team"
            title="People Behind"
            highlight="The Craft"
            subtitle="A dedicated team of specialists who care about your car as much as you do."
            align="center"
          />
          <div className="row g-4 justify-content-center">
            {team.map((member) => (
              <div className="col-lg-4 col-md-6" key={member.name}>
                <div className="about-team-card">
                  <div className="about-team-media">
                    <img src={member.image} alt={member.name} loading="lazy" />
                  </div>
                  <div className="about-team-body">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

