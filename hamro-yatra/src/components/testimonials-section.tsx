"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Quote, Star, CheckCircle2, ShieldCheck } from "lucide-react";
import type { Review } from "@/lib/types";

function StarRow({ rating }: { rating?: number }) {
  const r = rating ?? 5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < Math.floor(r)
              ? "fill-amber-400 text-amber-400"
              : "text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

// ── Name-initial avatar ───────────────────────────────────────────
const COLORS = [
  ["#1D7447", "#e8f5e9"],
  ["#0F5146", "#e0f2f1"],
  ["#2563eb", "#eff6ff"],
  ["#7c3aed", "#f5f3ff"],
  ["#d97706", "#fef3c7"],
  ["#0891b2", "#ecfeff"],
];

function avatarPair(name = "") {
  return COLORS[(name.charCodeAt(0) || 0) % COLORS.length];
}

function initials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

function Avatar({ name, size }: { name: string; size?: "sm" | "lg" }) {
  const [fg, bg] = avatarPair(name);
  const cls = size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm";
  return (
    <div
      className={`${cls} rounded-full flex items-center justify-center font-bold flex-shrink-0 shadow-sm`}
      style={{ backgroundColor: bg, color: fg }}
    >
      {initials(name)}
    </div>
  );
}

// ── Fallback static data (if API is empty) ──
const fallbackFeatured = {
  videoThumbnail:
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
  review:
    "Nepal changed my perspective on life. The mountains, the people, the culture — Hamro Yatra Adventure made sure I experienced it all in the most authentic way possible.",
  name: "David Thompson",
  location: "USA",
  rating: 5,
  title: "Everest Base Camp Trek",
};

const fallbackCards: Review[] = [
  {
    _id: "f1",
    review:
      "Hamro Yatra Adventure planned our entire Everest Base Camp trek flawlessly. The guides were incredibly knowledgeable, and every detail was taken care of.",
    name: "Sarah Mitchell",
    location: "United States",
    rating: 5,
    title: "Everest Base Camp Trek",
  },
  {
    _id: "f2",
    review:
      "From the moment we landed in Kathmandu, everything was perfect. The Scorpio jeep rental was brand new and our driver knew every hidden scenic spot in Pokhara.",
    name: "James Wilson",
    location: "United Kingdom",
    rating: 5,
    title: "Pokhara Scorpio Jeep Rental",
  },
  {
    _id: "f3",
    review:
      "The Annapurna Circuit trek exceeded all my expectations. Our guide was passionate and made the journey unforgettable. I will definitely book with them again.",
    name: "Priya Sharma",
    location: "India",
    rating: 5,
    title: "Annapurna Circuit Trek",
  },
  {
    _id: "f4",
    review:
      "We booked a family tour to Pokhara and Chitwan. The kids loved the jungle safari, and the whole trip was stress-free. Hamro Yatra Adventure truly cares.",
    name: "Emily Chen",
    location: "Australia",
    rating: 5,
    title: "Pokhara & Chitwan Family Tour",
  },
];

function entityLabel(review: Review): string {
  return (
    review.tour?.title || review.vehicle?.name || review.adventure?.name || ""
  );
}

export function TestimonialsSection({
  reviews,
  content,
}: {
  reviews: Review[];
  content?: {
    badge?: string;
    title?: string;
    highlight?: string;
    video?: string;
    videoThumbnail?: string;
  };
}) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setPlaying(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  const section = {
    badge: "Verified Travelers",
    title: "What Our Travelers Say",
    highlight: "Travelers",
    ...content,
  };

  const apiReviews = reviews;
  const featured = apiReviews.length
    ? {
        videoThumbnail: apiReviews[0].videoThumbnail,
        review: apiReviews[0].review,
        name: apiReviews[0].name,
        location: apiReviews[0].location || "",
        rating: apiReviews[0].rating ?? 5,
        title: entityLabel(apiReviews[0]) || apiReviews[0].title || "",
      }
    : fallbackFeatured;
  const cards = apiReviews.length ? apiReviews.slice(1, 5) : fallbackCards;

  const videoSrc = section.video || "/hero%20video.mp4";
  const videoThumb =
    section.videoThumbnail ||
    featured.videoThumbnail ||
    "/images-5.jpg";

  return (
    <section className="bg-gradient-to-b from-[#F2F4F3]/80 via-white to-gray-50/60 py-14 sm:py-20 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-[#1D7447] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1D7447]" />
            <span>{section.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 tracking-tight mb-3">
            What Our{" "}
            <span className="text-[#1D7447] italic">{section.highlight}</span> Say
          </h2>

          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-500 font-medium">
            <StarRow rating={5} />
            <span>4.9/5 Average Rating across 500+ Happy Guests</span>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ── LEFT COLUMN — Video Highlight + Spotlight Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4 sm:space-y-5"
          >
            {/* Video Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl group bg-black aspect-[16/10]">
              {playing ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={videoThumb}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <Image
                    src={videoThumb}
                    alt="Video testimonial"
                    width={800}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 group-hover:from-black/85 transition-colors" />

                  {/* Play Button */}
                  <button
                    onClick={handlePlay}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    aria-label="Play testimonial video"
                  >
                    <div className="w-14 h-14 bg-[#1D7447] hover:bg-[#145634] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-110 active:scale-95 border-2 border-white/30">
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </div>
                  </button>

                  {/* Video Caption Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block mb-0.5">
                      Traveler Spotlight
                    </span>
                    <p className="text-xs sm:text-sm font-medium drop-shadow-md line-clamp-1">
                      &ldquo;It really made us experience Nepal like never before.&rdquo;
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Spotlight Quote Card */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100/80 relative">
              <Quote className="absolute top-5 right-5 w-8 h-8 text-[#1D7447]/10" />
              <div className="mb-3">
                <StarRow rating={featured.rating} />
              </div>
              <p className="text-sm sm:text-base font-medium text-gray-800 leading-relaxed mb-4">
                &ldquo;{featured.review}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <Avatar name={featured.name} size="lg" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-gray-900 text-sm">
                      {featured.name}
                    </p>
                    <span title="Verified Traveler">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {featured.location ? `${featured.location} • ` : ""}
                    <span className="text-[#1D7447] font-semibold">{featured.title}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN — Modern 2×2 Review Cards ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-5"
          >
            {cards.map((t, i) => (
              <motion.div
                key={t._id || i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 * i }}
                className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] border border-gray-100/80 hover:shadow-xl hover:border-emerald-100 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <StarRow rating={t.rating ?? 5} />
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      Verified
                    </span>
                  </div>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mb-4">
                    &ldquo;{t.review}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
                  <Avatar name={t.name} size="sm" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="font-bold text-gray-900 text-xs truncate">
                        {t.name}
                      </p>
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-[10px] text-gray-400 truncate">
                      {t.location && <span>{t.location} • </span>}
                      <span className="text-[#1D7447] font-medium truncate">
                        {entityLabel(t) || t.title}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;