import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../../config/business';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/equipment', label: 'Equipment' },
  { to: '/membership', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#BFC5CC]/12 bg-[#090B10]/88 py-3 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#090B10]/90 via-[#090B10]/45 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="IRONVAULT FITNESS Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFC5CC]/20 bg-[#12161f] transition-colors group-hover:border-[#FF6A22]/70">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="14" stroke="#BFC5CC" strokeOpacity="0.45" strokeWidth="1.6" />
              <circle cx="18" cy="18" r="9.5" stroke="#FF6A22" strokeWidth="2.2" />
              <path d="M18 4V9M18 27V32M4 18H9M27 18H32" stroke="#BFC5CC" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-none">
            <span className="font-display-vault block text-xl font-bold tracking-[0.14em] text-white">
              {BRAND.name}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#BFC5CC]/70">
              {BRAND.city}, India
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-[#BFC5CC]/12 bg-[#11151d]/75 p-1 backdrop-blur-md lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#090B10]' : 'text-[#BFC5CC] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#FF6A22]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/membership"
            className="hidden items-center gap-2 rounded-full border border-[#FF6A22]/70 bg-[#FF6A22]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#FF6A22] hover:text-[#090B10] sm:inline-flex"
          >
            <span>Join Vault</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFC5CC]/20 bg-[#11151d] text-[#BFC5CC] transition hover:border-[#FF6A22] hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-b border-[#BFC5CC]/15 bg-[#090B10]/96 px-4 pb-6 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition ${
                      isActive
                        ? 'bg-[#FF6A22] text-[#090B10]'
                        : 'border border-transparent bg-[#12161f]/70 text-[#BFC5CC] hover:border-[#BFC5CC]/20 hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
