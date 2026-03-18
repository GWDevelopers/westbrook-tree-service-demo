import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";

const PHONE = "(615) 403-8783";
const PHONE_HREF = "tel:+16154038783";
const FORM_URL = "https://readdy.ai/api/form/d6teh7fcrcujsk0v18eg";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (charCount > 500) return;
    const form = e.currentTarget;
    const data = new URLSearchParams();
    const formData = new FormData(form);
    formData.forEach((value, key) => {
      data.append(key, value as string);
    });
    setStatus("submitting");
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
        setCharCount(0);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="font-body">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-forest-900" aria-label="Contact hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://readdy.ai/api/search-image?query=Nashville%20Tennessee%20tree%20lined%20residential%20street%20beautiful%20homes%20green%20tree%20canopy%20dappled%20sunlight%20peaceful%20neighborhood%20professional%20tree%20service%20area%20wide%20angle&width=1920&height=400&seq=contact-hero-01&orientation=landscape"
            alt=""
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/60 text-sm font-body mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line text-white/40"></i>
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="font-heading font-700 text-5xl sm:text-6xl text-white uppercase leading-tight mb-4">
            Get Your Free Estimate
          </h1>
          <p className="text-white/80 font-body text-xl max-w-xl">
            Call us directly or fill out the form — we&apos;ll get back to you fast with competitive pricing for tree service Nashville TN.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-cream" aria-label="Contact information">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {/* Phone */}
            <div className="bg-white rounded-xl p-8 text-center border border-stone-200 hover:border-brand-orange transition-all">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-brand-orange/10 mx-auto mb-4">
                <i className="ri-phone-fill text-brand-orange text-3xl"></i>
              </div>
              <p className="font-heading font-600 text-xs text-stone-500 uppercase tracking-widest mb-2">Call Us Now</p>
              <a
                href={PHONE_HREF}
                className="font-heading font-700 text-2xl text-forest-900 hover:text-brand-orange transition-colors block whitespace-nowrap"
              >
                {PHONE}
              </a>
              <p className="text-brand-orange font-body text-sm font-600 mt-2 uppercase tracking-wide">
                24/7 Emergency Available
              </p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 mt-4 bg-brand-orange text-white font-heading font-600 text-xs uppercase tracking-wide px-5 py-2.5 rounded-md hover:bg-orange-600 transition-all whitespace-nowrap"
              >
                <i className="ri-phone-fill"></i>
                Click to Call
              </a>
            </div>

            {/* Address */}
            <div className="bg-white rounded-xl p-8 text-center border border-stone-200">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-forest-50 mx-auto mb-4">
                <i className="ri-map-pin-fill text-forest-700 text-3xl"></i>
              </div>
              <p className="font-heading font-600 text-xs text-stone-500 uppercase tracking-widest mb-2">Our Location</p>
              <p className="font-heading font-700 text-lg text-forest-900">532 Williamsburg Dr.</p>
              <p className="font-body text-stone-600 text-base">Nashville, TN</p>
              <p className="text-stone-500 font-body text-sm mt-2">Service Area: Nashville &amp; Surrounding Areas</p>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-xl p-8 text-center border border-stone-200">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-earth-50 mx-auto mb-4">
                <i className="ri-time-fill text-earth-700 text-3xl"></i>
              </div>
              <p className="font-heading font-600 text-xs text-stone-500 uppercase tracking-widest mb-2">Business Hours</p>
              <div className="flex flex-col gap-1">
                <p className="font-body text-sm text-stone-700">Mon – Fri: 7:00am – 7:00pm</p>
                <p className="font-body text-sm text-stone-700">Saturday: 8:00am – 5:00pm</p>
                <p className="font-body text-sm text-stone-500">Sunday: By Appointment</p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-brand-orange/10 text-brand-orange text-xs font-heading font-700 uppercase tracking-wide px-3 py-1.5 rounded-full">
                <i className="ri-alarm-warning-fill text-sm"></i>
                24/7 Emergency Service
              </div>
            </div>
          </div>

          {/* Form + Map Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div>
              <h2 className="font-heading font-700 text-3xl text-forest-900 uppercase mb-2">
                Send Us a Message
              </h2>
              <p className="text-stone-600 font-body text-sm mb-8">
                Fill out the form and we&apos;ll respond with a free estimate for your tree service or landscaping Nashville TN project.
              </p>

              {status === "success" ? (
                <div className="bg-forest-50 border border-forest-300 rounded-xl p-8 text-center">
                  <i className="ri-checkbox-circle-fill text-forest-600 text-4xl mb-3 block"></i>
                  <h3 className="font-heading font-700 text-xl text-forest-800 mb-2">Message Sent!</h3>
                  <p className="text-stone-600 font-body text-sm">
                    Thank you for reaching out. We&apos;ll be in touch shortly with your free estimate.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-5 inline-flex items-center gap-2 bg-forest-800 text-white font-heading font-600 text-xs uppercase px-5 py-2.5 rounded-md hover:bg-forest-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  id="contact-form"
                  data-readdy-form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  {/* Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-heading font-600 text-xs uppercase tracking-wide text-stone-600 mb-1.5">
                        Name <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        className="w-full h-12 px-4 text-sm font-body border-2 border-stone-200 focus:border-forest-600 rounded-lg outline-none transition-colors bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-heading font-600 text-xs uppercase tracking-wide text-stone-600 mb-1.5">
                        Phone <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="(615) 000-0000"
                        className="w-full h-12 px-4 text-sm font-body border-2 border-stone-200 focus:border-forest-600 rounded-lg outline-none transition-colors bg-white"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-heading font-600 text-xs uppercase tracking-wide text-stone-600 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full h-12 px-4 text-sm font-body border-2 border-stone-200 focus:border-forest-600 rounded-lg outline-none transition-colors bg-white"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block font-heading font-600 text-xs uppercase tracking-wide text-stone-600 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      className="w-full h-12 px-4 text-sm font-body border-2 border-stone-200 focus:border-forest-600 rounded-lg outline-none transition-colors bg-white cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      <optgroup label="Tree Services">
                        <option>Tree Removal</option>
                        <option>Dangerous Tree Removal</option>
                        <option>Tree Pruning &amp; Trimming</option>
                        <option>Tree Stump Removal</option>
                        <option>Tree Planting</option>
                        <option>Tree Transplanting</option>
                        <option>Tree Cabling or Bracing</option>
                      </optgroup>
                      <optgroup label="Tree Health">
                        <option>Disease Management</option>
                        <option>Insect Management</option>
                      </optgroup>
                      <optgroup label="Landscaping">
                        <option>Landscape Maintenance</option>
                        <option>Landscape Design</option>
                        <option>Greenscape Construction</option>
                        <option>Shrub Services</option>
                      </optgroup>
                      <option>Emergency Service</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-heading font-600 text-xs uppercase tracking-wide text-stone-600 mb-1.5">
                      Message <span className="text-brand-orange">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      maxLength={500}
                      placeholder="Describe your project or concern..."
                      onChange={(e) => setCharCount(e.target.value.length)}
                      className="w-full px-4 py-3 text-sm font-body border-2 border-stone-200 focus:border-forest-600 rounded-lg outline-none transition-colors resize-none bg-white"
                    ></textarea>
                    <p className={`text-xs mt-1 text-right ${charCount > 450 ? "text-brand-orange" : "text-stone-400"}`}>
                      {charCount}/500
                    </p>
                  </div>

                  {/* Emergency checkbox */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="is-emergency"
                      name="is_emergency"
                      value="Yes"
                      className="w-4 h-4 accent-brand-orange cursor-pointer"
                    />
                    <label htmlFor="is-emergency" className="text-sm font-body text-stone-700 cursor-pointer flex items-center gap-2">
                      <i className="ri-alarm-warning-fill text-brand-orange"></i>
                      This is an emergency situation
                    </label>
                  </div>

                  {status === "error" && (
                    <p className="text-red-600 text-sm font-body">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting" || charCount > 500}
                    className="w-full h-14 bg-brand-orange hover:bg-orange-600 disabled:opacity-60 text-white font-heading font-700 text-sm uppercase tracking-wide rounded-lg transition-all hover:scale-[1.01] cursor-pointer whitespace-nowrap"
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-loader-4-line animate-spin text-lg"></i>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-send-plane-fill text-base"></i>
                        Send Message &amp; Request Free Estimate
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div>
              <h2 className="font-heading font-700 text-3xl text-forest-900 uppercase mb-2">
                Find Us in Nashville
              </h2>
              <p className="text-stone-600 font-body text-sm mb-8">
                Based in Nashville, TN — proudly serving the entire metro area and surrounding communities.
              </p>
              <div className="rounded-xl overflow-hidden w-full h-[480px] border border-stone-200">
                <iframe
                  title="Westbrook Tree Service Nashville TN Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52077.84!2d-86.7816!3d36.1627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886466e4e2af0af5%3A0xb3e2a64dc5302af3!2sNashville%2C%20TN!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Emergency Bar */}
      <section className="bg-brand-orange py-10 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-heading font-700 text-2xl text-white uppercase mb-2">
            Emergency Tree Service Nashville — Available 24/7
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-3 mt-3 text-white hover:text-white/80 font-heading font-700 text-3xl transition-all whitespace-nowrap"
          >
            <i className="ri-phone-fill animate-pulse"></i>
            {PHONE}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}