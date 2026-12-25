import { Link } from 'react-router-dom';
import { site } from '../../constants/content';

export function Footer() {
  return (
    <footer className="bg-[var(--color-espresso)] text-[var(--color-cream)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <img src="/assets/logo.png" alt={site.name} className="h-10 w-auto mb-5" />
            <p className="text-[var(--color-muted)] text-sm leading-relaxed max-w-xs">
              Family-owned smash burger food truck serving Orlando, Florida.
              Handcrafted burgers, pulled pork, fries, tots, and catering for
              every occasion.
            </p>
          </div>

          <div className="lg:col-span-4 border-l border-[var(--color-dark-brown)] pl-8 lg:pl-0 lg:border-l-0 lg:pt-8">
            <h3 className="eyebrow text-[var(--color-gold)] mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-[var(--color-cream)]/90 hover:text-[var(--color-gold)] transition-colors">About Us</Link></li>
              <li><Link to="/menu" className="text-[var(--color-cream)]/90 hover:text-[var(--color-gold)] transition-colors">Menu</Link></li>
              <li><Link to="/contact" className="text-[var(--color-cream)]/90 hover:text-[var(--color-gold)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 border-l border-[var(--color-dark-brown)] pl-8 lg:pl-0 lg:border-l-0 lg:pt-8">
            <h3 className="eyebrow text-[var(--color-gold)] mb-6">Connect with us</h3>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[var(--color-cream)] hover:text-[var(--color-gold)] transition-colors mb-8">
              Instagram
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </a>

            <h3 className="eyebrow text-[var(--color-gold)] mb-4">Let's be friends</h3>
            <p className="text-[var(--color-muted)] text-sm mb-5">{site.newsletterSupport}</p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-xs" id="footer-newsletter" onSubmit={(e) => {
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
            }}>
              <input
                id="footer-newsletter-email"
                type="email"
                placeholder="Email Address"
                required
                className="flex-1 px-4 py-3 rounded bg-[var(--color-dark-brown)] border border-[var(--color-gold)]/30 text-[var(--color-cream)] placeholder-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]"
              />
              <button
                id="newsletter-btn"
                type="submit"
                className="px-7 py-3 rounded-xl bg-[var(--color-accent)] text-[var(--color-white)] font-[700] text-sm tracking-[0.08em] hover:bg-[var(--color-dark-brown)] transition-all active:scale-95 shadow-md shadow-black/20"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--color-dark-brown)]/30 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[var(--color-muted)] text-sm">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-[800] text-[var(--color-cream)] text-base tracking-tighter">{site.signoff}</p>
        </div>
      </div>
    </footer>
  );
}



