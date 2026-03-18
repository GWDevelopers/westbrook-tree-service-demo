import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const PHONE = "(615) 403-8783";
const PHONE_HREF = "tel:+16154038783";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20arborist%20crew%20removing%20massive%20oak%20tree%20residential%20Nashville%20Tennessee%20neighborhood%20using%20climbing%20gear%20and%20chainsaws%20safety%20equipment%20harnesses%20sunny%20day%20lush%20green%20background%20wide%20dramatic%20angle&width=1920&height=1080&seq=hero-main-01&orientation=landscape"
          alt="Expert tree service crew working in Nashville TN"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div
          className={`max-w-2xl transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-forest-700/80 backdrop-blur-sm text-white text-xs font-heading font-600 uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <i className="ri-map-pin-2-fill text-brand-orange text-sm"></i>
            Nashville&apos;s Trusted Tree Service Since 2009
          </div>

          {/* Headline */}
          <h1 className="font-heading font-700 text-white uppercase leading-none mb-4">
            <span className="block text-5xl sm:text-6xl lg:text-7xl">Expert Tree Service</span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl text-brand-orange">&amp; Landscaping</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl mt-2 text-white/90">Nashville, TN</span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/80 text-lg sm:text-xl font-body font-300 leading-relaxed mb-8 max-w-xl">
            Locally owned since 2009 — delivering precision tree care, dangerous tree removal, and full landscape maintenance across Nashville and surrounding areas.
          </p>

          {/* Emergency Banner */}
          <div className="inline-flex items-center gap-3 bg-brand-orange text-white px-5 py-3 rounded-full mb-8 animate-pulse">
            <i className="ri-alarm-warning-fill text-lg"></i>
            <strong className="font-heading font-700 text-sm uppercase tracking-wide">
              24/7 Emergency Storm Damage Service Available
            </strong>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-heading font-700 text-base uppercase tracking-wide px-7 py-4 rounded-md transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              <i className="ri-phone-fill text-lg"></i>
              Call Now: {PHONE}
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/25 border-2 border-white text-white font-heading font-700 text-base uppercase tracking-wide px-7 py-4 rounded-md transition-all duration-200 backdrop-blur-sm whitespace-nowrap"
            >
              <i className="ri-file-text-line text-lg"></i>
              Request Free Estimate
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <p className="text-xs font-body uppercase tracking-widest">Explore Our Services</p>
          <i className="ri-arrow-down-s-line text-2xl animate-bounce"></i>
        </div>
      </div>
    </section>
  );
}