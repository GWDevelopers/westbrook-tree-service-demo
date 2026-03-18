import { Link } from "react-router-dom";

const PHONE = "(615) 403-8783";
const PHONE_HREF = "tel:+16154038783";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Tree Removal",
    "Dangerous Tree Removal",
    "Tree Pruning & Trimming",
    "Stump Removal",
    "Landscape Maintenance",
    "Landscape Design",
  ];

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
    { label: "Request Free Estimate", to: "/contact" },
  ];

  return (
    <footer>
      {/* Upper Footer */}
      <div className="bg-forest-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Company Column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <img
                    src="https://public.readdy.ai/ai/img_res/fd4c7352-63a5-4806-afaf-7a6f546d4e05.png"
                    alt="Westbrook Tree Service Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-heading font-700 text-lg uppercase tracking-wide">Westbrook</p>
                  <p className="text-xs text-white/60 tracking-widest uppercase">Tree Service &amp; Landscaping</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mt-4">
                Locally owned and operated in Nashville, TN since 2009. Delivering precision tree care and landscaping with safety and efficiency on every project.
              </p>
              <div className="flex items-center gap-3 mt-5">
                <a href="https://facebook.com" rel="nofollow" target="_blank" aria-label="Facebook" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange transition-colors cursor-pointer">
                  <i className="ri-facebook-fill text-base"></i>
                </a>
                <a href="https://instagram.com" rel="nofollow" target="_blank" aria-label="Instagram" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange transition-colors cursor-pointer">
                  <i className="ri-instagram-line text-base"></i>
                </a>
                <a href="https://google.com" rel="nofollow" target="_blank" aria-label="Google" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange transition-colors cursor-pointer">
                  <i className="ri-google-fill text-base"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 id="footer-quick-links" className="font-heading font-600 text-base uppercase tracking-widest mb-5 text-white">
                <a href="#footer-quick-links">Quick Links</a>
              </h4>
              <ul className="flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <li key={link.to + link.label}>
                    <Link
                      to={link.to}
                      className="text-white/70 hover:text-brand-orange text-sm transition-colors flex items-center gap-2"
                    >
                      <i className="ri-arrow-right-s-line text-brand-orange text-xs"></i>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 id="footer-services" className="font-heading font-600 text-base uppercase tracking-widest mb-5 text-white">
                <a href="#footer-services">Our Services</a>
              </h4>
              <ul className="flex flex-col gap-3">
                {services.map((service) => (
                  <li key={service}>
                    <Link
                      to="/services"
                      className="text-white/70 hover:text-brand-orange text-sm transition-colors flex items-center gap-2"
                    >
                      <i className="ri-arrow-right-s-line text-brand-orange text-xs"></i>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 id="footer-contact" className="font-heading font-600 text-base uppercase tracking-widest mb-5 text-white">
                <a href="#footer-contact">Contact Us</a>
              </h4>
              <div className="flex flex-col gap-4">
                <a
                  href={PHONE_HREF}
                  className="flex items-start gap-3 cursor-pointer group"
                >
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-fill text-brand-orange text-lg"></i>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wide">Phone</p>
                    <p className="text-white font-heading font-600 text-lg group-hover:text-brand-orange transition-colors">
                      {PHONE}
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <i className="ri-map-pin-fill text-brand-orange text-lg"></i>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wide">Address</p>
                    <p className="text-white/80 text-sm leading-relaxed">
                      532 Williamsburg Dr.<br />Nashville, TN
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-fill text-brand-orange text-lg"></i>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wide">Hours</p>
                    <p className="text-white/80 text-sm">Mon–Sat: 7am–7pm</p>
                    <p className="text-brand-orange text-sm font-600 font-heading">24/7 Emergency Service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Footer */}
      <div className="bg-earth-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-xs">
            &copy; {currentYear} Westbrook Tree Service and Landscaping. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/50 hover:text-white/80 text-xs transition-colors">Privacy Policy</a>
            <span className="text-white/30">|</span>
            <a href="#" className="text-white/50 hover:text-white/80 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}