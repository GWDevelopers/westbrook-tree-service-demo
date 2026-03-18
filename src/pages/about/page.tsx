import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";

const PHONE_HREF = "tel:+16154038783";
const PHONE = "(615) 403-8783";

const VALUES = [
  {
    icon: "ri-shield-fill",
    title: "Safety First",
    description: "Every job site follows strict safety protocols. Our certified crew uses professional equipment to protect your property and our team on every tree removal Nashville project.",
    color: "bg-forest-50",
    iconColor: "text-forest-700",
  },
  {
    icon: "ri-focus-3-fill",
    title: "Precision & Expertise",
    description: "15+ years of experience means we handle everything from routine tree trimming to complex dangerous tree removal Nashville TN with meticulous precision.",
    color: "bg-earth-50",
    iconColor: "text-earth-700",
  },
  {
    icon: "ri-speed-fill",
    title: "Efficiency",
    description: "We value your time. Our crews arrive prepared, work efficiently, and clean up completely — minimizing disruption to your property and schedule.",
    color: "bg-sage/20",
    iconColor: "text-forest-600",
  },
];

const TEAM_FEATURES = [
  "Locally owned and operated since 2009",
  "Fully licensed and insured",
  "Experienced with both residential and commercial projects",
  "24/7 emergency storm damage response",
  "Competitive, transparent pricing",
  "Serving Nashville TN and all surrounding areas",
];

const MILESTONES = [
  { year: "2009", event: "Westbrook Tree Service founded in Nashville, TN" },
  { year: "2012", event: "Expanded services to include full landscape design" },
  { year: "2016", event: "Achieved 500+ completed projects milestone" },
  { year: "2019", event: "Launched 24/7 emergency storm damage response" },
  { year: "2024", event: "Surpassed 1,000+ satisfied Nashville customers" },
];

