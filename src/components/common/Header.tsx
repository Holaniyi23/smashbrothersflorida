import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { site } from '../../constants/content';
import { MobileMenu } from './MobileMenu';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Find Our Truck', to: '#find-truck' },
  { label: 'Catering & Events', to: '/catering' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-[var(--color-navy)] font-semibold text-sm tracking-wider uppercase transition-colors ${
    isActive ? 'text-[var(--color-red-deep)]' : ''
  }`;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <header className="sticky top-0 z-50 bg-[var(--color-bg)]/90 backdrop-blur border-b border-[var(--color-navy)]/20">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img src="/src/assets/logo.png" alt={site.name} className="h-10 w-auto" />
            <span className="sr-only">{site.name}</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={navLinkClass}
                end={link.label === 'Home'}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://toast.app/r/smash-brothers-6814-mill-stream-rd/order"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] text-sm font-semibold tracking-wider hover:bg-[var(--color-red)] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Order Online
            </a>
            <button
              className="md:hidden p-2 text-[var(--color-navy)] focus-visible:outline-[var(--color-orange)] focus-visible:outline-offset-2"
              aria-label="Open menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
