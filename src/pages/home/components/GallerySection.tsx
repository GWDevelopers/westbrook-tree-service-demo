import { Link } from "react-router-dom";

const PHONE_HREF = "tel:+16154038783";

const GALLERY_ITEMS = [
  {
    src: "https://readdy.ai/api/search-image?query=professional%20arborist%20climbing%20tall%20oak%20tree%20with%20safety%20harness%20rope%20Nashville%20Tennessee%20residential%20backyard%20bright%20sunny%20day%20green%20leaves%20professional%20tree%20pruning%20service&width=600&height=700&seq=gallery-01&orientation=portrait",
    alt: "Tree pruning service Nashville TN",
    label: "Tree Pruning",
  },
  {
    src: "https://readdy.ai/api/search-image?query=tree%20stump%20grinding%20removal%20machine%20operation%20residential%20driveway%20Nashville%20Tennessee%20professional%20landscaping%20equipment%20operator%20safety%20gear%20clean%20neat%20result&width=600&height=700&seq=gallery-02&orientation=portrait",
    alt: "Stump removal Nashville TN",
    label: "Stump Removal",
  },
  {
    src: "https://readdy.ai/api/search-image?query=beautiful%20landscape%20garden%20design%20lush%20green%20lawn%20hedges%20flowers%20manicured%20shrubs%20Nashville%20Tennessee%20residential%20property%20elegant%20professional%20landscaping%20maintenance%20spring&width=600&height=700&seq=gallery-03&orientation=portrait",
    alt: "Landscaping Nashville TN",
    label: "Landscape Maintenance",
  },
  {
    src: "https://readdy.ai/api/search-image?query=large%20tree%20removal%20operation%20crane%20equipment%20residential%20street%20Nashville%20Tennessee%20professional%20crew%20working%20safely%20cutting%20sections%20fallen%20logs%20truck%20sunny%20day&width=600&height=700&seq=gallery-04&orientation=portrait",
    alt: "Tree removal Nashville TN",
    label: "Tree Removal",
  },
];

export default function GallerySection() {
  return (
    <section className="py-24 bg-cream" aria-labelledby="gallery-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
            Our Work
          </p>
          <h2
            id="gallery-heading"
            className="font-heading font-700 text-4xl sm:text-5xl text-forest-900 uppercase"
          >
            Trusted By Nashville Homeowners
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.label}
              className="group relative rounded-xl overflow-hidden h-64 lg:h-80 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="font-heading font-600 text-white text-sm uppercase tracking-wide">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Free Estimate CTA */}
        <div className="mt-14 bg-forest-800 rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading font-700 text-2xl sm:text-3xl text-white uppercase">
              Ready to Get Started?
            </p>
            <p className="text-white/70 font-body text-base mt-1">
              We offer competitive pricing and free estimates for all tree service and landscaping in Nashville, TN.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-heading font-700 text-sm uppercase px-6 py-4 rounded-md transition-all whitespace-nowrap hover:scale-105"
            >
              <i className="ri-phone-fill"></i>
              Call Now
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-white/10 border border-white/30 hover:bg-white/20 text-white font-heading font-600 text-sm uppercase px-6 py-4 rounded-md transition-all whitespace-nowrap"
            >
              <i className="ri-file-text-line"></i>
              Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}