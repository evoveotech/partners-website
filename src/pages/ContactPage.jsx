import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PhoneInput } from 'react-international-phone';
import { useToast } from '@/components/ui/use-toast';
import 'react-international-phone/style.css';
import { OrganizationSchema, WebPageSchema, BreadcrumbSchema } from '@/components/StructuredData';

const SERVICE_TYPES = [
  'Web Development',
  'Mobile Apps',
  'Cloud Solutions',
  'Shopify/WordPress Websites',
  'AI/ML Integration',
  'UI/UX Design',
  'Consulting',
  'Other',
];

const CHANNELS = [
  { label: 'Email', value: 'info@partners.com', href: 'mailto:info@partners.com' },
  { label: 'Phone / WhatsApp', value: '+91 6582519480', href: 'tel:+916582519480' },
];

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    company: '',
    serviceType: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    const trimmedFullName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const phoneDigits = formData.phone.replace(/\D/g, '');
    const trimmedMessage = formData.message.trim();

    if (!trimmedFullName) newErrors.fullName = 'Full name is required';
    else if (trimmedFullName.length < 2) newErrors.fullName = 'Must be at least 2 characters';
    else if (!/^[a-zA-Z\s'-]+$/.test(trimmedFullName)) newErrors.fullName = 'Letters, spaces, hyphens only';

    if (!trimmedEmail) newErrors.email = 'Email is required';
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmedEmail)) newErrors.email = 'Enter a valid email address';

    if (!phoneDigits) newErrors.phone = 'Phone number is required';
    else if (phoneDigits.length < 7) newErrors.phone = 'Phone number is too short';

    if (!formData.serviceType) newErrors.serviceType = 'Select a service type';

    if (!trimmedMessage) newErrors.message = 'Message is required';
    else if (trimmedMessage.length < 10) newErrors.message = 'At least 10 characters';
    else if (trimmedMessage.length > 1000) newErrors.message = 'Less than 1000 characters';

    if (formData.company.trim().length > 100) newErrors.company = 'Company name too long';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast({ title: 'Error', description: 'Please fill in all required fields correctly.', variant: 'destructive' });
      return;
    }

    const whatsappMessage = `*Hello Partners, I have a new inquiry:*

*Name:* ${formData.fullName.trim()}
*Email:* ${formData.email.trim()}
*Phone:* ${formData.phone}
*Location:* ${formData.location.trim() || 'Not specified'}
*Company / Business:* ${formData.company.trim() || 'Not specified'}
*Service Type:* ${formData.serviceType}
*Message:*
${formData.message.trim()}`;

    window.open(`https://wa.me/916582519480?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    toast({ title: 'Redirecting to WhatsApp', description: 'Opening WhatsApp to send your message...' });
    setFormData({ fullName: '', email: '', phone: '', location: '', company: '', serviceType: '', message: '' });
  };

  return (
    <>
      <Helmet>
        <title>Contact — Partners</title>
        <meta name="description" content="Start a project with Partners. Tell us what you're building — we reply within one business day." />
        <link rel="canonical" href="https://partners.com/contact" />
      </Helmet>
      <OrganizationSchema />
      <WebPageSchema title="Contact — Partners" description="Start a project with Partners." url="https://partners.com/contact" />
      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://partners.com' }, { name: 'Contact', url: 'https://partners.com/contact' }]} />

      <section className="page-hero">
        <div className="shell">
          <span className="eyebrow">Contact</span>
          <h1 className="h1" style={{ marginTop: 20 }}>
            Tell us what<br />you&apos;re <span className="accent">building.</span>
          </h1>
          <p className="lede">
            A short note is enough — we reply within one business day.
            The form opens WhatsApp with your message pre-filled.
          </p>
        </div>
      </section>

      <section style={{ padding: '64px 0 96px' }}>
        <div className="shell" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)', gap: 1, border: '1px solid var(--line)', background: 'var(--line)' }}>
          {/* form */}
          <form onSubmit={handleSubmit} style={{ background: 'var(--bg)', padding: 'clamp(28px, 4vw, 48px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
              <div className="field">
                <label htmlFor="fullName">Full name *</label>
                <input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
              <div className="field">
                <label>Phone *</label>
                <PhoneInput
                  defaultCountry="in"
                  value={formData.phone}
                  onChange={(phone) => {
                    setFormData((prev) => ({ ...prev, phone }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
              <div className="field">
                <label htmlFor="location">Location</label>
                <input id="location" name="location" value={formData.location} onChange={handleChange} placeholder="City, Country" />
              </div>
              <div className="field">
                <label htmlFor="company">Company / Business</label>
                <input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Company name" />
                {errors.company && <span className="error-text">{errors.company}</span>}
              </div>
              <div className="field">
                <label htmlFor="serviceType">Service type *</label>
                <select id="serviceType" name="serviceType" value={formData.serviceType} onChange={handleChange}>
                  <option value="">Select a service</option>
                  {SERVICE_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.serviceType && <span className="error-text">{errors.serviceType}</span>}
              </div>
            </div>
            <div className="field" style={{ marginTop: 24 }}>
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} placeholder="Tell us about your project — goals, timeline, anything useful." />
              {errors.message && <span className="error-text">{errors.message}</span>}
            </div>
            <button type="submit" className="btn btn-accent" style={{ marginTop: 32 }}>
              Send via WhatsApp ↗
            </button>
          </form>

          {/* info panel */}
          <aside style={{ background: 'var(--surface)', padding: 'clamp(28px, 4vw, 48px)', display: 'flex', flexDirection: 'column', gap: 0 }}>
            <span className="eyebrow">Direct channels</span>
            <div style={{ marginTop: 32 }}>
              {CHANNELS.map((c) => (
                <div key={c.label} style={{ padding: '18px 0', borderTop: '1px solid var(--line)' }}>
                  <div className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                    {c.label}
                  </div>
                  {c.href ? (
                    <a href={c.href} className="underline-link" style={{ display: 'inline-block', marginTop: 8, fontSize: '1rem', fontWeight: 600 }}>
                      {c.value}
                    </a>
                  ) : (
                    <div style={{ marginTop: 8, fontSize: '1rem', fontWeight: 600 }}>{c.value}</div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 40 }}>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                Prefer a call? Book a free 30-minute consultation and we&apos;ll walk
                through your project together.
              </p>
              <a href="https://calendly.com/business-vasundhara/30min" target="_blank" rel="noreferrer" className="btn" style={{ marginTop: 16 }}>
                Book a call ↗
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
