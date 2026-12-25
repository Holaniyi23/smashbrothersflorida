import { useEffect } from 'react';
import { about, site, pressRelease } from '../constants/content';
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
      <section className="relative section-lg flex items-end overflow-hidden">
        <img
          src="/assets/about-photo.jpg"
          alt="Official Smash Brothers family team photo"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[var(--color-espresso)]/70" />
        <div className="relative z-10 container px-4 pb-16 reveal">
          <h1 className="heading-lg text-[var(--color-cream)] mb-5 leading-tight">{about.heroHeading}</h1>
          <p className="body-lg text-[var(--color-cream)]/90 max-w-xl">
            Family-owned smash burger food truck serving Orlando, Florida. Built on a dream, a second chance,
            and over 70 years of culinary experience.
          </p>
        </div>
      </section>

      <section className="section-lg bg-[var(--color-cream)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal space-y-6">
              <h2 className="heading-md text-[var(--color-espresso)] mb-4">Our Story</h2>
              {about.paragraphs.map((p, i) => (
                <p key={i} className="body-lg text-[var(--color-muted)] leading-relaxed">{p}</p>
              ))}
            </div>
            <div className="reveal" style={{ animationDelay: '0.1s' }}>
              <div className="relative rope-border p-2 bg-[var(--color-espresso)]">
                <div className="p-8 md:p-16 bg-[var(--color-white)] text-[var(--color-espresso)]">
                  <h3 className="font-[700] text-2xl mb-4">The Herringtons</h3>
                  <p className="text-[var(--color-muted)] leading-relaxed mb-6">
                    Father &amp; son Marcus and Robert Herrington bring over 70 years of culinary experience to
                    every smash burger. Marcus, a former ACF Central Florida Chef of the Year, alongside Robert's
                    passion and second chance, make Smash Brothers more than a food truck â€” it's a family dream.
                  </p>
                  <a href="/catering" className="inline-block text-[var(--color-accent)] font-[700] text-sm tracking-[0.1em] hover:underline">
                    Book for your event â†’
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="press-release" className="section-lg bg-[var(--color-dark-brown)] text-[var(--color-cream)]">
        <div className="container">
          <div className="text-center mb-14 reveal" style={{ animationDelay: '0.1s' }}>
            <h2 className="heading-md mb-4">{pressRelease.title}</h2>
            <p className="text-[var(--color-gold)] text-sm uppercase tracking-[0.1em] font-[700]">{pressRelease.date}</p>
          </div>
          <div className="max-w-3xl mx-auto text-[var(--color-cream)]/90 leading-relaxed space-y-8 reveal" style={{ animationDelay: '0.2s' }}>
            {pressRelease.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="section section-dark text-center">
        <div className="container">
          <div className="relative rope-border inline-block p-2 mb-8 reveal">
            <span className="block px-4 py-2 bg-[var(--color-accent)] text-[var(--color-cream)] font-[700] text-xs uppercase tracking-[0.1em]">Our Mission</span>
          </div>
          <h2 className="heading-md mb-8 reveal" style={{ animationDelay: '0.1s' }}>
            Serving the community, giving second chances
          </h2>
          <p className="body-lg mx-auto max-w-2xl mb-12 reveal" style={{ animationDelay: '0.2s' }}>
            We're passionate about serving the community and giving back â€” providing second chances and
            opportunities for growth. Come visit us and experience a food truck that truly cares.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal" style={{ animationDelay: '0.3s' }}>
            <a href="/catering"><Button variant="primary">Book Catering</Button></a>
            <a href={site.instagram} target="_blank" rel="noreferrer"><Button variant="outline">Follow Us</Button></a>
          </div>
        </div>
      </section>
    </div>
  );
}



