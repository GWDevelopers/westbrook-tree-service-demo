const STATS = [
  { value: "15+", label: "Years of Experience", icon: "ri-award-fill" },
  { value: "1,000+", label: "Projects Completed", icon: "ri-tools-fill" },
  { value: "24/7", label: "Emergency Service", icon: "ri-alarm-warning-fill" },
  { value: "100%", label: "Satisfaction Guaranteed", icon: "ri-thumb-up-fill" },
];

export default function TrustStats() {
  return (
    <section className="bg-forest-900 py-16" aria-label="Trust statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center px-6 ${
                index < STATS.length - 1 ? "lg:border-r lg:border-white/20" : ""
              }`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 mb-4">
                <i className={`${stat.icon} text-brand-orange text-2xl`}></i>
              </div>
              <span className="font-heading font-700 text-4xl sm:text-5xl text-white mb-2">
                {stat.value}
              </span>
              <span className="font-body text-sm text-white/70 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}