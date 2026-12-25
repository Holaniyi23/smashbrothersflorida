import { useEffect } from 'react';
import { site, testimonials } from '../constants/content';
import { photos } from '../constants/photos';
import { Button } from '../components/common/Button';

const TOAST_ORDER_URL = 'https://toast.app/r/smash-brothers-6814-mill-stream-rd/order';

export function Home() {
  useEffect(() => {
    document.title = 'Smash Brothers Florida | Smash Burger Food Truck';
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
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative section-lg bg-[var(--color-espresso)] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={photos.heroBurger}
            alt="Supporting photography: a juicy double smash burger with melted cheese on a toasted bun"
            className="w-full h-full object-cover object-center opacity-70"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-[var(--color-espresso)]/60 to-[var(--color-espresso)]/95 z-10" />
        <div className="relative z-20 container px-4">
          <div className="max-w-2xl reveal" style={{ animationDelay: '0.1s' }}>
            <span className="eyebrow text-[var(--color-gold)] mb-4 block">Smash Brothers Florida</span>
            <h1 className="heading-lg text-[var(--color-cream)] mb-6 leading-tight">
              A little messy. A lot delicious.
            </h1>
            <p className="body-lg text-[var(--color-cream)]/90 mb-10 max-w-lg">
              Family-owned smash burger food truck in Orlando, Florida. Handcrafted burgers, slow-cooked pulled
              pork, crispy fries, and tots — made fresh to order.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button as="anchor" href="/menu" variant="outline" className="px-8 py-3.5 text-base font-[700] tracking-[0.08em] border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)]">
                Explore the Menu
              </Button>
              <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="primary" className="px-8 py-3.5 text-base font-[700] tracking-[0.08em] shadow-lg shadow-black/30">
                Order Online
              </Button>
              <Button as="anchor" href="#find-truck" variant="ghost" className="px-8 py-3.5 text-base font-[700] tracking-[0.08em]">
                Find Our Truck
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Find Our Truck */}
      <section id="find-truck" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <h2 className="heading-md text-[var(--color-espresso)] mb-5">Find Our Truck</h2>
              <p className="body-lg mb-8">
                Smash Brothers is a mobile food truck serving Orlando, Florida. We don't have a fixed address —
                find us at local events and around town.
              </p>
              <p className="text-[var(--color-muted)] text-sm mb-8">
                Current locations and event details are posted on our Instagram.
              </p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-white)] text-[var(--color-espresso)] font-[700] text-sm tracking-[0.08em] rounded-xl hover:bg-[var(--color-gold)] hover:text-[var(--color-white)] transition-all shadow-lg shadow-black/20"
              >
                Follow Us on Instagram
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="reveal" style={{ animationDelay: '0.3s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-espresso)]">
                <img
                  src="/assets/home-photo.jpg"
                  alt="Official Smash Brothers food truck photo"
                  className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand introduction */}
      <section id="brand-intro" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <h2 className="heading-md text-[var(--color-espresso)] mb-5">More than a food truck.</h2>
              <p className="body-lg mb-6">
                Smash Brothers Florida is a family-operated mobile food truck serving up delicious smash burgers,
                mouth-watering pulled pork, crispy tots, fries, and all the fixings. Built on a dream and a second
                chance, every burger is crafted with care right here in Orlando.
              </p>
              <p className="body-lg mb-8">
                We're passionate about serving the community and giving back â€” providing second chances and
                opportunities for growth.
              </p>
              <div className="flex gap-4">
                <Button as="anchor" href="/menu" variant="outline">View Menu</Button>
                <Button as="anchor" href="/catering" variant="ghost">Book Catering</Button>
              </div>
            </div>
            <div className="reveal" style={{ animationDelay: '0.3s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-espresso)]">
                <img
                  src="/assets/about-photo.jpg"
                  alt="Official Smash Brothers family team photo"
                  className="w-full h-[500px] object-cover rounded-lg"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature burger showcase */}
      <section id="signature" className="section bg-[var(--color-dark-brown)] text-[var(--color-cream)]">
        <div className="container">
          <div className="text-center mb-16 reveal" style={{ animationDelay: '0.1s' }}>
            <h2 className="heading-md mb-4">Signature Burgers</h2>
            <p className="text-[var(--color-cream)]/80">Handcrafted daily, smashed fresh.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                name: 'Single w/ Cheese',
                price: '$10.00',
                desc: 'Add ons: Lettuce, Tomato, Onion, Bacon, Pickles, & Burger Sauce.',
                img: photos.smashBurger,
              },
              {
                name: 'Double w/ Cheese',
                price: '$13.00',
                desc: 'Add ons: Lettuce, Tomato, Onion, Bacon, Pickles, & Burger Sauce.',
                img: photos.doubleBurger,
              },
              {
                name: 'Swamp Burger',
                price: '$17.00',
                desc: 'Grilled Jalapeno, Pepper Jack Cheese, Bacon, Cream Cheese, & Burger Sauce.',
                img: photos.swampBurger,
              },
            ].map((item) => (
              <div
                key={item.name}
                className="reveal rope-border p-1 bg-[var(--color-espresso)]"
                style={{ animationDelay: `${0.2 + 0.1 * [item.name].length / 10}s` }}
              >
                <div className="relative p-0 overflow-hidden">
                  <div className="aspect-[4/5] overflow-hidden bg-[var(--color-dark-brown)]">
                    <img
                      src={item.img}
                      alt={`Supporting photography: ${item.name}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded bg-[var(--color-accent)] text-[var(--color-white)] text-xs font-[800] uppercase tracking-[0.1em]">
                    {item.price}
                  </span>
                </div>
                <div className="p-6 pt-4">
                  <h3 className="text-xl font-[700] text-[var(--color-cream)] mb-2">{item.name}</h3>
                  <p className="text-sm text-[var(--color-cream)]/70 leading-relaxed mb-4">{item.desc}</p>
                  <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="ghost" className="text-[12px] px-4 py-2 uppercase tracking-[0.15em]">
                    Order â†’
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 reveal" style={{ animationDelay: '0.5s' }}>
            <p className="text-[var(--color-cream)]/70">Full menu available online.</p>
            <Button as="anchor" href="/menu" variant="outline" className="mt-4">View Full Menu</Button>
          </div>
        </div>
      </section>

      {/* Food experience */}
      <section id="food-experience" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal order-2 lg:order-1" style={{ animationDelay: '0.1s' }}>
              <div className="rope-border inline-block p-1 bg-[var(--color-accent)] mb-6">
                <span className="block px-4 py-2 bg-[var(--color-cream)] text-[var(--color-espresso)] font-[800] text-xs uppercase tracking-[0.1em]">The Craft</span>
              </div>
              <h2 className="heading-md text-[var(--color-espresso)] mb-5">Made on the flat-top.</h2>
              <p className="body-lg mb-8">
                Every smash burger starts with fresh beef pressed hard on a hot flat-top grill. Crispy edges,
                melted cheddar, toasted brioche â€” built to order and served fresh off the truck.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-[var(--color-muted)]">
                  <svg className="w-5 h-5 flex-shrink-0 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Freshly smashed patties
                </li>
                <li className="flex items-start gap-3 text-[var(--color-muted)]">
                  <svg className="w-5 h-5 flex-shrink-0 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Melted American & cheddar
                </li>
                <li className="flex items-start gap-3 text-[var(--color-muted)]">
                  <svg className="w-5 h-5 flex-shrink-0 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Toasted brioche buns
                </li>
              </ul>
            </div>
            <div className="reveal order-1 lg:order-2" style={{ animationDelay: '0.3s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-espresso)]">
                <img
                  src={photos.grillPatty}
                  alt="Supporting photography: beef patty sizzling on a flat-top grill"
                  className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catering & events */}
      <section id="catering-home" className="section section-dark">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <div className="rope-border inline-block p-1 bg-[var(--color-accent)] mb-6">
                <span className="block px-4 py-2 bg-[var(--color-cream)] text-[var(--color-espresso)] font-[800] text-xs uppercase tracking-[0.1em]">Events</span>
              </div>
              <h2 className="heading-md mb-5">Catering & Private Events</h2>
              <p className="body-lg mb-8">
                Weddings, corporate events, birthdays, and community gatherings. Let Smash Brothers bring the smash
                to your next occasion. We do catering and private or corporate events â€” making any occasion special
                and delicious.
              </p>
              <Button as="anchor" href="/catering" variant="primary">Request Catering</Button>
            </div>
            <div className="reveal" style={{ animationDelay: '0.3s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-cream)]">
                <img
                  src={photos.eventTable}
                  alt="Supporting photography: catering spread at an outdoor event"
                  className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section id="brand-story" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-espresso)]">
                <img
                  src="/assets/about-photo.jpg"
                  alt="Official Smash Brothers family team photo"
                  className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="reveal" style={{ animationDelay: '0.3s' }}>
              <h2 className="heading-md text-[var(--color-espresso)] mb-5">It was all a dream.</h2>
              <p className="body-lg mb-6">
                Smash Brothers Florida is owned and operated by father &amp; son, Marcus and Robert Herrington,
                bringing over 70 years of culinary experience to your neighborhood.
              </p>
              <p className="body-lg mb-8">
                Marcus, a former ACF Central Florida Chef of the Year, alongside Robert's passion and second chance,
                make Smash Brothers more than a food truck â€” it's a family dream come true.
              </p>
              <a href="/about" className="inline-flex items-center gap-2 text-[var(--color-accent)] font-[700] text-sm uppercase tracking-[0.15em] hover:underline">
                Read the full story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer reviews */}
      <section id="reviews" className="section bg-[var(--color-dark-brown)] text-[var(--color-cream)]">
        <div className="container">
          <div className="text-center mb-14 reveal" style={{ animationDelay: '0.1s' }}>
            <h2 className="heading-md mb-4">What People Are Saying</h2>
            <p className="text-[var(--color-cream)]/80">Real love from real customers.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <blockquote
                key={t.author}
                className="reveal p-8 rounded border border-[var(--color-gold)]/20 bg-[var(--color-espresso)]/40"
                style={{ animationDelay: `${0.2 + testimonials.indexOf(t) * 0.1}s` }}
              >
                <div className="flex items-center gap-1 mb-3 text-xs text-[var(--color-gold)] font-[700]">
                  {['★','★','★','★','★'].map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
                <span className="text-[var(--color-gold)] text-5xl mb-4 block leading-none">“</span>
                <p className="text-lg leading-relaxed mb-4">{t.quote}</p>
                <cite className="font-[700] text-[var(--color-gold)] text-sm tracking-[0.1em]">— {t.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Food gallery */}
      <section id="gallery" className="section">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6 reveal" style={{ animationDelay: '0.1s' }}>
            <div>
              <h2 className="heading-md text-[var(--color-espresso)] mb-3">Food Gallery</h2>
              <p className="text-[var(--color-muted)]">Follow us for today's location.</p>
            </div>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[var(--color-accent)] font-[700] text-sm uppercase tracking-[0.15em] hover:underline">
              View Instagram
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="grid gap-4 lg:gap-6 grid-cols-2 lg:grid-cols-4">
            {[
              { img: photos.gallery1, alt: 'Supporting photography: smash burger close-up', className: 'lg:col-span-2' },
              { img: photos.gallery2, alt: 'Supporting photography: loaded fries', className: '' },
              { img: photos.gallery3, alt: 'Supporting photography: double smash burger', className: '' },
              { img: photos.gallery4, alt: 'Supporting photography: tater tots', className: '' },
              { img: photos.gallery5, alt: 'Supporting photography: grill prep', className: '' },
              { img: photos.gallery6, alt: 'Supporting photography: melted cheese', className: '' },
            ].map((item, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg reveal ${item.className}`}
                style={{ animationDelay: `${0.15 + i * 0.05}s` }}
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-dark text-center">
        <div className="container">
          <div className="relative rope-border inline-block p-2 mb-8 reveal" style={{ animationDelay: '0.1s' }}>
            <span className="block px-4 py-2 bg-[var(--color-gold)] text-[var(--color-espresso)] font-[800] text-xs uppercase tracking-[0.1em]">Ready to eat?</span>
          </div>
          <h2 className="heading-lg mb-6 reveal" style={{ animationDelay: '0.2s' }}>
            Find us at the truck.
          </h2>
          <p className="body-lg text-[var(--color-cream)]/80 max-w-2xl mx-auto mb-10 reveal" style={{ animationDelay: '0.3s' }}>
            Current locations and event details are posted on our Instagram. Follow us to find today's spot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal" style={{ animationDelay: '0.4s' }}>
            <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="primary" className="px-8 py-3.5 text-base font-[700] tracking-[0.08em] shadow-lg shadow-black/30">
              Order Online
            </Button>
            <Button as="anchor" href={site.instagram} target="_blank" rel="noreferrer" variant="outline" className="px-8 py-3.5 text-base font-[700] tracking-[0.08em] shadow-lg shadow-black/30">
              Follow on Instagram
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}


