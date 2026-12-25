import { NavLink } from 'react-router-dom';

type ButtonBaseProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  as?: 'button' | 'anchor';
  href?: string;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'reset' | 'submit';
  onClick?: () => void;
  target?: string;
  rel?: string;
  style?: React.CSSProperties;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-[600] text-sm tracking-[0.05em] transition-all duration-200 ' +
  'focus-visible:outline-[var(--color-gold)] focus-visible:outline-offset-3 px-5 py-2.5';

const variants: Record<string, string> = {
  primary:
    'bg-[var(--color-accent)] text-[var(--color-white)] hover:bg-[var(--color-dark-brown)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
  outline:
    'border border-[var(--color-espresso)] text-[var(--color-espresso)] hover:bg-[var(--color-espresso)] hover:text-[var(--color-white)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
  ghost:
    'text-[var(--color-espresso)] hover:text-[var(--color-accent)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
};

export function Button({
  children,
  variant = 'primary',
  as = 'button',
  href,
  className = '',
  disabled,
  type = 'button',
  onClick,
  target,
  rel,
  style,
}: ButtonBaseProps) {
  if (as === 'anchor') {
    return (
      <a
        href={href ?? '#'}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} style={style} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export function NavButton({ to, children, className = '' }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
          isActive ? 'text-[var(--color-red-deep)]' : 'text-[var(--color-navy)]'
        } ${className}`
      }
      end={to === '/'}
    >
      {children}
    </NavLink>
  );
}



