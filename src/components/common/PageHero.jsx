import { Link } from 'react-router-dom';

export default function PageHero({ eyebrow, title, highlight, description, image }) {
  return (
    <section className="page-hero">
      {image && <img src={image} alt="" className="page-hero-bg" aria-hidden="true" />}
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="container-custom page-hero-content">
        <p className="breadcrumb-brand">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{eyebrow || title}</span>
        </p>
        <h1>
          {title} {highlight && <span className="text-accent">{highlight}</span>}
        </h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
