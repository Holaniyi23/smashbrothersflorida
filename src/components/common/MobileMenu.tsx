import { NavLink } from 'react-router-dom';

const mobileLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Find Our Truck', to: '#find-truck' },
  { label: 'Catering & Events', to: '/catering' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-[var(--color-navy)]/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="absolute top-6 right-6">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-[var(--color-red-deep)] text-[var(--color-white)] flex items-center justify-center focus-visible:outline-[var(--color-orange)] focus-visible:outline-offset-2"
          aria-label="Close menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <nav className="px-6 py-20 space-y-6">
        {mobileLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={({ isActive }) =>
              `block text-[var(--color-white)] text-3xl font-black uppercase tracking-tighter py-3 ${
                isActive ? 'text-[var(--color-gold)]' : ''
              }`
            }
            onClick={onClose}
          >
            {link.label}
          </NavLink>
        ))}
        <a
          href="https://toast.app/r/smash-brothers-6814-mill-stream-rd/order"
          target="_blank"
          rel="noreferrer"
          className="block text-center text-[var(--color-white)] text-3xl font-black uppercase tracking-tighter py-4 border border-[var(--color-gold)]/30 rounded-full"
        >
          Order Online
        </a>
      </nav>
    </div>
  );
}

