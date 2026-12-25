import { useEffect, useState } from 'react';
import { submitCateringForm } from '../services/forms';
import { Button } from '../components/common/Button';

const EVENT_TYPES = ['Wedding', 'Corporate Event', 'Birthday Party', 'Community Event', 'Private Party', 'Other'];

export function Catering() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form));
    setStatus('loading');
    setMessage('');
    const result = await submitCateringForm(data as Record<string, string>);
    setStatus(result.ok ? 'success' : 'error');
    setMessage(result.message);
  };

  useEffect(() => {
    document.title = 'Catering & Private Events | Smash Brothers Florida';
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
      <section className="relative section-lg bg-[var(--color-espresso)] overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-espresso)]/85" />
        <div className="relative z-10 container text-center">
          <span className="eyebrow text-[var(--color-gold)] mb-4 block rope-border inline-block p-1 bg-[var(--color-accent)]">
            Book the Truck
          </span>
          <h1 className="heading-lg text-[var(--color-cream)] mb-6 leading-tight reveal">Catering & Private Events</h1>
          <p className="body-lg text-[var(--color-cream)]/90 max-w-2xl mx-auto mb-12 reveal" style={{ animationDelay: '0.1s' }}>
            Weddings, corporate events, birthdays, and community gatherings. Let us bring the smash to you.
          </p>
          <div className="grid md:grid-cols-3 gap-6 justify-center reveal" style={{ animationDelay: '0.2s' }}>
            {['Private Parties', 'Corporate Events', 'Community Events'].map((t) => (
              <div key={t} className="p-8 rounded border border-[var(--color-gold)]/20 bg-[var(--color-dark-brown)]/30">
                <h3 className="font-[700] text-lg text-[var(--color-cream)] mb-2">{t}</h3>
                <p className="text-sm text-[var(--color-cream)]/70">Available for booking.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-lg bg-[var(--color-cream)]">
        <div className="container max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14">
            <div className="reveal">
              <h2 className="heading-sm text-[var(--color-espresso)] mb-5">Request Catering</h2>
              <p className="body-lg mb-8">
                Tell us about your event and we'll get back to you with availability and pricing.
                Submit the form below â€” real catering inquiries only, no fake submissions.
              </p>
              <div className="space-y-4 text-sm text-[var(--color-muted)]">
                <p>â€¢ Name, email, phone & event details</p>
                <p>â€¢ Date, location & guest count</p>
                <p>â€¢ Any special requests</p>
              </div>
            </div>

            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <form onSubmit={handleSubmit} className="space-y-4 rope-border p-2 bg-[var(--color-espresso)]">
                <div className="relative p-8 bg-[var(--color-white)]">
                  <h3 className="font-[700] text-[var(--color-espresso)] mb-6 uppercase tracking-[0.1em] text-sm">Event Details</h3>
                  <div className="grid gap-4">
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Full Name</label>
                      <input name="name" type="text" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Email Address</label>
                      <input name="email" type="email" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Phone Number</label>
                      <input name="phone" type="tel" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Event Type</label>
                      <select name="eventType" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-[var(--color-white)]">
                        <option value="">Select event type</option>
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Event Date</label>
                      <input name="eventDate" type="date" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Event Location</label>
                      <input name="location" type="text" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Guest Count</label>
                      <input name="guestCount" type="number" min="1" required className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-[600] text-[var(--color-espresso)] mb-1">Additional Information</label>
                      <textarea name="message" rows={4} className="w-full px-3 py-2 rounded border border-[var(--color-dark-brown)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]" />
                    </div>
                  </div>
                  <Button type="submit" variant="primary" className="w-full py-3 mt-4 text-sm font-[700] uppercase tracking-[0.15em] disabled:opacity-50 disabled:pointer-events-none" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sendingâ€¦' : 'Send Inquiry'}
                  </Button>
                  {status === 'success' && (
                    <p className="mt-4 text-sm text-[var(--color-accent)] font-[600]">{message || 'Thank you! Your catering inquiry has been sent.'}</p>
                  )}
                  {status === 'error' && (
                    <p className="mt-4 text-sm text-[var(--color-accent)] font-[600]">{message || 'Submission failed. Please try again.'}</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

