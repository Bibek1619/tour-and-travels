"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, Loader2, CheckCircle2, SendHorizontal } from "lucide-react";
import type { HeroContent } from "@/lib/types";

type TripType = "trek" | "tour" | "other";

const inputBase =
  "w-full px-3.5 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1D7447] focus:border-transparent outline-none transition-all text-sm text-gray-900 bg-white placeholder:text-gray-400";
const labelBase = "block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5";

export function HeroSection({ content }: { content: HeroContent }) {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Form State
  const [tripType, setTripType] = useState<TripType>("trek");
  const [customTripType, setCustomTripType] = useState("");
  const [place, setPlace] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState("1");
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Close modal on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (tripType === "other" && !customTripType.trim()) {
      setError("Please type what kind of trip you are looking for");
      return;
    }
    if (!place.trim()) {
      setError("Please enter the place you want to visit");
      return;
    }
    if (!startDate) {
      setError("Please select a start date");
      return;
    }
    if (!email.trim() || !phone.trim()) {
      setError("Please provide your email and phone number");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripType,
          customTripType:
            tripType === "other" ? customTripType.trim() : undefined,
          place: place.trim(),
          startDate: startDate ? new Date(startDate).toISOString() : undefined,
          endDate: endDate ? new Date(endDate).toISOString() : undefined,
          numberOfPeople:
            tripType === "tour" ? Number(numberOfPeople) || 1 : undefined,
          notes: notes.trim() || undefined,
          email: email.trim(),
          phone: phone.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message || "Failed to submit your trip plan");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Failed to submit your trip plan");
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    setOpen(false);
    setSubmitted(false);
    setError("");
  };

  return (
    <section className="relative w-full min-h-[720px] sm:min-h-[780px] md:min-h-screen font-sans overflow-hidden flex flex-col justify-between">
      {/* Background Image - Moody Dark Mountain */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2600&q=80"
          alt="Dark Majestic Mountain"
          className="w-full h-full object-cover"
        />
        {/* Heavy Dark Overlay to match the prompt */}
        <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4 pt-28 sm:pt-32 md:pt-36 pb-10 md:pb-16 my-auto">
        {/* Headline */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-sans font-medium tracking-tight uppercase mb-3 sm:mb-4 md:mb-6 drop-shadow-2xl opacity-95 w-full max-w-5xl">
          Nepal Tours, <br className="hidden sm:inline" />
          <span className="font-bold block mt-1.5 sm:mt-2 text-white">Treks &amp; Vehicle Rentals</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-200 text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-10 text-pretty drop-shadow-md px-2">
          Your trusted travel partner in Pokhara – book with confidence, travel with ease.
        </p>

        {/* Plan Your Trip Button */}
        <button
          onClick={() => setOpen(true)}
          className="bg-[#0F5146] hover:bg-[#0A3D34] text-white px-8 sm:px-12 py-3.5 sm:py-4 rounded-full font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95 cursor-pointer border border-white/20 mb-6 md:mb-8"
        >
          Plan Your Trip
        </button>
      </div>

      {/* Bottom Stats & Certifications Section */}
      <div className="relative z-20 w-full px-4 md:px-8 pb-6 md:pb-12">
        <div className="max-w-6xl mx-auto border-t border-white/15 pt-5 md:pt-8">
          {/* Desktop Version */}
          <div className="hidden md:flex flex-row justify-center items-center gap-8 lg:gap-14 text-white">
            {/* Stat 1: 10,000+ Happy Travelers */}
            <div className="flex items-center gap-3.5">
              <span className="text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight">
                10,000+
              </span>
              <div className="text-xs font-semibold text-gray-200 leading-tight uppercase tracking-wider text-left">
                Happy <br /> Travelers
              </div>
            </div>

            <div className="w-px h-12 bg-white/20" />

            {/* Stat 2: 26+ Years Experience */}
            <div className="flex items-center gap-3.5">
              <span className="text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight">
                26+ Years
              </span>
              <div className="text-xs font-semibold text-gray-200 leading-tight uppercase tracking-wider text-left">
                Experience
              </div>
            </div>

            <div className="w-px h-12 bg-white/20" />

            {/* Stat 3: Certified & Affiliated */}
            <div className="flex items-center gap-4">
              <div className="text-xs font-bold text-gray-200 leading-tight uppercase tracking-wider text-left">
                Certified &amp; <br /> Affiliated
              </div>
              <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 shadow-lg">
                <div className="relative h-8 w-14" title="Nepal Tourism Board Certified">
                  <Image
                    src="/nepal-tourism-board.png"
                    alt="Nepal Tourism Board Certified"
                    fill
                    sizes="60px"
                    className="object-contain filter brightness-110"
                  />
                </div>
                <div className="w-px h-6 bg-white/20" />
                <div className="relative h-8 w-14" title="TAAN Member">
                  <Image
                    src="/taan.png"
                    alt="TAAN Member"
                    fill
                    sizes="60px"
                    className="object-contain filter brightness-110"
                  />
                </div>
                <div className="w-px h-6 bg-white/20" />
                <div className="relative h-8 w-14" title="Nepal Mountaineering Association">
                  <Image
                    src="/nma.png"
                    alt="Nepal Mountaineering Association"
                    fill
                    sizes="60px"
                    className="object-contain filter brightness-110"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Version - Clean 2-column Grid & Badges (No Collapsing) */}
          <div className="flex flex-col items-center gap-2.5 md:hidden text-white w-full max-w-sm mx-auto">
            <div className="grid grid-cols-2 gap-2.5 w-full">
              {/* Stat 1 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl py-2 px-2.5 text-center flex flex-col items-center justify-center shadow-sm">
                <span className="text-xl sm:text-2xl font-bold font-serif text-white tracking-tight leading-none">
                  10,000+
                </span>
                <span className="text-[9px] font-semibold text-gray-200 uppercase tracking-wider mt-1 leading-tight">
                  Happy Travelers
                </span>
              </div>

              {/* Stat 2 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl py-2 px-2.5 text-center flex flex-col items-center justify-center shadow-sm">
                <span className="text-xl sm:text-2xl font-bold font-serif text-white tracking-tight leading-none">
                  26+ Years
                </span>
                <span className="text-[9px] font-semibold text-gray-200 uppercase tracking-wider mt-1 leading-tight">
                  Experience
                </span>
              </div>
            </div>

            {/* Stat 3: Certified & Affiliated Card */}
            <div className="w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-xl py-2 px-3 flex flex-col items-center justify-center gap-1.5 shadow-sm">
              <span className="text-[9px] font-bold text-gray-200 uppercase tracking-widest leading-none">
                Certified &amp; Affiliated
              </span>
              <div className="flex items-center justify-center gap-3">
                <div className="relative h-6 w-11" title="Nepal Tourism Board Certified">
                  <Image
                    src="/nepal-tourism-board.png"
                    alt="Nepal Tourism Board Certified"
                    fill
                    sizes="45px"
                    className="object-contain filter brightness-110"
                  />
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="relative h-6 w-11" title="TAAN Member">
                  <Image
                    src="/taan.png"
                    alt="TAAN Member"
                    fill
                    sizes="45px"
                    className="object-contain filter brightness-110"
                  />
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="relative h-6 w-11" title="Nepal Mountaineering Association">
                  <Image
                    src="/nma.png"
                    alt="Nepal Mountaineering Association"
                    fill
                    sizes="45px"
                    className="object-contain filter brightness-110"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/9779856006671"
        target="_blank"
        rel="noopener noreferrer"
        data-whatsapp-label="Floating WhatsApp: Homepage Hero"
        className="fixed left-4 bottom-4 z-50 group"
      >
        <Image src="/whatapplogo.webp" alt="WhatsApp" width={48} height={48} className="w-12 h-12" />
        <span className="absolute left-full bottom-1/2 ml-3 -translate-y-1/2 px-3 py-1 rounded bg-green-600 text-white text-sm opacity-100 whitespace-nowrap shadow-lg">
          Message on WhatsApp!
        </span>
      </a>

      {/* Plan Your Trip Modal */}
      {open && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
          <div
            ref={modalRef}
            className="bg-[#FDFDFD] rounded-3xl shadow-2xl border border-gray-100 w-full max-w-lg mx-auto my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-150 bg-white sticky top-0 z-10">
              <div>
                <span className="text-[#1D7447] font-bold tracking-[0.25em] uppercase text-[9px] sm:text-[10px] block">
                  Custom Travel Planner
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 leading-tight">
                  Plan Your Trip
                </h2>
                <p className="text-xs text-gray-500 font-light mt-0.5">
                  Tell us your dreams &amp; we&apos;ll craft your custom itinerary
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-12 text-center">
                <CheckCircle2 className="w-16 h-16 text-[#1D7447] mx-auto mb-4" />
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                  Trip Request Received!
                </h3>
                <p className="text-gray-600 mb-6 text-sm max-w-sm mx-auto font-light leading-relaxed">
                  Thank you for planning with Hamro Yatra Adventure. Our destination specialists will reach out via email and WhatsApp with your custom itinerary.
                </p>
                <button
                  onClick={closeModal}
                  className="bg-[#1D7447] hover:bg-[#155734] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer text-sm"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
                {/* Trip Type */}
                <div>
                  <label className={labelBase}>
                    What type of trip? <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { value: "trek", label: "🏔️ Trek" },
                        { value: "tour", label: "🚗 Tour" },
                        { value: "other", label: "✨ Custom" },
                      ] as { value: TripType; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTripType(opt.value)}
                        className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          tripType === opt.value
                            ? "border-[#1D7447] bg-emerald-50 text-[#1D7447] shadow-sm font-bold"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {tripType === "other" && (
                  <div>
                    <label className={labelBase}>
                      Type of trip <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customTripType}
                      onChange={(e) => setCustomTripType(e.target.value)}
                      placeholder="e.g., Scorpio 4WD Roadtrip, Honeymoon, Wildlife Safari..."
                      className={inputBase}
                    />
                  </div>
                )}

                {/* Place */}
                <div>
                  <label className={labelBase}>
                    Destination you want to visit <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    placeholder="e.g., Pokhara, Mustang, Annapurna Base Camp, Chitwan..."
                    className={inputBase}
                  />
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className={labelBase}>
                      Start date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setStartDate(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className={labelBase}>End date</label>
                    <input
                      type="date"
                      value={endDate}
                      min={startDate || new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setEndDate(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Number of people */}
                {tripType === "tour" && (
                  <div>
                    <label className={labelBase}>
                      Number of travelers <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={numberOfPeople}
                      onChange={(e) => setNumberOfPeople(e.target.value)}
                      min={1}
                      placeholder="2"
                      className={inputBase}
                    />
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label className={labelBase}>Special requests &amp; preferences</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Tell us about budget, group size, hotel preferences or vehicle needs..."
                    className={`${inputBase} resize-y`}
                  />
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className={labelBase}>
                      Email address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className={labelBase}>
                      Phone / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977 98XXXXXXXX"
                      className={inputBase}
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-xl px-4 py-2.5">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1D7447] hover:bg-[#155734] disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer text-xs sm:text-sm uppercase tracking-wider mt-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <SendHorizontal className="w-4 h-4" />
                      Submit Trip Plan
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default HeroSection;