export default function AboutPage() {
  return (
    <div className="font-body">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden" aria-label="About Westbrook hero">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=aerial%20wide%20view%20Nashville%20Tennessee%20skyline%20with%20lush%20green%20tree%20canopy%20neighborhoods%20sprawling%20residential%20areas%20beautiful%20trees%20blue%20sky%20professional%20tree%20service%20company%20view&width=1920&height=1080&seq=about-hero-01&orientation=landscape"
            alt="Nashville TN tree service professionals"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/60 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-40">
          <nav className="flex items-center gap-2 text-white/60 text-sm font-body mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line text-white/40"></i>
            <span className="text-white">About</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-brand-orange/90 text-white text-xs font-heading font-600 uppercase tracking-widest px-4 py-2 rounded-full mb-5">
            Established 2009
          </div>
          <h1 className="font-heading font-700 text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-tight mb-4">
            Locally Owned,<br />
            <span className="text-brand-orange">Professionally Operated</span>
          </h1>
          <p className="text-white/80 font-body text-xl max-w-2xl">
            Serving Nashville, TN with pride since 2009 — tree service and landscaping done right, every single time.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-8 mt-10">
            {[
              { value: "15+", label: "Years Serving Nashville" },
              { value: "1,000+", label: "Projects Completed" },
              { value: "100%", label: "Locally Owned & Operated" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="font-heading font-700 text-3xl text-brand-orange">{s.value}</span>
                <span className="font-body text-sm text-white/70 mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
                Our Story
              </p>
              <h2 id="story-heading" className="font-heading font-700 text-4xl sm:text-5xl text-forest-900 uppercase leading-tight mb-6">
                Nashville&apos;s Trusted Tree Service Since 2009
              </h2>
              <p className="text-stone-600 font-body text-base leading-relaxed mb-5">
                Westbrook Tree Service and Landscaping was founded right here in Nashville, Tennessee with a simple mission: deliver expert tree care and landscaping services with the honesty, reliability, and personal attention that only a locally owned business can provide.
              </p>
              <p className="text-stone-600 font-body text-base leading-relaxed mb-5">
                Over the past 15+ years, we&apos;ve grown from a small crew into Nashville&apos;s go-to experts for everything from routine <strong className="text-forest-800">tree pruning</strong> and <strong className="text-forest-800">landscaping Nashville TN</strong> to complex <strong className="text-forest-800">dangerous tree removal</strong> and 24/7 emergency storm response.
              </p>
              <p className="text-stone-600 font-body text-base leading-relaxed mb-10">
                We serve homeowners, property managers, and businesses across Nashville and all surrounding areas. Whether your project is big or small, you get the same level of safety, precision, and professionalism.
              </p>
              <ul className="flex flex-col gap-3">
                {TEAM_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-stone-700 font-body text-sm">
                    <i className="ri-checkbox-circle-fill text-forest-600 text-lg flex-shrink-0"></i>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline */}
            <div className="bg-cream rounded-2xl p-8">
              <h3 className="font-heading font-700 text-xl text-forest-900 uppercase mb-8">Our Journey</h3>
              <div className="flex flex-col gap-0">
                {MILESTONES.map((m, i) => (
                  <div key={m.year} className="flex gap-6 relative">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-forest-800 text-white font-heading font-700 text-xs flex-shrink-0">
                        {m.year.slice(-2)}
                      </div>
                      {i < MILESTONES.length - 1 && (
                        <div className="w-0.5 bg-forest-200 flex-1 min-h-[40px]"></div>
                      )}
                    </div>
                    <div className="pb-8">
                      <p className="font-heading font-600 text-brand-orange text-sm uppercase tracking-wide">{m.year}</p>
                      <p className="font-body text-sm text-stone-700 mt-1">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-cream" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2 id="values-heading" className="font-heading font-700 text-4xl sm:text-5xl text-forest-900 uppercase leading-tight">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className={`${v.color} rounded-xl p-8 text-center`}>
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white mx-auto mb-5">
                  <i className={`${v.icon} ${v.iconColor} text-3xl`}></i>
                </div>
                <h3 className="font-heading font-700 text-xl text-earth-800 uppercase mb-3">{v.title}</h3>
                <p className="font-body text-sm text-stone-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden w-full h-[450px]">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20tree%20care%20specialist%20arborist%20in%20orange%20safety%20vest%20holding%20clipboard%20inspecting%20large%20mature%20oak%20tree%20residential%20property%20Nashville%20Tennessee%20detailed%20work%20focused%20professional%20attitude&width=900&height=900&seq=about-team-01&orientation=squarish"
                alt="Professional tree service specialist Nashville TN"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-brand-orange font-heading font-600 text-sm uppercase tracking-widest mb-3">
                Our Commitment
              </p>
              <h2 className="font-heading font-700 text-4xl text-forest-900 uppercase leading-tight mb-6">
                Built on Trust &amp; Experience
              </h2>
              <p className="text-stone-600 font-body text-base leading-relaxed mb-5">
                We handle every project — whether it&apos;s a single tree or an entire landscape overhaul — with the same level of dedication. Our team is trained in the latest arboricultural techniques and safety standards.
              </p>
              <p className="text-stone-600 font-body text-base leading-relaxed mb-8">
                From the first phone call to final cleanup, we&apos;re committed to making the process easy, transparent, and stress-free for every Nashville homeowner and business.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-heading font-700 text-sm uppercase px-6 py-3 rounded-md transition-all hover:scale-105 whitespace-nowrap"
                >
                  <i className="ri-phone-fill"></i>
                  Call {PHONE}
                </a>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 border-2 border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white font-heading font-600 text-sm uppercase px-6 py-3 rounded-md transition-all whitespace-nowrap"
                >
                  Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-forest-900 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-brand-orange/20 mx-auto mb-5">
            <i className="ri-alarm-warning-fill text-brand-orange text-3xl"></i>
          </div>
          <h2 className="font-heading font-700 text-3xl sm:text-4xl text-white uppercase mb-3">
            Emergency Tree Service Nashville
          </h2>
          <p className="text-white/70 font-body text-lg mb-7">
            24-hour emergency storm damage and dangerous tree removal available across Nashville, TN and surrounding areas.
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-3 bg-brand-orange hover:bg-orange-500 text-white font-heading font-700 text-xl sm:text-2xl px-8 py-5 rounded-xl transition-all hover:scale-105 whitespace-nowrap"
          >
            <i className="ri-phone-fill"></i>
            {PHONE}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}