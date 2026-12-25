import { useEffect, useState } from 'react';
import { menuCategories } from '../constants/menu';
import { Button } from '../components/common/Button';

const TOAST_ORDER_URL = 'https://toast.app/r/smash-brothers-6814-mill-stream-rd/order';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Our Menu | Smash Brothers Florida';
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
    <div className="min-h-[90vh] flex flex-col">
      <section className="relative bg-[var(--color-navy)]" />
      <section className="relative py-20 lg:py-32 bg-[var(--color-navy)] overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-navy)]/80" />
        <div className="relative z-10 container text-center">
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[var(--color-red-deep)] text-[var(--color-gold)] text-[var(--font-body)] text-xs font-bold uppercase tracking-widest rope-border">Full Menu</span>
          <h1 className="heading-lg text-[var(--color-white)] mb-6 leading-none reveal">Our Menu</h1>
          <p className="body-lg text-[var(--color-white)]/90 max-w-2xl mx-auto mb-10 reveal">Handcrafted smash burgers, pulled pork, fries, tots, and more. Made fresh to order.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center reveal" style={{ animationDelay: '0.1s' }}>
            <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="primary">
              Order Online via Toast
            </Button>
            <Button as="anchor" href="/catering" variant="outline">
              Catering & Events
            </Button>
          </div>
        </div>
      </section>

      <section className="section-lg bg-[var(--color-cream)]">
        <div className="container">
          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <Button
              variant={activeCategory === null ? 'primary' : 'outline'}
              onClick={() => setActiveCategory(null)}
              className="rounded-full px-6 py-2.5 text-sm font-black uppercase tracking-wider"
            >
              All
            </Button>
            {menuCategories.map((cat) => (
              <Button
                key={cat.title}
                variant={activeCategory === cat.title ? 'primary' : 'outline'}
                onClick={() => setActiveCategory(cat.title)}
                className="rounded-full px-6 py-2.5 text-sm font-black uppercase tracking-wider"
              >
                {cat.title}
              </Button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="grid gap-8 lg:grid-cols-3">
            {menuCategories
              .filter((cat) => activeCategory === null || cat.title === activeCategory)
              .flatMap((cat) =>
                cat.items.map((item) => (
                  <div
                    key={`${cat.title}-${item.name}`}
                    className={`reveal rope-border p-1 bg-[var(--color-navy)] ${
                      activeCategory && cat.title !== activeCategory ? 'opacity-0 pointer-events-none absolute' : ''
                    }`}
                    style={{
                      animationDelay: `${0.1 + (cat.items.indexOf(item) * 0.05)}s`,
                    }}
                  >
                    <div className="relative p-6 bg-[var(--color-white)]">
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-2 py-1 rounded bg-[var(--color-red-deep)] text-[var(--color-white)] text-[10px] font-black uppercase">{item.price}</span>
                      </div>
                      <img
                        src="/src/assets/home-photo.jpg"
                        alt={`${item.name} placeholder — real item photo pending owner approval`}
                        className="w-full h-48 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <h3 className="text-xl font-black text-[var(--color-navy)] mb-1">{item.name}</h3>
                      {item.description && (
                        <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">{item.description}</p>
                      )}
                      <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="ghost" className="text-[12px] px-4 py-2 uppercase tracking-widest">
                        Order →
                      </Button>
                    </div>
                  </div>
                ))
              )}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-navy)] text-[var(--color-white)] py-20 text-center">
        <h2 className="heading-sm mb-4 reveal">Want it catered?</h2>
        <p className="text-[var(--color-white)]/80 mb-8 reveal">Burgers, pulled pork, fries, and tots for your next event.</p>
        <Button as="anchor" href="/catering" variant="primary" className="reveal" style={{ animationDelay: '0.1s' }}>
          Request Catering
        </Button>
      </section>
    </div>
  );
}
