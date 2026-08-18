"use client";

import { useState } from 'react';

const PACKAGES = [
  'Economy Umrah (14 Nights)',
  'Comfort Umrah (14 Nights)',
  'Premium Family Umrah (14 Nights)',
  'Economy Umrah (20 Nights)',
  'Premium Umrah (20 Nights)',
  'Royal VIP Experience (10 Nights)',
  'Custom / Group Package',
  'Not sure yet',
];

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    travelers: '',
    packageInterest: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Umrah Consultation Request — ${form.name}`);
    const body = encodeURIComponent(
      `New consultation request from liaqathaseebtravels.com\n\n` +
      `Full Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Email: ${form.email}\n` +
      `No. of Travellers: ${form.travelers}\n` +
      `Package Interest: ${form.packageInterest}\n\n` +
      `Message:\n${form.message}`
    );
    window.location.href = `mailto:liaqathaseebpk786@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="container reveal">
        <div className="contact-header">
          <p className="section-label">Begin Your Journey</p>
          <h2 className="section-title">
            Let us prepare a journey worthy of your <em>intention</em>.
          </h2>
          <p className="contact-text">
            Fill in your details and a senior travel advisor will reach out within 24 hours —
            no obligation, no pressure.
          </p>
        </div>

        <div className="contact-layout">
          {/* ---- Form column ---- */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="contact-success">
                <span className="contact-success-icon">✓</span>
                <h3>Your email client is opening!</h3>
                <p>If it didn&apos;t open automatically, email us directly at{' '}
                  <a href="mailto:liaqathaseebpk786@gmail.com">liaqathaseebpk786@gmail.com</a>
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} id="consultation-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+92 300 0000000"
                      required
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="travelers">No. of Travellers *</label>
                    <input
                      id="travelers"
                      name="travelers"
                      type="number"
                      min="1"
                      placeholder="e.g. 4"
                      required
                      value={form.travelers}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="packageInterest">Package Interest</label>
                  <select
                    id="packageInterest"
                    name="packageInterest"
                    value={form.packageInterest}
                    onChange={handleChange}
                  >
                    <option value="">Select a package...</option>
                    {PACKAGES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message / Special Requirements</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us about your travel dates, any special needs for elderly parents, wheelchair requirements, etc."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary form-submit">
                    Send Consultation Request
                  </button>
                  <div className="form-alts">
                    <a href="tel:+923281887646" className="btn btn-outline">Call 0328 1887646</a>
                    <a href="https://wa.me/923281887646" className="btn btn-outline">WhatsApp Us</a>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* ---- Map + office info column ---- */}
          <div className="contact-map-col">
            <div className="contact-map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.4423858987993!2d74.3302452!3d31.539471700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xac753458ca966083%3A0x234bb91325e4104!2sLiaqat%20Haseeb%20Travel%20%26%20Tours%20(Pvt)Ltd.!5e0!3m2!1sen!2s!4v1787081308695!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Liaqat Haseeb Travel & Tours office location on Google Maps"
              />
            </div>

            <div className="contact-office">
              <h4 className="contact-office-title">Visit Our Office</h4>
              <ul className="contact-office-list">
                <li>
                  <span className="office-icon">📍</span>
                  <span>Office No. 40-41, Fero Centre,<br />54-Shadman Market, Lahore, Pakistan</span>
                </li>
                <li>
                  <span className="office-icon">📞</span>
                  <span>
                    <a href="tel:+924235466400">+92 42 3546 6400</a><br />
                    <a href="tel:+923281887646">0328 1887646</a><br />
                    <a href="tel:+923024358407">0302 4358407</a>
                  </span>
                </li>
                <li>
                  <span className="office-icon">✉️</span>
                  <a href="mailto:liaqathaseebpk786@gmail.com">liaqathaseebpk786@gmail.com</a>
                </li>
                <li>
                  <span className="office-icon">🕐</span>
                  <span>Mon – Sat: 9:00 AM – 7:00 PM<br />Sun: 10:00 AM – 4:00 PM</span>
                </li>
              </ul>
              <a
                href="https://maps.app.goo.gl/ysUYNuMDahEp6wiW9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline contact-directions-btn"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

