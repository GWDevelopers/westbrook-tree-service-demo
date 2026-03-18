import { Link } from "react-router-dom";

const SERVICES = [
  {
    icon: "ri-scissors-cut-line",
    title: "Tree Services",
    color: "bg-forest-50",
    iconColor: "text-forest-700",
    items: [
      "Tree Removal & Dangerous Tree Removal",
      "Tree Pruning & Trimming",
      "Stump Removal",
      "Tree Planting & Transplanting",
      "Tree Cabling or Bracing",
    ],
  },
  {
    icon: "ri-heart-pulse-line",
    title: "Tree Health Services",
    color: "bg-sage/20",
    iconColor: "text-forest-600",
    items: [
      "Disease Management",
      "Insect Management",
      "Preventive Care Programs",
      "Tree & Shrub Treatments",
      "Health Assessments",
    ],
  },
  {
    icon: "ri-plant-line",
    title: "Landscaping Services",
    color: "bg-earth-50",
    iconColor: "text-earth-700",
    items: [
      "Landscape Maintenance",
      "Landscape Design",
      "Greenscape Construction",
      "Shrub Planting & Pruning",
      "Shrub Removal & Transplanting",
    ],
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-cream" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2
            id="services-heading"
            className="font-heading font-700 text-4xl sm:text-5xl text-forest-900 uppercase leading-tight"
          >
            Complete Tree &amp; Landscape Solutions
          </h2>
          <p className="mt-4 text-stone-600 font-body text-lg max-w-2xl mx-auto">
            From emergency tree removal in Nashville TN to full landscape design, Westbrook handles projects of all sizes with precision and safety.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className={`${service.color} rounded-xl p-8 border border-stone-200/50 hover:border-forest-300 transition-all duration-300 hover:-translate-y-1 group`}
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white mb-5">
                <i className={`${service.icon} ${service.iconColor} text-3xl`}></i>
              </div>
              <h3 className="font-heading font-700 text-xl text-earth-800 uppercase tracking-wide mb-4">
                {service.title}
              </h3>
              <ul className="flex flex-col gap-3 mb-6">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-stone-700 font-body">
                    <i className="ri-checkbox-circle-fill text-forest-600 mt-0.5 flex-shrink-0"></i>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 text-brand-orange font-body font-600 text-sm hover:gap-2 transition-all"
              >
                View All Services
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-forest-800 hover:bg-forest-700 text-white font-heading font-600 text-sm uppercase tracking-wide px-8 py-4 rounded-md transition-all duration-200 hover:scale-105 whitespace-nowrap"
          >
            <i className="ri-list-check-2 text-base"></i>
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}