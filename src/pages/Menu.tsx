import { useEffect, useState } from 'react';
import { menuCategories } from '../constants/menu';
import { photos } from '../constants/photos';
import { Button } from '../components/common/Button';

const TOAST_ORDER_URL = 'https://toast.app/r/smash-brothers-6814-mill-stream-rd/order';

const itemImageMap: Record<string, string> = {
  'Single w/ Cheese': photos.smashBurger,
  'Double w/ Cheese': photos.doubleBurger,
  'Triple w/ Cheese': photos.smashBurger,
  'Swamp Burger': photos.swampBurger,
  'Honey Glazed Jalapeno, Bacon, & Onion Burger': photos.doubleBurger,
  'Smashed Cuban': photos.smashBurger,
  'BBQ Cheddar Burger': photos.swampBurger,
  'Pork Sandwich': photos.smashBurger,
  'Big Cheesy Pig Bowl': photos.doubleBurger,
  'Fry or Tot Bowl': photos.loadedFries,
  'B.L.T.': photos.smashBurger,
  'Fries': photos.loadedFries,
  'Tots': photos.tots,
  'Onion Rings': photos.tots,
  'Loaded Fries': photos.loadedFries,
  'Loaded Tots': photos.tots,
  'Pretzels W/ Beer Cheese': photos.loadedFries,
  'Drinks': photos.briocheBun,
  'Side & Drink': photos.loadedFries,
  'Loaded Side & Drink': photos.loadedFries,
};

function getItemImage(name: string, category: string): string {
  if (itemImageMap[name]) return itemImageMap[name];
  if (category === 'DRINKS') return photos.briocheBun;
  if (category === 'SIDES') return photos.loadedFries;
  return photos.smashBurger;
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Menu | Smash Brothers Florida';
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
            Full Menu
          </span>
          <h1 className="heading-lg text-[var(--color-cream)] mb-6 leading-tight reveal" style={{ animationDelay: '0.1s' }}>
            Our Menu
          </h1>
          <p className="body-lg text-[var(--color-cream)]/90 max-w-2xl mx-auto mb-10 reveal" style={{ animationDelay: '0.2s' }}>
            Handcrafted smash burgers, pulled pork, fries, tots, and more. Made fresh to order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal" style={{ animationDelay: '0.3s' }}>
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
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            <Button
              variant={activeCategory === null ? 'primary' : 'outline'}
              onClick={() => setActiveCategory(null)}
              className="rounded-full px-6 py-2.5 text-sm font-[600] tracking-[0.05em]"
            >
              All
            </Button>
            {menuCategories.map((cat) => (
              <Button
                key={cat.title}
                variant={activeCategory === cat.title ? 'primary' : 'outline'}
                onClick={() => setActiveCategory(cat.title)}
                className="rounded-full px-6 py-2.5 text-sm font-[600] tracking-[0.05em]"
              >
                {cat.title}
              </Button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {menuCategories
              .filter((cat) => activeCategory === null || cat.title === activeCategory)
              .flatMap((cat) =>
                cat.items.map((item) => (
                  <div
                    key={`${cat.title}-${item.name}`}
                    className={`reveal rope-border p-1 bg-[var(--color-espresso)] ${
                      activeCategory && cat.title !== activeCategory
                        ? 'opacity-0 pointer-events-none absolute'
                        : ''
                    }`}
                    style={{
                      animationDelay: `${0.1 + cat.items.indexOf(item) * 0.05}s`,
                    }}
                  >
                    <div className="relative p-0 overflow-hidden">
                      <div className="aspect-[4/5] overflow-hidden bg-[var(--color-dark-brown)]">
                        <img
                          src={getItemImage(item.name, cat.title)}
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
                      <h3 className="text-xl font-[700] text-[var(--color-espresso)] mb-2">{item.name}</h3>
                      {item.description && (
                        <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">{item.description}</p>
                      )}
                      <Button as="anchor" href={TOAST_ORDER_URL} target="_blank" rel="noreferrer" variant="ghost" className="text-[12px] px-4 py-2 uppercase tracking-[0.15em]">
                        Order â†’
                      </Button>
                    </div>
                  </div>
                ))
              )}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-espresso)] text-[var(--color-cream)] py-20 text-center">
        <h2 className="heading-sm mb-4 reveal">Want it catered?</h2>
        <p className="text-[var(--color-cream)]/80 mb-8 reveal">Burgers, pulled pork, fries, and tots for your next event.</p>
        <Button as="anchor" href="/catering" variant="primary" className="reveal" style={{ animationDelay: '0.1s' }}>
          Request Catering
        </Button>
      </section>
    </div>
  );
}


