import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section className="py-24 bg-white" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
              About Westbrook
            </p>
            <h2
              id="about-heading"
              className="font-heading font-700 text-4xl sm:text-5xl text-forest-900 uppercase leading-tight mb-6"
            >
              Nashville&apos;s Most Trusted Tree Service &amp; Landscaping
            </h2>
            <p className="text-stone-600 font-body text-base leading-relaxed mb-5">
              Westbrook Tree Service and Landscaping has been serving Nashville, TN and surrounding areas since 2009. As a locally owned and operated company, we take pride in providing every client — residential or commercial — with the same high standard of care.
            </p>
            <p className="text-stone-600 font-body text-base leading-relaxed mb-8">
              We specialize in <strong className="text-forest-800">tree removal Nashville TN</strong>, dangerous tree situations, and full landscape maintenance. Our team operates with precision, safety, and efficiency, handling projects both large and small.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { icon: "ri-shield-check-fill", text: "Licensed & Insured" },
                { icon: "ri-home-heart-fill", text: "Locally Owned" },
                { icon: "ri-award-fill", text: "15+ Years Experience" },
                { icon: "ri-alarm-warning-fill", text: "24/7 Emergency Service" },
              ].map((feat) => (
                <div key={feat.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <i className={`${feat.icon} text-brand-orange text-xl`}></i>
                  </div>
                  <span className="font-body font-600 text-sm text-forest-900">{feat.text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-2 border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white font-heading font-600 text-sm uppercase tracking-wide px-7 py-3 rounded-md transition-all duration-200 whitespace-nowrap"
            >
              Learn More About Us
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden w-full h-[480px]">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20tree%20service%20team%20in%20bright%20safety%20vests%20and%20helmets%20posing%20with%20equipment%20chainsaws%20ropes%20Tennessee%20residential%20property%20green%20trees%20beautiful%20sunny%20day%20proud%20experienced%20crew%20portrait&width=800&height=960&seq=about-preview-01&orientation=portrait"
                alt="Westbrook Tree Service team Nashville TN"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Overlay Badge */}
            <div className="absolute -bottom-6 -left-6 bg-brand-orange text-white p-5 rounded-xl">
              <p className="font-heading font-700 text-3xl leading-none">2009</p>
              <p className="font-body text-xs uppercase tracking-widest mt-1">Established</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}