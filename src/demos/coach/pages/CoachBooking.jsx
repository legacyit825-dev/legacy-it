import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuCalendar as Calendar,
  LuCircleCheck as CheckCircle2,
  LuClock as Clock,
  LuSparkles as Sparkles,
  LuRotateCcw as RotateCcw,
} from "react-icons/lu";
import { gsap, COACH_EASE, coachPrefersReducedMotion } from "../animations/coachGsap";
import { coachPrograms } from "../data/coachData";

const TIME_SLOTS = [
  "09:30 AM EST",
  "11:00 AM EST",
  "02:00 PM EST",
  "04:30 PM EST",
];

export default function CoachBooking() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const rootRef = useRef(null);
  const confirmRef = useRef(null);

  const initialProgram = searchParams.get("program") || coachPrograms[0].id;

  const [form, setForm] = useState({
    name: "",
    email: "",
    program: initialProgram,
    date: "",
    time: TIME_SLOTS[0],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!rootRef.current || coachPrefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".coach-book-anim", {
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

  useEffect(() => {
    if (!submitted || !confirmRef.current || coachPrefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        confirmRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, ease: COACH_EASE.reveal }
      );
    }, confirmRef);
    return () => ctx.revert();
  }, [submitted]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.date) next.date = "Please choose a preferred date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const selectedProgramObj =
    coachPrograms.find((p) => p.id === form.program) || coachPrograms[0];

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div ref={rootRef} className="w-full overflow-x-clip bg-[#F7F4EE] py-14 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="coach-book-anim text-[11px] uppercase tracking-[0.24em] text-[#B69A68] font-semibold">
              Complimentary Consultation · Interactive Demo
            </p>
            <h1 className="coach-book-anim coach-serif text-4xl sm:text-5xl font-medium text-[#22211F] leading-[1.1]">
              Book a Discovery Call
            </h1>
            <p className="coach-book-anim text-base text-[#77736D] leading-relaxed">
              A focused 30-minute conversation to explore your current priorities, clarify what
              meaningful progress looks like, and see which coaching structure fits best.
            </p>

            <div className="coach-book-anim bg-[#FFFFFF] border border-[#E9E2D7] p-6 rounded-sm space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#22211F] font-semibold">
                What to Expect
              </p>
              <ul className="space-y-3 text-sm text-[#77736D]">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" />
                  <span>Unrushed exploration of where clarity feels missing right now</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" />
                  <span>Candid recommendation on 1-on-1, Group, or Business Mentorship</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" />
                  <span>Zero sales pressure—leave with clear next steps either way</span>
                </li>
              </ul>
            </div>

            <p className="coach-book-anim text-xs text-[#77736D] border-l-2 border-[#B69A68] pl-3.5 py-0.5">
              Portfolio Notice: This scheduling workflow is an interactive demonstration. No real
              calendar invites, data storage, or payments occur upon submission.
            </p>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="coach-book-anim lg:col-span-7">
            {submitted ? (
              <div
                ref={confirmRef}
                className="bg-[#FFFFFF] border border-[#E9E2D7] p-6 sm:p-10 lg:p-12 rounded-sm shadow-[0_20px_50px_rgba(34,33,31,0.06)] space-y-7"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E2D7]/60 text-[#22211F] text-xs uppercase tracking-[0.16em] rounded-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#B69A68]" />
                  <span>Demo Confirmation Preview</span>
                </div>

                <div className="space-y-3">
                  <h2 className="coach-serif text-3xl sm:text-4xl font-medium text-[#22211F]">
                    Thank You, {form.name}. Your Demo Session Is Reserved.
                  </h2>
                  <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                    In a production coaching site, calendar details would now be sent to{" "}
                    <strong className="text-[#22211F]">{form.email}</strong>. Because this is a
                    fictional Legacy IT concept demo, no email or booking record has been stored.
                  </p>
                </div>

                <div className="bg-[#F7F4EE] border border-[#E9E2D7] p-6 rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                      Selected Track
                    </p>
                    <p className="font-medium text-[#22211F] mt-1">
                      {t(`coachDemo.programs.${selectedProgramObj.id}.title`, selectedProgramObj.title)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                      Requested Time
                    </p>
                    <p className="font-medium text-[#22211F] mt-1">
                      {form.date} · {form.time}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="coach-btn-outline px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium rounded-sm inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Schedule Another Demo Time</span>
                  </button>
                  <Link
                    to="/portfolio/coach-demo"
                    className="coach-btn-primary px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium rounded-sm"
                  >
                    Return to ELEVATE Home
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] border border-[#E9E2D7] p-5 sm:p-8 lg:p-10 rounded-sm shadow-[0_20px_50px_rgba(34,33,31,0.05)] space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="coach-book-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                    >
                      Full Name *
                    </label>
                    <input
                      id="coach-book-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jordan Mercer"
                      className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="coach-book-email"
                      className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                    >
                      Email Address *
                    </label>
                    <input
                      id="coach-book-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jordan@example.com"
                      className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="coach-book-program"
                    className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                  >
                    Coaching Focus
                  </label>
                  <select
                    id="coach-book-program"
                    value={form.program}
                    onChange={(e) => setForm({ ...form, program: e.target.value })}
                    className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                  >
                    {coachPrograms.map((p) => (
                      <option key={p.id} value={p.id}>
                        {t(`coachDemo.programs.${p.id}.title`, p.title)} (
                        {t(`coachDemo.programs.${p.id}.duration`, p.duration)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="coach-book-date"
                      className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="coach-book-date"
                      type="date"
                      min={todayStr}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="coach-input w-full px-4 py-3 text-sm rounded-sm"
                    />
                    {errors.date && (
                      <p className="text-xs text-red-700">{errors.date}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium">
                      Preferred Time Slot
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = form.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setForm({ ...form, time: slot })}
                            className={`px-2.5 py-2.5 text-xs rounded-sm border transition-colors ${
                              active
                                ? "bg-[#22211F] text-[#F7F4EE] border-[#22211F]"
                                : "bg-[#F7F4EE]/60 text-[#22211F] border-[#E9E2D7] hover:border-[#B69A68]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="coach-book-message"
                    className="block text-xs uppercase tracking-[0.14em] text-[#22211F] font-medium"
                  >
                    What Would You Like to Focus On? (Optional)
                  </label>
                  <textarea
                    id="coach-book-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share a brief note on your goals or current transition..."
                    className="coach-input w-full px-4 py-3 text-sm rounded-sm resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="coach-btn-primary w-full py-4 text-xs uppercase tracking-[0.16em] font-semibold rounded-sm"
                >
                  Confirm Demo Discovery Call
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
