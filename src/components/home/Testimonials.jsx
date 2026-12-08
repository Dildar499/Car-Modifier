import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { toast } from 'react-toastify';
import SectionHeading from '../common/SectionHeading';
import { LoadingState, ErrorState, EmptyState } from '../common/StateMessage';
import { testimonialService } from '../../services/testimonialService';
import { getErrorMessage } from '../../services/api';
import { resolveImageUrl } from '../../utils/image';
import './Testimonials.css';

const initial = { customerName: '', carModel: '', location: '', rating: 5, review: '', customerImage: '' };

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await testimonialService.listApproved();
      setItems(data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load testimonials.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: name === 'rating' ? Number(value) : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.review.trim()) {
      toast.error('Please enter your name and review.');
      return;
    }
    setSubmitting(true);
    try {
      await testimonialService.submit({
        customerName: form.customerName.trim(),
        carModel: form.carModel.trim(),
        location: form.location.trim(),
        rating: Number(form.rating) || 5,
        review: form.review.trim(),
        customerImage: form.customerImage.trim(),
      });
      setForm(initial);
      toast.success('Thank you! Your testimonial was submitted for review.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to submit testimonial.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section section-light">
      <div className="container-custom">
        <SectionHeading
          kicker="Testimonials"
          title="Trusted by Drivers"
          highlight="Who Love Their Cars"
          subtitle="Real feedback from customers who chose APEX AUTOWORKS for quality, detail, and a premium finish."
          align="center"
        />

        {loading && <LoadingState title="Loading testimonials..." />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && items.length === 0 && <EmptyState title="No testimonials yet" message="Approved customer reviews will appear here." />}
        {!loading && !error && items.length > 0 && (
          <div className="row g-4">
            {items.map((t) => (
              <div className="col-lg-4 col-md-6" key={t._id || t.id}>
                <article className="testimonial-card">
                  <div className="testimonial-quote-icon">
                    <Quote size={22} />
                  </div>
                  <div className="testimonial-stars" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: Math.max(1, Math.min(5, Number(t.rating) || 5)) }).map((_, i) => (
                      <Star key={i} size={15} fill="#f0b45c" color="#f0b45c" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.quote || t.review}"</p>
                  <div className="testimonial-author">
                    <img src={resolveImageUrl(t.image || t.customerImage || t.avatar || '/images/avatars/avatar-1.jpg')} alt={t.name || t.customerName} className="testimonial-avatar" loading="lazy" />
                    <div>
                      <div className="testimonial-name">{t.name || t.customerName}</div>
                      <div className="testimonial-meta">{t.vehicle || t.carModel || 'Customer'}{(t.location) ? ` · ${t.location}` : ''}</div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}

        <div className="row justify-content-center mt-5">
          <div className="col-lg-8">
            <div className="contact-form-wrap" style={{ marginTop: 0 }}>
              <div className="contact-form-head">
                <div>
                  <h3>Share Your Experience</h3>
                  <p>Had work done with us? Submit your review. It will appear after admin approval.</p>
                </div>
              </div>
              <form onSubmit={onSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label-brand" htmlFor="t-name">Your Name *</label>
                    <input id="t-name" name="customerName" className="form-control-brand" value={form.customerName} onChange={onChange} placeholder="Full name" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label-brand" htmlFor="t-car">Car / Model</label>
                    <input id="t-car" name="carModel" className="form-control-brand" value={form.carModel} onChange={onChange} placeholder="e.g. Honda Civic" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label-brand" htmlFor="t-location">Location</label>
                    <input id="t-location" name="location" className="form-control-brand" value={form.location} onChange={onChange} placeholder="City" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label-brand" htmlFor="t-rating">Rating</label>
                    <select id="t-rating" name="rating" className="form-select-brand" value={form.rating} onChange={onChange}>
                      {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label-brand" htmlFor="t-image">Avatar Image URL (Optional)</label>
                    <input id="t-image" name="customerImage" className="form-control-brand" value={form.customerImage} onChange={onChange} placeholder="https://... or /images/avatars/your-photo.jpg" />
                  
                  </div>
                  <div className="col-12">
                    <label className="form-label-brand" htmlFor="t-review">Your Review *</label>
                    <textarea id="t-review" name="review" rows="4" className="form-control-brand contact-textarea" value={form.review} onChange={onChange} placeholder="Tell us about your experience..." />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn-brand btn-brand-primary" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
