"use client";

import { useState, useEffect, useRef } from "react";
import {
  Star,
  X,
  User,
  Send,
  CheckCircle2,
  MessageSquare,
  MapPin,
} from "lucide-react";

type ReviewItem = {
  _id: string;
  name?: string;
  rating?: number;
  review?: string;
  createdAt?: string;
};

export default function ReviewSection({
  entityType,
  entityId,
  entityTitle,
  noun = "experience",
  initialReviews,
  initialTotal,
  initialAvgRating,
}: {
  entityType: "tour" | "vehicle" | "adventure";
  entityId: string;
  entityTitle: string;
  noun?: string;
  initialReviews?: ReviewItem[];
  initialTotal?: number;
  initialAvgRating?: number;
}) {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews ?? []);
  const [totalReviews, setTotalReviews] = useState(initialTotal ?? 0);
  const [avgRating, setAvgRating] = useState(initialAvgRating ?? 0);
  const [loadingReviews, setLoadingReviews] = useState(
    initialReviews === undefined
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const hasInitial = useRef(initialReviews !== undefined);

  const [showReview, setShowReview] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!entityId) return;

    if (hasInitial.current) {
      hasInitial.current = false;
      return;
    }

    (async () => {
      try {
        const res = await fetch(`/api/reviews/${entityType}/${entityId}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (!cancelled && data.success) {
          setReviews(data.data || []);
          setTotalReviews(data.total || 0);
          setAvgRating(data.avgRating || 0);
        }
      } catch (err) {
        if (!cancelled) console.error("Error fetching reviews:", err);
      } finally {
        if (!cancelled) setLoadingReviews(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [entityType, entityId, refreshKey]);

  const openReview = () => {
    setError("");
    setShowReview(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    if (!review.trim()) {
      setError("Please write your review.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          [entityType]: entityId,
          name: name.trim(),
          email: email.trim(),
          location: location.trim(),
          rating,
          review: review.trim(),
        }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }
      setName("");
      setEmail("");
      setLocation("");
      setRating(0);
      setReview("");
      setThanks(true);
      setRefreshKey((k) => k + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setShowReview(false);
    setThanks(false);
    setName("");
    setEmail("");
    setRating(0);
    setReview("");
    setError("");
  };

  const formatDate = (date?: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      {/* ── REVIEW SECTION (list + summary + "Write a Review" button) ── */}
      <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-3xl shadow-sm p-6 sm:p-8 md:p-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          <div className="text-center sm:text-left">
            <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-1.5 block">
              Guest Feedback &amp; Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-2">
              {entityTitle ? `Traveler Reviews for "${entityTitle}"` : "Traveler Reviews"}
            </h2>
            <p className="text-gray-600 text-sm font-light">
              Real experiences from travelers who explored Nepal with us.
            </p>
          </div>
          <button
            onClick={openReview}
            className="flex items-center gap-2.5 font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg group bg-[#1D7447] text-white hover:bg-[#165a36] text-sm cursor-pointer shrink-0"
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform" />
            Write a Review
          </button>
        </div>

        {/* Rating Summary */}
        {totalReviews > 0 && (
          <div className="bg-[#F2F4F3]/70 border border-gray-200/60 rounded-2xl p-4 sm:p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(avgRating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
                {avgRating.toFixed(1)}
              </span>
              <span className="text-xs sm:text-sm text-gray-500 font-light">
                / 5.0 Rating
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1D7447]" />
              <span>Based on {totalReviews} verified guest review{totalReviews !== 1 ? "s" : ""}</span>
            </div>
          </div>
        )}

        {/* Reviews List */}
        {loadingReviews ? (
          <p className="text-gray-500 py-8 text-center text-sm font-light">Loading verified reviews...</p>
        ) : reviews.length > 0 ? (
          <div className="space-y-4 sm:space-y-5">
            {reviews.map((r) => (
              <div key={r._id} className="bg-[#F2F4F3]/50 border border-gray-200/60 rounded-2xl p-5 sm:p-6 hover:bg-[#F2F4F3]/80 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-[#1D7447] font-bold font-serif flex-shrink-0 text-sm">
                      {r.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-serif font-bold text-gray-900 text-base">{r.name}</p>
                        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100/60">
                          <CheckCircle2 className="w-2.5 h-2.5 text-[#1D7447]" /> Verified
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 font-light">
                        {formatDate(r.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= (r.rating || 0)
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-light">{r.review}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border border-dashed border-gray-200 rounded-2xl">
            <p className="text-gray-500 text-sm font-light mb-3">
              No reviews yet for this {noun}.
            </p>
            <button
              onClick={openReview}
              className="text-xs font-bold text-[#1D7447] hover:underline uppercase tracking-wider"
            >
              Be the first to leave a review
            </button>
          </div>
        )}
      </div>

      {/* ── REVIEW POPUP (modal form) ── */}
      {showReview && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
          <div
            className="fixed inset-0"
            onClick={handleClose}
          />
          <div className="relative w-full max-w-lg bg-[#FDFDFD] rounded-3xl shadow-2xl border border-gray-100 max-h-[90vh] overflow-hidden my-auto z-10 flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="sticky top-0 bg-[#1A2B23] text-white px-6 py-5 rounded-t-3xl flex items-center justify-between border-b border-white/10 z-10">
              <div>
                <span className="text-emerald-400 font-bold tracking-[0.25em] uppercase text-[9px] block">
                  Feedback
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">Share Your Review</h3>
                {entityTitle && (
                  <p className="text-emerald-200/80 text-xs mt-0.5 line-clamp-1 font-light">
                    Experience with &quot;{entityTitle}&quot;
                  </p>
                )}
              </div>
              <button
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {thanks ? (
              /* Thank You State */
              <div className="p-8 sm:p-12 text-center">
                <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5 text-[#1D7447]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-gray-900 mb-2">
                  Thank You for Your Review!
                </h4>
                <p className="text-gray-600 mb-8 leading-relaxed text-sm font-light max-w-sm mx-auto">
                  We sincerely appreciate you sharing your experience. Your feedback helps fellow travelers plan their Himalayan journey.
                </p>
                <button
                  onClick={handleClose}
                  className="bg-[#1D7447] hover:bg-[#165a36] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              /* Review Form */
              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
                {/* Star Rating */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Your Overall Rating <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-1.5 bg-[#F2F4F3]/60 p-3 rounded-2xl border border-gray-150">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-125 cursor-pointer"
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      >
                        <Star
                          className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                            star <= (hoverRating || rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-auto text-xs sm:text-sm font-bold text-gray-800">
                      {rating > 0 ? `${rating} / 5 Stars` : "Tap to rate"}
                    </span>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1D7447] focus:border-transparent outline-none text-sm text-gray-900 bg-white"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address <span className="text-gray-400 text-xs font-normal">(optional, stays private)</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1D7447] focus:border-transparent outline-none text-sm text-gray-900 bg-white"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                    Home Country / City <span className="text-gray-400 text-xs font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Sydney, Australia"
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1D7447] focus:border-transparent outline-none text-sm text-gray-900 bg-white"
                    />
                  </div>
                </div>

                {/* Review */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
                    Your Review Story <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                    <textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      rows={3}
                      placeholder="Tell us about the vehicle condition, guide, route, scenery, or support..."
                      className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1D7447] focus:border-transparent outline-none text-sm text-gray-900 bg-white resize-y"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1D7447] hover:bg-[#165a36] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
                >
                  {submitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Submit Verified Review
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}