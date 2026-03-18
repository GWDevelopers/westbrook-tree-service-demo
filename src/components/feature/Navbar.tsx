import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const PHONE = "(615) 403-8783";
const PHONE_HREF = "tel:+16154038783";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img
                src="https://public.readdy.ai/ai/img_res/fd4c7352-63a5-4806-afaf-7a6f546d4e05.png"
                alt="Westbrook Tree Service Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={`font-heading font-700 text-lg uppercase tracking-wide transition-colors duration-300 ${
                  scrolled || menuOpen ? "text-forest-800" : "text-white"
                }`}
              >
                Westbrook
              </span>
              <span
                className={`font-body text-xs tracking-widest uppercase transition-colors duration-300 ${
                  scrolled || menuOpen ? "text-earth-600" : "text-white/80"
                }`}
              >
                Tree Service &amp; Landscaping
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body font-500 text-sm tracking-wide uppercase transition-colors duration-200 whitespace-nowrap ${
                  isActive(link.to)
                    ? scrolled ? "text-brand-orange" : "text-brand-orange"
                    : scrolled
                    ? "text-forest-800 hover:text-brand-orange"
                    : "text-white hover:text-brand-orange"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-heading font-600 text-sm px-5 py-3 rounded-md transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              <i className="ri-phone-fill text-base"></i>
              {PHONE}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`md:hidden w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
              scrolled || menuOpen ? "text-forest-800" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`ri-${menuOpen ? "close" : "menu"}-line text-2xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-4 pb-6">
          <nav className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body font-500 text-sm uppercase tracking-wide py-3 px-2 border-b border-stone-100 transition-colors whitespace-nowrap ${
                  isActive(link.to)
                    ? "text-brand-orange"
                    : "text-forest-800 hover:text-brand-orange"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 mt-4 bg-brand-orange text-white font-heading font-600 text-sm px-5 py-4 rounded-md w-full whitespace-nowrap"
          >
            <i className="ri-phone-fill text-base"></i>
            Call Now: {PHONE}
          </a>
        </div>
      )}
    </header>
  );
}