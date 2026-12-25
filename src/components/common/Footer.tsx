import { Link } from 'react-router-dom';
import { site } from '../../constants/content';

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] text-[var(--color-white)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <img src="/src/assets/logo.png" alt={site.name} className="h-10 w-auto mb-4" />
            <p className="text-sm text-[var(--color-gold)] leading-relaxed max-w-xs">
              Family-owned smash burger food truck serving Orlando, Florida. Handcrafted burgers, pulled pork,
              fries, tots, and catering for every occasion.
            </p>
          </div>

          <div className="lg:col-span-3 border-l border-[var(--color-gold)]/20 pl-8 lg:pl-0 lg:border-l-0 lg:pt-8">
            <h3 className="text-sm font-black uppercase tracking-wider text-[var(--color-gold)] mb-6">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-[var(--color-white)]/80 hover:text-[var(--color-gold)] transition-colors">About Us</Link></li>
              <li><Link to="/menu" className="text-[var(--color-white)]/80 hover:text-[var(--color-gold)] transition-colors">Menu</Link></li>
              <li><Link to="/contact" className="text-[var(--color-white)]/80 hover:text-[var(--color-gold)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-5 border-l border-[var(--color-gold)]/20 pl-8 lg:pl-0 lg:border-l-0 lg:pt-8">
            <h3 className="text-sm font-black uppercase tracking-wider text-[var(--color-gold)] mb-6">Connect with us</h3>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[var(--color-white)] hover:text-[var(--color-gold)] transition-colors mb-6">
              Instagram
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </a>

            <h3 className="text-sm font-black uppercase tracking-wider text-[var(--color-gold)] mb-4">Let's be friends</h3>
            <p className="text-sm text-[var(--color-gold)]/80 mb-4">{site.newsletterSupport}</p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-xs" id="newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              const input = document.getElementById('newsletter-email') as HTMLInputElement;
              if (input?.value) {
                const btn = document.getElementById('newsletter-btn') as HTMLButtonElement;
                const original = btn.textContent;
                btn.textContent = site.newsletterThanks;
                btn.disabled = true;
                setTimeout(() => { btn.textContent = original; btn.disabled = false; input.value = ''; }, 2000);
              }
            }}>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email Address"
                className="flex-1 px-4 py-2.5 rounded-full bg-[var(--color-white)]/[0.05] border border-[var(--color-gold)]/20 text-[var(--color-white)] placeholder-[var(--color-gold)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)]"
                required
              />
              <button
                id="newsletter-btn"
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] font-semibold hover:bg-[var(--color-red)] transition-colors"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-gold)]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--color-gold)]/60">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-black text-[var(--color-white)] text-xl uppercase tracking-tighter">{site.signoff}</p>
        </div>
      </div>
    </footer>
  );
}
