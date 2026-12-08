import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section section-dark" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', paddingTop: '140px' }}>
      <div className="container-custom text-center">
        <p className="section-kicker justify-content-center">404</p>
        <h1 style={{ color: '#fff', marginBottom: '16px' }}>Page Not <span className="text-accent">Found</span></h1>
        <p style={{ color: '#b8bec8', maxWidth: '540px', margin: '0 auto 28px', lineHeight: 1.8 }}>
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-brand btn-brand-primary">Go Home</Link>
          <Link to="/services" className="btn-brand btn-brand-outline">Explore Services</Link>
        </div>
      </div>
    </section>
  );
}
