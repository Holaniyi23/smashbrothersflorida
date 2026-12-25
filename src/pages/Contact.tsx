import { useEffect, useState } from 'react';
import { contact, site } from '../constants/content';
import { subscribeNewsletter } from '../services/forms';
import { Button } from '../components/common/Button';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    document.title = 'Contact | Smash Brothers Florida';
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-[90vh] flex flex-col">
      <section className="relative py-24 lg:py-32 bg-[var(--color-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-navy)]/85" />
        <div className="relative z-10 container text-center">
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[var(--color-red-deep)] text-[var(--color-gold)] text-xs font-black uppercase tracking-widest rope-border">Get in Touch</span>
          <h1 className="heading-lg text-[var(--color-white)] mb-6 leading-none reveal">{contact.heading}</h1>
          <p className="body-lg text-[var(--color-white)]/90 max-w-2xl mx-auto mb-12 reveal">
            Catering questions, event bookings, or just want to say hi? Reach out below.
          </p>
        </div>
      </section>

      <section className="section-lg bg-[var(--color-cream)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="reveal space-y-8">
              <h2 className="heading-sm text-[var(--color-navy)] mb-4">Contact Details</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded bg-[var(--color-navy)] text-[var(--color-white)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--color-navy)]">Email</p>
                    <a href={`mailto:${site.email}`} className="text-[var(--color-red-deep)] hover:underline">{site.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded bg-[var(--color-navy)] text-[var(--color-white)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707 1.707L11 19" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--color-navy)]">Phone</p>
                    <a href={site.phoneTel} className="text-[var(--color-red-deep)] hover:underline">{site.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded bg-[var(--color-navy)] text-[var(--color-white)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-2.828-2.828a1 1 0 01-1.414-1.414l2.828-2.828a1 1 0 011.414 1.414L10.414 17a1 1 0 01-1.414 0l-4.243-4.243a1 1 0 011.414-1.414l2.828 2.828a1 1 0 011.414 1.414L5.586 16z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--color-navy)]">Location</p>
                    <p>{site.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded bg-[var(--color-navy)] text-[var(--color-white)]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--color-navy)]">Instagram</p>
                    <a href={site.instagram} target="_blank" rel="noreferrer" className="text-[var(--color-red-deep)] hover:underline">@smashbrothersflorida</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <form onSubmit={(e) => {
                e.preventDefault();
                setStatus('loading');
                const input = document.getElementById('contact-newsletter-email') as HTMLInputElement;
                if (input?.value) {
                  subscribeNewsletter(input.value).then((r) => {
                    setStatus(r.ok ? 'success' : 'error');
                    setMessage(r.message);
                  });
                }
              }} className="space-y-4 rope-border p-2 bg-[var(--color-navy)]">
                <div className="relative p-6 bg-[var(--color-white)]">
                  <h3 className="font-black text-[var(--color-navy)] mb-6 uppercase tracking-wider text-sm">Catering Inquiry</h3>
                  <div className="grid gap-4">
                    <input name="name" placeholder="Full name" type="text" required className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <input name="email" placeholder="Email" type="email" required className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <input name="phone" placeholder="Phone" type="tel" className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <input name="eventDate" placeholder="Event date" type="date" className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <input name="location" placeholder="Event location" className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <input name="guestCount" placeholder="Guest count" type="number" min="1" className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                    <textarea name="message" placeholder="Tell us about your event" rows={4} className="w-full px-3 py-2 rounded border border-[var(--color-navy)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
                  </div>
                  <Button type="submit" variant="primary" className="w-full py-3 mt-4 text-sm font-black uppercase tracking-widest disabled:opacity-50 disabled:pointer-events-none" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending…' : 'Send Inquiry'}
                  </Button>
                  {status === 'success' && (
                    <p className="mt-4 text-sm text-[var(--color-green)] font-semibold">{message || 'Thank you! Your inquiry has been sent.'}</p>
                  )}
                  {status === 'error' && (
                    <p className="mt-4 text-sm text-[var(--color-red)] font-semibold">{message || 'Submission failed. Please try again.'}</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-navy)] py-16 text-center">
        <div className="container">
          <h3 className="text-sm font-black uppercase tracking-wider text-[var(--color-gold)] mb-4 reveal">Let's be friends</h3>
          <p className="text-sm text-[var(--color-gold)]/80 mb-6 reveal">{site.newsletterSupport}</p>
          <form id="footer-newsletter" onSubmit={(e) => {
            e.preventDefault();
            const input = document.getElementById('footer-newsletter-email') as HTMLInputElement;
            if (input?.value) {
              const btn = document.getElementById('footer-newsletter-btn') as HTMLButtonElement;
              const original = btn.textContent;
              btn.textContent = site.newsletterThanks;
              btn.disabled = true;
              input.disabled = true;
              setTimeout(() => { btn.textContent = original; btn.disabled = false; input.disabled = false; input.value = ''; }, 2000);
            }
          }} className="flex flex-col sm:flex-row gap-2 max-w-xs mx-auto reveal" style={{ animationDelay: '0.1s' }}>
            <input id="footer-newsletter-email" type="email" placeholder="Email Address" required className="flex-1 px-4 py-2.5 rounded-full bg-[var(--color-white)]/[0.05] border border-[var(--color-gold)]/20 text-[var(--color-white)] placeholder-[var(--color-gold)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]" />
            <button id="footer-newsletter-btn" type="submit" className="px-6 py-2.5 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] font-semibold hover:bg-[var(--color-red)] transition-colors">Sign Up</button>
          </form>
        </div>
      </section>
    </div>
  );
}
