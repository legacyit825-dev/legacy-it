import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight as ArrowRight,
  LuCircleCheck as CheckCircle2,
  LuChevronDown as ChevronDown,
  LuMail as Mail,
  LuGlobe as Globe,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachFaqs } from "../data/coachData";

export default function CoachContact() {
  const rootRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!rootRef.current || coachPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".coach-contact-anim", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: COACH_EASE.reveal,
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a short message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* Header + Contact Form Grid */}
      <section className="py-14 md:py-24 bg-[#F7F4EE] border-b border-[#E9E2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Intro & Placeholder Info */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="coach-contact-anim coach-serif text-4xl sm:text-5xl font-medium text-[#22211F] leading-[1.1]">
              Start a Quiet Conversation.
            </h1>
            <p className="coach-contact-anim text-base text-[#77736D] leading-relaxed">
              Have a question about advisory formats, speaking invitations, or custom coaching
              containers? Send a demonstration inquiry below.
            </p>

            <div className="coach-contact-anim bg-[#FFFFFF] border border-[#E9E2D7] p-7 rounded-sm space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B69A68] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                    Placeholder Email
                  </p>
                  <p className="text-sm font-medium text-[#22211F] mt-0.5">
                    claire@elevate-demo.example
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#B69A68] mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                    Social &amp; Editorial Channels (Demo Placeholders)
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {["LinkedIn", "Instagram", "Substack Essay Feed"].map((channel) => (
                      <span
                        key={channel}
                        className="text-xs px-2.5 py-1 bg-[#F7F4EE] border border-[#E9E2D7] text-[#22211F] rounded-sm"
                      >
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="coach-contact-anim pt-2">
              <Link
                to="/portfolio/coach-demo/book"
                className="coach-btn-gold px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold rounded-sm inline-flex items-center gap-2"
              >
                <span>Prefer to Schedule Directly? Book a Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="coach-contact-anim lg:col-span-7">
            {sent ? (
              <div className="bg-[#FFFFFF] border border-[#E9E2D7] p-10 sm:p-12 rounded-sm space-y-5">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#B69A68] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Demo Message Received</span>
                </div>
                <h2 className="coach-serif text-3xl font-medium text-[#22211F]">
                  Thank You for Your Note, {form.name}.
                </h2>
                <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                  This contact form validates fields client-side and previews the response state for
                  portfolio demonstration purposes. No real message has been sent.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", email: "", subject: "", message: "" });
                    setSent(false);
                  }}
                  className="coach-btn-outline px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium rounded-sm"
                >
                  Send Another Demo Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] border border-[#E9E2D7] p-5 sm:p-8 lg:p-10 rounded-sm space-y-5 shadow-[0_18px_45px_rgba(34,33,31,0.05)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="coach-contact-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                    >
                      Name *
                    </label>
                    <input
                      id="coach-contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                    />
                    {errors.name && <p className="text-xs text-red-700">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="coach-contact-email"
                      className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                    >
                      Email *
                    </label>
                    <input
                      id="coach-contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                    />
                    {errors.email && <p className="text-xs text-red-700">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="coach-contact-subject"
                    className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                  >
                    Subject
                  </label>
                  <input
                    id="coach-contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Advisory question, workshop, or speaking inquiry"
                    className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="coach-contact-msg"
                    className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                  >
                    Message *
                  </label>
                  <textarea
                    id="coach-contact-msg"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can Claire help you move forward?"
                    className="coach-input w-full px-4 py-3 text-sm rounded-sm resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="coach-btn-primary w-full py-4 text-xs uppercase tracking-[0.16em] font-semibold rounded-sm"
                >
                  Send Demo Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="coach-serif text-3xl sm:text-4xl font-medium text-[#22211F]">
              Questions About This Coaching Concept
            </h2>
          </div>

          <div className="space-y-3">
            {coachFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-[#E9E2D7] bg-[#F7F4EE]/55 rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="coach-serif text-xl font-medium text-[#22211F]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#77736D] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#B69A68]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-3 border-t border-[#E9E2D7]/60 text-sm text-[#77736D] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
