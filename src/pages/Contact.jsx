import { useState } from 'react';
import { toast } from 'react-toastify';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import { COMPANY } from '../data/company';
import { validateContact } from '../utils/validators';
import { contactService } from '../services/contactService';
import { getErrorMessage } from '../services/api';
import { carImages } from '../data/carImages';
import './Contact.css';

const initial = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateContact(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please fix the highlighted fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await contactService.submit(form);
      setForm(initial);
      setErrors({});
      toast.success('Message sent successfully. We will get back to you soon.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to send message. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s Talk About"
        highlight="Your Build"
        description="Have a question, need a quote, or ready to start your car transformation? Reach out — our team is here to help."
        image={carImages.heroCultus}
      />

      <section className="section section-light">
        <div className="container-custom">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <SectionHeading
                kicker="Get In Touch"
                title="Contact"
                highlight="Information"
                subtitle="Visit our studio, give us a call, or send a message. We’ll help you plan the right upgrades for your vehicle."
              />

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon"><MapPin size={22} /></div>
                  <div>
                    <h4>Studio Address</h4>
                    <p>{COMPANY.address}</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Phone size={22} /></div>
                  <div>
                    <h4>Phone</h4>
                    <p><a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{COMPANY.phone}</a></p>
                    <p><a href={`tel:${COMPANY.phoneSecondary.replace(/\s/g, '')}`}>{COMPANY.phoneSecondary}</a></p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Mail size={22} /></div>
                  <div>
                    <h4>Email</h4>
                    <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
                    <p><a href={`mailto:${COMPANY.bookingsEmail}`}>{COMPANY.bookingsEmail}</a></p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Clock size={22} /></div>
                  <div>
                    <h4>Business Hours</h4>
                    {COMPANY.hours.map((h) => (
                      <p key={h.days}><span className="contact-hours-day">{h.days}:</span> {h.time}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-map">
                <iframe
                  title="APEX AUTOWERKS location map"
                  src={COMPANY.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form-wrap">
                <div className="contact-form-head">
                  <div className="contact-form-head-icon"><MessageSquare size={22} /></div>
                  <div>
                    <h3>Send Us a Message</h3>
                    <p>Fill out the form and we’ll respond as soon as possible.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label-brand" htmlFor="name">Your Name *</label>
                      <input id="name" name="name" className={`form-control-brand ${errors.name ? 'is-invalid' : ''}`} value={form.name} onChange={handleChange} placeholder="Full name" />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-brand" htmlFor="email">Email Address *</label>
                      <input id="email" name="email" type="email" className={`form-control-brand ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={handleChange} placeholder="you@example.com" />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-brand" htmlFor="phone">Phone Number *</label>
                      <input id="phone" name="phone" className={`form-control-brand ${errors.phone ? 'is-invalid' : ''}`} value={form.phone} onChange={handleChange} placeholder="+92 300 1234567" />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-brand" htmlFor="subject">Subject *</label>
                      <select id="subject" name="subject" className={`form-select-brand ${errors.subject ? 'is-invalid' : ''}`} value={form.subject} onChange={handleChange}>
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Service Quote">Service Quote</option>
                        <option value="Appointment">Appointment</option>
                        <option value="Budget Estimate">Budget Estimate</option>
                        <option value="Offers">Offers & Packages</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.subject && <span className="form-error">{errors.subject}</span>}
                    </div>
                    <div className="col-12">
                      <label className="form-label-brand" htmlFor="message">Message *</label>
                      <textarea id="message" name="message" rows="6" className={`form-control-brand contact-textarea ${errors.message ? 'is-invalid' : ''}`} value={form.message} onChange={handleChange} placeholder="Tell us how we can help..." />
                      {errors.message && <span className="form-error">{errors.message}</span>}
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-brand btn-brand-primary" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : <><Send size={16} /> Send Message</>}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
