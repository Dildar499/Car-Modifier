export default function SectionHeading({
  kicker,
  title,
  highlight,
  subtitle,
  align = 'left',
  light = false,
}) {
  return (
    <div className={`section-header ${align === 'center' ? 'center' : ''}`}>
      {kicker && <span className="section-kicker">{kicker}</span>}
      <h2 className={`section-title ${light ? 'text-white' : ''}`}>
        {title} {highlight && <span className="accent">{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
