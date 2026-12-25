import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { about, site } from '../constants/content';
import { Button } from '../components/common/Button';

export function About() {
  useEffect(() => {
    document.title = 'About Us | Smash Brothers Florida';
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
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <img
          src="/src/assets/about-photo.jpg"
          alt="Smash Brothers family team — Marcus and Robert Herrington"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[var(--color-navy)]/70" />
        <div className="relative z-10 container px-4 pb-12 reveal">
          <h1 className="heading-lg text-[var(--color-white)] mb-4 leading-none">{about.heroHeading}</h1>
          <p className="body-lg text-[var(--color-white)]/90 max-w-xl">
            Family-owned smash burger food truck serving Orlando, Florida. Built on a dream, a second chance,
            and over 70 years of culinary experience.
          </p>
        </div>
      </section>

      <section className="section-lg bg-[var(--color-cream)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="reveal space-y-6">
              <h2 className="heading-sm text-[var(--color-navy)] mb-4">Our Story</h2>
              {about.paragraphs.map((p, i) => (
                <p key={i} className="body-lg text-[var(--color-muted)] leading-relaxed">{p}</p>
              ))}
            </div>
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <div className="rope-border p-2 bg-[var(--color-navy)]">
                <div className="p-8 md:p-16 bg-[var(--color-white)] text-[var(--color-navy)]">
                  <h3 className="font-black text-2xl mb-4 uppercase tracking-tighter">The Herringtons</h3>
                  <p className="text-[var(--color-muted)] leading-relaxed mb-6">
                    Father &amp; son Marcus and Robert Herrington bring over 70 years of culinary experience to
                    every smash burger. Marcus, a former ACF Central Florida Chef of the Year, alongside Robert's
                    passion and second chance, make Smash Brothers more than a food truck — it's a family dream.
                  </p>
                  <a href="/catering" className="inline-block text-[var(--color-red-deep)] font-black text-sm uppercase tracking-wider hover:underline">
                    Book for your event →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="section bg-[var(--color-navy)] text-[var(--color-white)]">
        <div className="container text-center">
          <div className="rope-border inline-block p-2 mb-8 reveal">
            <span className="block px-4 py-2 bg-[var(--color-red-deep)] text-[var(--color-gold)] text-xs font-black uppercase tracking-widest">Our Mission</span>
          </div>
          <h2 className="heading-sm mb-8 reveal" style={{ animationDelay: '0.1s' }}>
            Serving the community, giving second chances
          </h2>
          <p className="body-lg mx-auto max-w-2xl mb-12 reveal" style={{ animationDelay: '0.2s' }}>
            We're passionate about serving the community and giving back — providing second chances and
            opportunities for growth. Come visit us and experience a food truck that truly cares.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal" style={{ animationDelay: '0.3s' }}>
            <Link to="/catering"><Button variant="primary">Book Catering</Button></Link>
            <a href={site.instagram} target="_blank" rel="noreferrer"><Button variant="outline">Follow Us</Button></a>
          </div>
        </div>
      </section>
    </div>
  );
}
