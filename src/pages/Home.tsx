import { useEffect } from 'react';
import { site, home, testimonials, pressRelease } from '../constants/content';
import { Button } from '../components/common/Button';
import { Marquee } from '../components/common/Marquee';

const TOAST_ORDER_URL = 'https://toast.app/r/smash-brothers-6814-mill-stream-rd/order';

export function Home() {
  useEffect(() => {
    document.title = 'Smash Brothers Florida | Smash Burger Food Truck';
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Marquee text={home.marquee} />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[var(--color-navy)]">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/home-photo.jpg"
            alt="Smash Brothers smash burger food truck"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-[var(--color-navy)]/55 z-10" />
        <div className="relative z-20 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 h-full">
          <div className="lg:w-1/2 text-center lg:text-left reveal">
            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] text-[var(--font-body)] text-xs font-bold uppercase tracking-widest">Now Serving Orlando</span>
            <h1 className="heading-md text-[var(--color-white)] mb-6 leading-none">{home.heroTitle}</h1>
            <p className="body-lg mb-8 max-w-lg mx-auto lg:mx-0">
              Handcrafted smash burgers, slow-cooked pulled pork, crispy fries and tots — made fresh
              to order from a family-owned truck you can't miss.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button as="anchor" href="/menu" variant="primary">
                Explore Our Menu
              </Button>
              <Button as="anchor" href="#find-truck" variant="outline">
                Find Our Truck
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center reveal" style={{ animationDelay: '0.2s' }}>
            <div className="rope-border inline-block p-1 bg-[var(--color-red-deep)]">
              <div className="relative p-8 md:p-16 bg-[var(--color-white)] text-[var(--color-navy)]">
                <span className="block text-[var(--color-red-deep)] font-black text-xs uppercase tracking-widest mb-2">Order Online</span>
                <a
                  href={TOAST_ORDER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-4 rounded-full bg-[var(--color-navy)] text-[var(--color-white)] font-black text-center uppercase tracking-tighter text-lg hover:bg-[var(--color-red)] transition-colors"
                >
                  Order Online →
                </a>
                <p className="mt-4 text-[var(--color-muted)] text-sm leading-relaxed">
                  Official ordering via Toast. Pickup available at the truck.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="featured-menu" className="section-lg bg-[var(--color-cream)]">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="reveal">
              <h2 className="heading-sm text-[var(--color-navy)] mb-3">Featured Menu</h2>
              <p className="text-[var(--color-muted)]">Handcrafted daily. See the full menu.</p>
            </div>
            <Button as="anchor" href="/menu" variant="outline" className="reveal" style={{ animationDelay: '0.1s' }}>
              View Full Menu
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Smash Burger', price: '$10.00', desc: 'Single w/ Cheese', img: '/src/assets/home-photo.jpg' },
              { name: 'Double Smash', price: '$13.00', desc: 'Double w/ Cheese', img: '/src/assets/home-photo.jpg' },
              { name: 'Swamp Burger', price: '$17.00', desc: 'Jalapeno, Pepper Jack, Bacon', img: '/src/assets/home-photo.jpg' },
            ].map((item, i) => (
              <div key={item.name} className="reveal rope-border p-1 bg-[var(--color-navy)]" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <div className="relative group p-6 bg-[var(--color-white)]">
                  <img src={item.img} alt={`${item.name} placeholder — real photo pending`} className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  <h3 className="text-xl font-black text-[var(--color-navy)] mb-1">{item.name}</h3>
                  <p className="text-sm text-[var(--color-muted)] mb-2">{item.desc}</p>
                  <span className="text-[var(--color-red-deep)] font-black">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Our Truck */}
      <section id="find-truck" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <h2 className="heading-sm text-[var(--color-navy)] mb-4">Find Our Truck</h2>
              <p className="body-lg mb-6">
                Smash Brothers is a mobile food truck serving Orlando, Florida. We don't have a fixed
                address — find us at local events and around town.
              </p>
              <p className="text-[var(--color-muted)] text-sm mb-6">
                Current locations and event details are posted on our Instagram.
              </p>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[var(--color-red-deep)] font-black text-lg uppercase tracking-wider hover:underline">
                View on Instagram
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="reveal" style={{ animationDelay: '0.2s' }}>
              <div className="rope-border p-2 bg-[var(--color-navy)]">
                <div className="p-8 md:p-16 bg-[var(--color-white)] text-[var(--color-navy)] text-center">
                  <h3 className="font-black text-2xl mb-2 uppercase">Orlando, FL</h3>
                  <p className="text-[var(--color-muted)] mb-6">Mobile food truck — check Instagram for today's spot.</p>
                  <a href={`https://www.instagram.com/${site.instagram.split('/').pop()}`} target="_blank" rel="noreferrer" className="block px-6 py-3 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] font-black uppercase tracking-wider">Follow for Locations</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catering */}
      <section className="section bg-[var(--color-navy)] text-[var(--color-white)]">
        <div className="container text-center">
          <h2 className="heading-sm mb-6 reveal">Catering & Private Events</h2>
          <p className="body-lg mx-auto max-w-2xl mb-10 reveal">
            Weddings, corporate events, birthdays, and community gatherings. Let Smash Brothers bring
            the smash to your next occasion.
          </p>
          <Button as="anchor" href="/catering" variant="primary" className="reveal" style={{ animationDelay: '0.1s' }}>
            Request Catering
          </Button>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="section bg-[var(--color-cream)]">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="reveal">
              <h2 className="heading-sm text-[var(--color-navy)] mb-4">What People Are Saying</h2>
              <p className="text-[var(--color-muted)]">Real love from real customers.</p>
            </div>
            <Button as="anchor" href="/contact" variant="outline" className="reveal" style={{ animationDelay: '0.1s' }}>
              Share Your Review
            </Button>
          </div>
          <div className="grid gap-8 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <blockquote key={t.author} className="reveal p-8 rounded border border-[var(--color-navy)]/20 bg-white" style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
                <span className="text-[var(--color-gold)] text-4xl mb-2 block">“</span>
                <p className="text-lg italic text-[var(--color-navy)] leading-relaxed mb-4">{t.quote}</p>
                <cite className="font-black text-[var(--color-red-deep)] uppercase tracking-wider text-sm">— {t.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <img src="/src/assets/about-photo.jpg" alt="Smash Brothers family team" className="w-full h-[400px] object-cover rounded-lg shadow-lg" loading="lazy" />
            </div>
            <div className="reveal flex flex-col justify-center" style={{ animationDelay: '0.2s' }}>
              <h2 className="heading-sm text-[var(--color-navy)] mb-4">{home.aboutPreviewHeading}</h2>
              <h3 className="text-xl font-black text-[var(--color-navy)] mb-4">{pressRelease.title}</h3>
              <p className="text-sm uppercase tracking-wider text-[var(--color-red-deep)] font-semibold mb-6">{pressRelease.date}</p>
              <div className="space-y-4 text-[var(--color-muted)] leading-relaxed">
                {pressRelease.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
