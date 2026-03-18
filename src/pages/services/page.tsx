import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";

const PHONE_HREF = "tel:+16154038783";
const PHONE = "(615) 403-8783";

interface Service {
  name: string;
  description: string;
  icon: string;
  features: string[];
}

interface Category {
  id: string;
  title: string;
  icon: string;
  color: string;
  headerBg: string;
  services: Service[];
}

const CATEGORIES: Category[] = [
  {
    id: "tree",
    title: "Tree Services",
    icon: "ri-tree-line",
    color: "bg-forest-50 border-forest-200",
    headerBg: "bg-forest-800",
    services: [
      {
        name: "Tree Removal",
        description: "Safe and efficient tree removal in Nashville TN for dead, diseased, or unwanted trees of any size.",
        icon: "ri-tools-fill",
        features: ["Any size tree", "Debris cleanup", "Stump grinding available"],
      },
      {
        name: "Dangerous Tree Removal",
        description: "Expert dangerous tree removal specialists handling high-risk situations with precision equipment and safety protocols.",
        icon: "ri-alarm-warning-fill",
        features: ["Risk assessment", "Advanced rigging", "24/7 availability"],
      },
      {
        name: "Tree Pruning & Trimming",
        description: "Professional pruning improves tree structure, health, and appearance while removing hazardous branches.",
        icon: "ri-scissors-cut-line",
        features: ["Crown thinning", "Deadwood removal", "Shape improvement"],
      },
      {
        name: "Tree Stump Removal",
        description: "Complete stump grinding and removal services, leaving your yard clean and ready for new landscaping.",
        icon: "ri-circle-line",
        features: ["Full grinding service", "Root removal", "Yard cleanup"],
      },
      {
        name: "Tree Planting",
        description: "Expert tree planting with proper species selection, placement, and establishment care for Nashville's climate.",
        icon: "ri-plant-fill",
        features: ["Species selection", "Proper placement", "Post-planting care"],
      },
      {
        name: "Tree Transplanting",
        description: "Carefully relocate established trees within your property preserving root systems and vitality.",
        icon: "ri-refresh-line",
        features: ["Root preservation", "Safe relocation", "Aftercare support"],
      },
      {
        name: "Tree Cabling or Bracing",
        description: "Structural support systems for weak or split trees, extending their life and preventing storm damage.",
        icon: "ri-links-fill",
        features: ["Structural support", "Storm prevention", "Long-term care"],
      },
    ],
  },
  {
    id: "health",
    title: "Tree Health Services",
    icon: "ri-heart-pulse-line",
    color: "bg-sage/20 border-sage/40",
    headerBg: "bg-forest-700",
    services: [
      {
        name: "Disease Management (Trees & Shrubs)",
        description: "Diagnosis and treatment of fungal infections, bacterial diseases, and other tree health threats in Nashville.",
        icon: "ri-heart-pulse-fill",
        features: ["Disease diagnosis", "Treatment plans", "Preventive programs"],
      },
      {
        name: "Insect Management (Trees & Shrubs)",
        description: "Targeted pest control programs protecting your trees and shrubs from destructive insects and infestations.",
        icon: "ri-bug-fill",
        features: ["Pest identification", "Targeted treatments", "Prevention monitoring"],
      },
    ],
  },
  {
    id: "landscaping",
    title: "Landscaping Services",
    icon: "ri-plant-line",
    color: "bg-earth-50 border-earth-200",
    headerBg: "bg-earth-800",
    services: [
      {
        name: "Landscape Maintenance",
        description: "Complete ongoing landscape maintenance in Nashville TN including mowing, edging, mulching, and seasonal cleanup.",
        icon: "ri-tools-line",
        features: ["Regular scheduling", "Seasonal cleanup", "Full-service care"],
      },
      {
        name: "Landscape Design",
        description: "Custom landscape design plans tailored to your property, style, and budget for stunning curb appeal.",
        icon: "ri-pencil-ruler-2-fill",
        features: ["Custom designs", "3D planning", "Plant selection"],
      },
      {
        name: "Greenscape Construction",
        description: "Full greenscape construction from grading and irrigation to planting and hardscape integration.",
        icon: "ri-building-line",
        features: ["Site preparation", "Irrigation systems", "Complete build-out"],
      },
      {
        name: "Shrub Planting",
        description: "Professional shrub and hedge planting with expert species selection for Nashville's climate and soil conditions.",
        icon: "ri-seedling-fill",
        features: ["Species expertise", "Proper spacing", "Establishment care"],
      },
      {
        name: "Shrub Pruning or Trimming",
        description: "Precise shrub shaping and pruning to maintain health, appearance, and desired size throughout the season.",
        icon: "ri-scissors-fill",
        features: ["Aesthetic shaping", "Health pruning", "Seasonal timing"],
      },
      {
        name: "Shrub Removal",
        description: "Complete shrub and bush removal, including root extraction and site cleanup for renovation projects.",
        icon: "ri-delete-bin-fill",
        features: ["Full extraction", "Root removal", "Site cleanup"],
      },
      {
        name: "Shrub Transplanting",
        description: "Careful shrub relocation services preserving the health and vitality of your existing plantings.",
        icon: "ri-arrow-left-right-fill",
        features: ["Root preservation", "Proper relocation", "Watering plan"],
      },
    ],
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = activeCategory
    ? CATEGORIES.filter((c) => c.id === activeCategory)
    : CATEGORIES;

  return (
    <div className="font-body">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden" aria-label="Services hero">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20tree%20service%20crew%20with%20equipment%20trucks%20Nashville%20Tennessee%20residential%20neighborhood%20wide%20establishing%20shot%20green%20trees%20lush%20canopy%20professional%20uniforms%20bright%20sunny%20day%20long%20shot&width=1920&height=500&seq=services-hero-01&orientation=landscape"
            alt="Tree service and landscaping Nashville TN"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-900/75 to-forest-900/60"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/60 text-sm font-body mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line text-white/40"></i>
            <span className="text-white">Services</span>
          </nav>
          <h1 className="font-heading font-700 text-5xl sm:text-6xl text-white uppercase leading-tight mb-4">
            Our Services
          </h1>
          <p className="text-white/80 font-body text-xl max-w-2xl">
            Professional tree service Nashville TN and full landscaping solutions for residential and commercial clients since 2009.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-20 z-30 bg-white border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 py-3 overflow-x-auto">
            <button
              onClick={() => setActiveCategory(null)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-600 text-xs uppercase tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === null
                  ? "bg-forest-800 text-white"
                  : "text-stone-600 hover:text-forest-800 hover:bg-forest-50"
              }`}
            >
              All Services
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id === activeCategory ? null : cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-600 text-xs uppercase tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-forest-800 text-white"
                    : "text-stone-600 hover:text-forest-800 hover:bg-forest-50"
                }`}
              >
                <i className={`${cat.icon} text-sm`}></i>
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Content */}
      <main className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-16">
            {filteredCategories.map((category) => (
              <div key={category.id}>
                {/* Category Header */}
                <div className={`${category.headerBg} rounded-xl px-8 py-5 flex items-center gap-4 mb-8`}>
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20">
                    <i className={`${category.icon} text-white text-xl`}></i>
                  </div>
                  <h2 className="font-heading font-700 text-2xl text-white uppercase tracking-wide">
                    {category.title}
                  </h2>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service) => (
                    <div
                      key={service.name}
                      className={`bg-white rounded-xl p-6 border ${category.color} hover:border-forest-400 transition-all duration-300 hover:-translate-y-1 group`}
                    >
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-forest-50 mb-4">
                        <i className={`${service.icon} text-forest-700 text-2xl`}></i>
                      </div>
                      <h3 className="font-heading font-700 text-base text-earth-800 uppercase tracking-wide mb-3">
                        {service.name}
                      </h3>
                      <p className="text-stone-600 font-body text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <ul className="flex flex-col gap-2 mb-5">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-stone-600 font-body">
                            <i className="ri-checkbox-circle-fill text-forest-600 flex-shrink-0"></i>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-brand-orange font-body font-600 text-sm hover:gap-2 transition-all"
                      >
                        Request Quote
                        <i className="ri-arrow-right-line"></i>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom CTA */}
      <section className="bg-brand-orange py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl text-white uppercase mb-4">
            Get Your Free Estimate Today
          </h2>
          <p className="text-white/90 font-body text-lg mb-8">
            Call us or request a free estimate online — we&apos;re proud to serve Nashville, TN with competitive pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-white text-brand-orange hover:bg-cream font-heading font-700 text-base uppercase px-8 py-4 rounded-md transition-all hover:scale-105 whitespace-nowrap"
            >
              <i className="ri-phone-fill"></i>
              {PHONE}
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-white/15 border-2 border-white text-white hover:bg-white/25 font-heading font-600 text-base uppercase px-8 py-4 rounded-md transition-all whitespace-nowrap"
            >
              Contact Us Online
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}