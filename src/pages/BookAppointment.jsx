import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CalendarDays, CheckCircle2, CarFront, User, Mail, Phone, FileText } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import { carBrands, carYears, timeSlots } from '../data/cars';
import { validateBooking } from '../utils/validators';
import { formatPrice, todayISO } from '../utils/format';
import { carImages } from '../data/carImages';
import { serviceService } from '../services/serviceService';
import { offerService } from '../services/offerService';
import { appointmentService } from '../services/appointmentService';
import { getErrorMessage } from '../services/api';
import './BookAppointment.css';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  carBrand: '',
  carModel: '',
  carYear: '',
  registrationNumber: '',
  serviceId: '',
  category: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
};

const CATEGORY_OPTIONS = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'performance', label: 'Performance' },
  { id: 'care', label: 'Car Care' },
];

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [services, setServices] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState('');
  const [availability, setAvailability] = useState(null);
  const [loadingAvailability, setLoadingAvailability] = useState(false);

  const selectedService = useMemo(
    () => services.find((s) => (s.id || s.slug) === form.serviceId),
    [services, form.serviceId]
  );
  const selectedOffer = useMemo(() => {
    const offerParam = searchParams.get('offer');
    return offers.find((o) => (o.id || o.slug) === offerParam) || null;
  }, [offers, searchParams]);

  const models = useMemo(() => {
    const found = carBrands.find((b) => b.name === form.carBrand);
    return found ? found.models : [];
  }, [form.carBrand]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoadingData(true);
      setDataError('');
      try {
        const [servicesData, offersData] = await Promise.all([
          serviceService.list(),
          offerService.listActive().catch(() => []),
        ]);
        if (!mounted) return;
        const list = servicesData?.services || [];
        setServices(list);
        setOffers(offersData || []);

        const serviceParam = searchParams.get('service');
        const categoryParam = searchParams.get('category');
        const matched = list.find((s) => (s.id || s.slug) === serviceParam);
        setForm((prev) => ({
          ...prev,
          serviceId: matched ? (matched.id || matched.slug) : prev.serviceId,
          category: matched ? (matched.category || matched.categoryKey) : (categoryParam || prev.category),
        }));
      } catch (err) {
        if (mounted) setDataError(getErrorMessage(err, 'Failed to load booking data.'));
      } finally {
        if (mounted) setLoadingData(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    async function loadAvailability() {
      if (!form.preferredDate) {
        setAvailability(null);
        return;
      }
      setLoadingAvailability(true);
      try {
        const data = await appointmentService.getAvailability(form.preferredDate);
        if (mounted) setAvailability(data);
      } catch {
        if (mounted) setAvailability(null); // non-blocking; backend still validates conflicts
      } finally {
        if (mounted) setLoadingAvailability(false);
      }
    }
    loadAvailability();
    return () => { mounted = false; };
  }, [form.preferredDate]);

  const bookedSlots = useMemo(() => {
    const slots = availability?.slots || [];
    return new Set(slots.filter((s) => s.available === false).map((s) => s.time));
  }, [availability]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'carBrand') next.carModel = '';
      if (name === 'serviceId') {
        const svc = services.find((s) => (s.id || s.slug) === value);
        next.category = svc ? (svc.category || svc.categoryKey) : prev.category;
      }
      if (name === 'preferredDate') next.preferredTime = '';
      return next;
    });
    setErrors((prev) => {
      if (!prev[name] && !(name === 'carBrand' && prev.carModel) && !(name === 'preferredDate' && prev.preferredTime)) return prev;
      const copy = { ...prev };
      delete copy[name];
      if (name === 'carBrand') delete copy.carModel;
      if (name === 'preferredDate') delete copy.preferredTime;
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateBooking(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please fix the highlighted fields before submitting.');
      return;
    }

    const service = services.find((s) => (s.id || s.slug) === form.serviceId);
    const payload = {
      customerName: form.fullName.trim(),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      carBrand: form.carBrand,
      carModel: form.carModel,
      carYear: form.carYear,
      registrationNumber: form.registrationNumber.trim(),
      selectedService: form.serviceId,
      serviceId: form.serviceId,
      modificationCategory: form.category,
      category: form.category,
      appointmentDate: form.preferredDate,
      preferredDate: form.preferredDate,
      appointmentTime: form.preferredTime,
      preferredTime: form.preferredTime,
      message: form.message.trim(),
      sourceOffer: selectedOffer?.title || '',
      offerTitle: selectedOffer?.title || '',
    };

    setIsSubmitting(true);
    try {
      const appointment = await appointmentService.create(payload);
      const summary = {
        ref: appointment?.reference || appointment?.id || 'APX-BOOKING',
        ...form,
        serviceName: service ? (service.name || service.title) : form.serviceId,
        servicePrice: service ? (service.price ?? service.startingPrice) : null,
        offerTitle: selectedOffer ? selectedOffer.title : null,
        appointmentDate: appointment?.appointmentDate || form.preferredDate,
        appointmentTime: appointment?.appointmentTime || form.preferredTime,
        status: appointment?.status || 'Pending',
        submittedAt: new Date().toLocaleString('en-GB'),
      };
      setConfirmation(summary);
      toast.success('Appointment request submitted successfully. We will confirm your slot shortly.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const status = err?.status;
      if (status === 409) {
        toast.error('This time slot is already booked. Please choose another date or time.');
        setErrors((prev) => ({ ...prev, preferredTime: 'This slot is already booked. Please choose another time.' }));
      } else {
        toast.error(getErrorMessage(err, 'Failed to submit appointment. Please try again.'));
      }
      // Keep form values on failure.
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewBooking = () => {
    setConfirmation(null);
    setForm(initialForm);
    setErrors({});
    setAvailability(null);
  };

  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title="Schedule Your"
        highlight="Car Transformation"
        description="Tell us about your vehicle and the service you need. Our team will confirm your appointment and provide a clear estimate."
        image={carImages.heroSwift}
      />

      <section className="section section-light">
        <div className="container-custom">
          {confirmation ? (
            <div className="booking-confirmation">
              <div className="booking-confirmation-icon">
                <CheckCircle2 size={34} />
              </div>
              <p className="section-kicker justify-content-center">Booking Request Received</p>
              <h2 className="booking-confirmation-title">Your Appointment is <span className="text-accent">Submitted</span></h2>
              <p className="booking-confirmation-text">
                Thank you, <strong>{confirmation.fullName}</strong>. Your appointment request has been saved. Our team will contact you to confirm the final slot and quotation.
              </p>

              <div className="booking-confirmation-ref">
                <span>Reference</span>
                <strong>{confirmation.ref}</strong>
              </div>

              <div className="row g-4 mt-1 text-start">
                <div className="col-md-6">
                  <div className="booking-summary-card">
                    <h3 className="booking-summary-title"><User size={18} /> Customer Details</h3>
                    <ul className="booking-summary-list">
                      <li><span>Name</span><strong>{confirmation.fullName}</strong></li>
                      <li><span>Email</span><strong>{confirmation.email}</strong></li>
                      <li><span>Phone</span><strong>{confirmation.phone}</strong></li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="booking-summary-card">
                    <h3 className="booking-summary-title"><CarFront size={18} /> Vehicle & Service</h3>
                    <ul className="booking-summary-list">
                      <li><span>Vehicle</span><strong>{confirmation.carBrand} {confirmation.carModel} ({confirmation.carYear})</strong></li>
                      <li><span>Service</span><strong>{confirmation.serviceName}</strong></li>
                      <li><span>Category</span><strong style={{ textTransform: 'capitalize' }}>{confirmation.category}</strong></li>
                      {confirmation.registrationNumber && <li><span>Reg. No.</span><strong>{confirmation.registrationNumber}</strong></li>}
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="booking-summary-card">
                    <h3 className="booking-summary-title"><CalendarDays size={18} /> Appointment</h3>
                    <ul className="booking-summary-list">
                      <li><span>Preferred Date</span><strong>{confirmation.appointmentDate}</strong></li>
                      <li><span>Preferred Time</span><strong>{confirmation.appointmentTime}</strong></li>
                      <li><span>Status</span><strong>{confirmation.status}</strong></li>
                      {confirmation.offerTitle && <li><span>Offer</span><strong>{confirmation.offerTitle}</strong></li>}
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="booking-summary-card">
                    <h3 className="booking-summary-title"><FileText size={18} /> Notes</h3>
                    <p className="booking-summary-note">{confirmation.message || 'No additional message provided.'}</p>
                    <p className="booking-summary-submitted">Submitted: {confirmation.submittedAt}</p>
                  </div>
                </div>
              </div>

              <div className="booking-confirmation-actions">
                <button type="button" className="btn-brand btn-brand-primary" onClick={handleNewBooking}>Book Another Appointment</button>
                <Link to="/services" className="btn-brand btn-brand-outline-dark">Explore Services</Link>
              </div>
            </div>
          ) : (
            <div className="row g-4 g-lg-5">
              <div className="col-lg-7">
                <SectionHeading
                  kicker="Appointment Form"
                  title="Book Your"
                  highlight="Visit"
                  subtitle="Fill in the details below and we’ll confirm your appointment slot. Fields marked * are required."
                />

                {dataError && (
                  <div className="alert alert-danger" role="alert">
                    {dataError}
                  </div>
                )}

                <form className="booking-form" onSubmit={handleSubmit} noValidate>
                  <div className="booking-form-block">
                    <h3 className="booking-block-title"><User size={18} /> Personal Information</h3>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="fullName">Full Name *</label>
                        <input id="fullName" name="fullName" className={`form-control-brand ${errors.fullName ? 'is-invalid' : ''}`} value={form.fullName} onChange={handleChange} placeholder="e.g. Ahmed Raza" />
                        {errors.fullName && <span className="form-error">{errors.fullName}</span>}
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
                    </div>
                  </div>

                  <div className="booking-form-block">
                    <h3 className="booking-block-title"><CarFront size={18} /> Vehicle Details</h3>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="carBrand">Car Brand *</label>
                        <select id="carBrand" name="carBrand" className={`form-select-brand ${errors.carBrand ? 'is-invalid' : ''}`} value={form.carBrand} onChange={handleChange}>
                          <option value="">Select brand</option>
                          {carBrands.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
                        </select>
                        {errors.carBrand && <span className="form-error">{errors.carBrand}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="carModel">Car Model *</label>
                        <select id="carModel" name="carModel" className={`form-select-brand ${errors.carModel ? 'is-invalid' : ''}`} value={form.carModel} onChange={handleChange} disabled={!form.carBrand}>
                          <option value="">{form.carBrand ? 'Select model' : 'Select brand first'}</option>
                          {models.map((m) => <option key={m} value={m}>{m}</option>)}
                        </select>
                        {errors.carModel && <span className="form-error">{errors.carModel}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="carYear">Manufacturing Year *</label>
                        <select id="carYear" name="carYear" className={`form-select-brand ${errors.carYear ? 'is-invalid' : ''}`} value={form.carYear} onChange={handleChange}>
                          <option value="">Select year</option>
                          {carYears().map((y) => <option key={y} value={y}>{y}</option>)}
                        </select>
                        {errors.carYear && <span className="form-error">{errors.carYear}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="registrationNumber">Registration Number (Optional)</label>
                        <input id="registrationNumber" name="registrationNumber" className="form-control-brand" value={form.registrationNumber} onChange={handleChange} placeholder="e.g. LEA-1234" />
                      </div>
                    </div>
                  </div>

                  <div className="booking-form-block">
                    <h3 className="booking-block-title"><CalendarDays size={18} /> Service & Schedule</h3>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="serviceId">Select Service *</label>
                        <select id="serviceId" name="serviceId" className={`form-select-brand ${errors.serviceId ? 'is-invalid' : ''}`} value={form.serviceId} onChange={handleChange} disabled={loadingData}>
                          <option value="">{loadingData ? 'Loading services...' : 'Choose a service'}</option>
                          {services.map((s) => <option key={s._id || s.id || s.slug} value={s.id || s.slug}>{s.name || s.title}</option>)}
                        </select>
                        {errors.serviceId && <span className="form-error">{errors.serviceId}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="category">Modification Category *</label>
                        <select id="category" name="category" className={`form-select-brand ${errors.category ? 'is-invalid' : ''}`} value={form.category} onChange={handleChange}>
                          <option value="">Select category</option>
                          {CATEGORY_OPTIONS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                        {errors.category && <span className="form-error">{errors.category}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="preferredDate">Preferred Date *</label>
                        <input id="preferredDate" name="preferredDate" type="date" min={todayISO()} className={`form-control-brand ${errors.preferredDate ? 'is-invalid' : ''}`} value={form.preferredDate} onChange={handleChange} />
                        {errors.preferredDate && <span className="form-error">{errors.preferredDate}</span>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label-brand" htmlFor="preferredTime">Preferred Time Slot *</label>
                        <select id="preferredTime" name="preferredTime" className={`form-select-brand ${errors.preferredTime ? 'is-invalid' : ''}`} value={form.preferredTime} onChange={handleChange}>
                          <option value="">{loadingAvailability ? 'Checking availability...' : 'Select a time slot'}</option>
                          {timeSlots.map((t) => {
                            const booked = bookedSlots.has(t);
                            return <option key={t} value={t} disabled={booked}>{t}{booked ? ' (Booked)' : ''}</option>;
                          })}
                        </select>
                        {errors.preferredTime && <span className="form-error">{errors.preferredTime}</span>}
                      </div>
                      <div className="col-12">
                        <label className="form-label-brand" htmlFor="message">Additional Message (Optional)</label>
                        <textarea id="message" name="message" rows="4" className={`form-control-brand booking-textarea ${errors.message ? 'is-invalid' : ''}`} value={form.message} onChange={handleChange} placeholder="Tell us about your goals, preferred style, or any questions..." />
                        {errors.message && <span className="form-error">{errors.message}</span>}
                        <span className="form-hint">Max 600 characters. Mention any special requests or concerns.</span>
                      </div>
                    </div>
                  </div>

                  <div className="booking-form-actions">
                    <button type="submit" className="btn-brand btn-brand-primary" disabled={isSubmitting || loadingData}>
                      {isSubmitting ? 'Submitting...' : 'Confirm Appointment Request'}
                    </button>
                    <p className="booking-form-note">By submitting, you agree to be contacted for appointment confirmation. No payment is collected online.</p>
                  </div>
                </form>
              </div>

              <div className="col-lg-5">
                <aside className="booking-aside">
                  <div className="booking-aside-card">
                    <p className="booking-aside-kicker">Booking Summary</p>
                    <h3 className="booking-aside-title">What to Expect</h3>
                    <ul className="booking-aside-steps">
                      <li><span className="booking-step-num">1</span><div><strong>Submit your request</strong><p>Share your vehicle and service details.</p></div></li>
                      <li><span className="booking-step-num">2</span><div><strong>We confirm your slot</strong><p>Our team reviews availability and contacts you.</p></div></li>
                      <li><span className="booking-step-num">3</span><div><strong>Get a clear quote</strong><p>Final pricing is confirmed after inspection.</p></div></li>
                    </ul>
                  </div>

                  <div className="booking-aside-card booking-aside-card-light">
                    <p className="booking-aside-label">Selected Service</p>
                    {selectedService ? (
                      <>
                        <h4 className="booking-selected-name">{selectedService.name || selectedService.title}</h4>
                        <p className="booking-selected-meta">{selectedService.categoryLabel || selectedService.category} &middot; {selectedService.duration || selectedService.estimatedDuration}</p>
                        <p className="booking-selected-price">From {formatPrice(selectedService.price ?? selectedService.startingPrice ?? 0)}</p>
                        <p className="booking-selected-note">Estimate only. Final quote depends on vehicle and parts.</p>
                      </>
                    ) : (
                      <p className="booking-selected-empty">Select a service to see its estimated price and duration here.</p>
                    )}
                    {selectedOffer && (
                      <div className="booking-offer-pill">
                        <span>Offer applied:</span> {selectedOffer.title} ({selectedOffer.discount ?? selectedOffer.discountPercentage}% off)
                      </div>
                    )}
                  </div>

                  <div className="booking-aside-card booking-aside-card-light">
                    <p className="booking-aside-label">Need Help?</p>
                    <p className="booking-help-text">Prefer to talk first? Call or message us and we’ll help you choose the right upgrade.</p>
                    <a className="booking-help-link" href="tel:+923266504035"><Phone size={16} /> +92 326 650 4035</a>
                    <a className="booking-help-link" href="mailto:dh1227420@gmail.com"><Mail size={16} /> dh1227420@gmail.com</a>
                  </div>
                </aside>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
