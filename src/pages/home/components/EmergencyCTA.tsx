import { Link } from "react-router-dom";

const PHONE = "(615) 403-8783";
const PHONE_HREF = "tel:+16154038783";

export default function EmergencyCTA() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      aria-label="Emergency tree service call to action"
    >
      {/* Background image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://readdy.ai/api/search-image?query=storm%20damage%20fallen%20tree%20on%20house%20roof%20residential%20property%20Nashville%20Tennessee%20dramatic%20dark%20sky%20aftermath%20severe%20weather%20debris%20destruction%20urgent%20emergency%20situation%20aerial%20view&width=1920&height=600&seq=emergency-cta-01&orientation=landscape"
          alt="Emergency storm damage tree service Nashville"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-brand-orange/85"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 mx-auto mb-6">
          <i className="ri-alarm-warning-fill text-white text-4xl"></i>
        </div>
        <h2 className="font-heading font-700 text-4xl sm:text-5xl text-white uppercase leading-tight mb-4">
          Need Emergency Tree Service?
        </h2>
        <p className="text-white/90 font-body text-xl mb-8 max-w-xl mx-auto">
          Available 24/7 for storm damage, dangerous trees, and urgent tree removal in Nashville, TN and surrounding areas.
        </p>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-3 bg-white text-brand-orange hover:bg-cream font-heading font-700 text-2xl sm:text-3xl px-10 py-5 rounded-xl transition-all duration-200 hover:scale-105 whitespace-nowrap"
        >
          <i className="ri-phone-fill"></i>
          {PHONE}
        </a>
        <p className="text-white/80 font-body text-sm mt-5 uppercase tracking-widest">
          Calls answered 24 hours a day, 7 days a week
        </p>
      </div>
    </section>
  );
}