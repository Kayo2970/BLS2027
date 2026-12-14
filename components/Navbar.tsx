import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Download, ChevronDown, ChevronRight, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, BROCHURE_URL, LOGO_URL } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeNestedDropdown, setActiveNestedDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mobileNestedExpanded, setMobileNestedExpanded] = useState<string | null>(null);

  const location = useLocation();
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setActiveNestedDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setActiveDropdown(null);
        setActiveNestedDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleMouseEnter = (name: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    dropdownTimer.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveNestedDropdown(null);
    }, 140);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] surface-frosted transition-shadow duration-200 ${
          scrolled ? 'shadow-ink-sm' : ''
        }`}
      >
        <div className="h-[3px] w-full tricolor-bar" aria-hidden="true" />
        <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto h-[calc(100%-3px)] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-600 rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-surface border border-hairline flex items-center justify-center p-1 overflow-hidden transition-colors group-hover:border-saffron-400">
              <img
                src={LOGO_URL}
                alt="Bharat Lead Summit Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="font-display font-bold text-sm tracking-tight text-navy leading-none">
                BHARAT LEAD
              </span>
              <span className="font-mono-code text-[10px] font-semibold tracking-[0.16em] uppercase text-saffron-600 leading-none mt-1 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indiaGreen-500 inline-block" />
                SUMMIT 2027
              </span>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href;
              const hasSubLinks = link.subLinks && link.subLinks.length > 0;
              const isDropdownOpen = activeDropdown === link.name;

              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => hasSubLinks && handleMouseEnter(link.name)}
                  onMouseLeave={() => hasSubLinks && handleMouseLeave()}
                >
                  <Link
                    to={link.href}
                    aria-haspopup={hasSubLinks ? 'menu' : undefined}
                    aria-expanded={hasSubLinks ? isDropdownOpen : undefined}
                    onFocus={() => hasSubLinks && handleMouseEnter(link.name)}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-saffron-600 bg-saffron-50'
                        : 'text-ink-secondary hover:text-navy hover:bg-subtle'
                    }`}
                  >
                    <span>{link.name}</span>
                    {hasSubLinks && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isDropdownOpen ? 'rotate-180 text-saffron-600' : 'text-ink-muted'
                        }`}
                      />
                    )}
                  </Link>

                  {/* Level 1 Dropdown */}
                  <AnimatePresence>
                    {hasSubLinks && isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.14, ease: 'easeOut' }}
                        role="menu"
                        className="absolute top-full left-0 mt-1.5 w-64 p-1.5 bg-surface border border-hairline shadow-ink-lg rounded-xl z-[60]"
                      >
                        <div className="grid gap-0.5">
                          {link.subLinks.map((sub, idx) => {
                            const hasNestedLinks = sub.subLinks && sub.subLinks.length > 0;
                            const isNestedOpen = activeNestedDropdown === sub.name;

                            return (
                              <div
                                key={idx}
                                className="relative"
                                onMouseEnter={() =>
                                  hasNestedLinks && setActiveNestedDropdown(sub.name)
                                }
                                onMouseLeave={() =>
                                  hasNestedLinks && setActiveNestedDropdown(null)
                                }
                              >
                                <Link
                                  to={sub.href}
                                  role="menuitem"
                                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-subtle text-ink-secondary hover:text-navy transition-colors w-full text-xs font-semibold group/item"
                                >
                                  <div className="flex items-center gap-2.5">
                                    {sub.icon && (
                                      <span className="w-6 h-6 rounded-md bg-canvas border border-hairline flex items-center justify-center text-ink-muted group-hover/item:text-saffron-600 group-hover/item:border-saffron-200 transition-colors">
                                        <sub.icon size={13} />
                                      </span>
                                    )}
                                    <span>{sub.name}</span>
                                  </div>
                                  {hasNestedLinks && (
                                    <ChevronRight
                                      size={13}
                                      className="text-ink-muted group-hover/item:text-saffron-600"
                                    />
                                  )}
                                </Link>

                                {/* Level 2 Nested Dropdown */}
                                <AnimatePresence>
                                  {hasNestedLinks && isNestedOpen && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -6 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -4 }}
                                      transition={{ duration: 0.12, ease: 'easeOut' }}
                                      role="menu"
                                      className="absolute left-full top-0 ml-1.5 w-56 p-1.5 bg-surface border border-hairline shadow-ink-lg rounded-xl z-[70]"
                                    >
                                      <div className="grid gap-0.5">
                                        {sub.subLinks!.map((nested, nIdx) => (
                                          <Link
                                            key={nIdx}
                                            to={nested.href}
                                            role="menuitem"
                                            className="block px-3 py-2 rounded-lg hover:bg-subtle text-ink-secondary hover:text-navy text-xs font-medium transition-colors"
                                          >
                                            {nested.name}
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-navy bg-surface border border-hairline rounded-lg hover:border-navy/30 hover:bg-subtle btn-tactile"
            >
              <Download size={13} className="text-indiaGreen-600" />
              <span>Brochure</span>
            </a>

            <Link
              to="/register"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-saffron-600 hover:bg-saffron-700 text-white text-xs font-semibold rounded-lg btn-tactile shadow-saffron-sm"
            >
              <span>Register Now</span>
              <ArrowUpRight size={14} />
            </Link>

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg bg-surface border border-hairline text-navy hover:border-hairline-strong transition-colors"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed inset-0 top-16 md:top-[72px] z-40 bg-canvas border-t border-hairline lg:hidden overflow-y-auto"
          >
            <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 py-6 pb-20 flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const hasSubLinks = link.subLinks && link.subLinks.length > 0;
                const isExpanded = mobileExpanded === link.name;
                const isActive = location.pathname === link.href;

                return (
                  <div key={link.name} className="border-b border-hairline pb-2">
                    <div className="flex items-center justify-between py-2">
                      <Link
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`font-display text-xl font-bold ${
                          isActive ? 'text-saffron-600' : 'text-navy'
                        }`}
                      >
                        {link.name}
                      </Link>
                      {hasSubLinks && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(isExpanded ? null : link.name)
                          }
                          aria-label={`Toggle ${link.name} submenu`}
                          aria-expanded={isExpanded}
                          className={`p-2 rounded-lg border border-hairline bg-surface transition-colors ${
                            isExpanded ? 'text-saffron-600 border-saffron-200' : 'text-ink-muted'
                          }`}
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-150 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {hasSubLinks && isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-3 pt-1 pb-2 space-y-1">
                            {link.subLinks.map((sub, sIdx) => {
                              const hasNested = sub.subLinks && sub.subLinks.length > 0;
                              const isNestedOpen = mobileNestedExpanded === sub.name;

                              return (
                                <div key={sIdx}>
                                  <div className="flex items-center justify-between">
                                    <Link
                                      to={sub.href}
                                      onClick={() => setIsOpen(false)}
                                      className="flex items-center gap-2.5 py-2 text-sm font-semibold text-ink-secondary hover:text-navy"
                                    >
                                      {sub.icon && (
                                        <sub.icon size={15} className="text-saffron-600" />
                                      )}
                                      <span>{sub.name}</span>
                                    </Link>
                                    {hasNested && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setMobileNestedExpanded(
                                            isNestedOpen ? null : sub.name
                                          )
                                        }
                                        aria-label={`Toggle ${sub.name} links`}
                                        className="p-1.5 rounded-lg text-ink-muted hover:text-navy"
                                      >
                                        <ChevronRight
                                          size={16}
                                          className={`transition-transform ${
                                            isNestedOpen ? 'rotate-90 text-saffron-600' : ''
                                          }`}
                                        />
                                      </button>
                                    )}
                                  </div>

                                  <AnimatePresence>
                                    {hasNested && isNestedOpen && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden pl-5 border-l border-hairline ml-2 space-y-1"
                                      >
                                        {sub.subLinks!.map((nested, nIdx) => (
                                          <Link
                                            key={nIdx}
                                            to={nested.href}
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1.5 text-xs font-medium text-ink-muted hover:text-saffron-600"
                                          >
                                            {nested.name}
                                          </Link>
                                        ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-6 grid gap-3">
                <a
                  href={BROCHURE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-surface border border-hairline rounded-lg text-sm font-semibold text-navy hover:border-navy/30 btn-tactile"
                >
                  <Download size={16} className="text-indiaGreen-600" />
                  <span>Download Brochure</span>
                </a>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-saffron-600 hover:bg-saffron-700 text-white rounded-lg text-sm font-semibold btn-tactile shadow-saffron-sm"
                >
                  <span>Register Now</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
