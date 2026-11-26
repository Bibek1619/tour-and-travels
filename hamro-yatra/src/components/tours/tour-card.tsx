"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Clock, MapPin, ChevronRight } from "lucide-react";
import { formatDuration, type Tour } from "@/lib/types";

interface TourCardListProps {
  tours: Tour[];
}

export default function TourCard({ tours }: TourCardListProps) {
  if (tours.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">
          No tour packages available at the moment.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map((tour) => {
        const rating = tour.rating ?? 0;
        const reviewCount = tour.reviewsCount ?? 0;
        return (
          <Link key={tour._id} href={`/tours/${tour.slug}`} className="group block h-full">
            <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-2xl md:rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full flex flex-col justify-between">
              {/* Image Section */}
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <Image
                  src={
                    tour.images?.[0] ||
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                  }
                  alt={tour.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-[#1D7447] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                  Featured Tour
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  {/* Rating */}
                  {(rating > 0 || reviewCount > 0) && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(rating)
                                ? "fill-amber-400 text-amber-400"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-xs text-gray-900">{rating}</span>
                      {reviewCount > 0 && (
                        <span className="text-[11px] text-gray-500">
                          ({reviewCount} reviews)
                        </span>
                      )}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-gray-900 mb-3 line-clamp-2 group-hover:text-[#1D7447] transition-colors leading-snug">
                    {tour.title}
                  </h3>

                  {/* Location and Duration */}
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-3 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#1D7447] shrink-0" />
                      <span className="truncate max-w-[140px]">{tour.location || "Nepal"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5 text-[#1D7447] shrink-0" />
                      <span>{formatDuration(tour.durationDays, tour.durationText)}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed">
                    {tour.shortOverview ||
                      "Explore Nepal with this professionally guided tour package."}
                  </p>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                      Starting from
                    </p>
                    <p className="text-xl sm:text-2xl font-serif font-bold text-gray-900">
                      Rs {tour.price?.toLocaleString("en-IN")}
                      <span className="text-xs font-normal text-gray-500 font-sans">
                        {" "}/ person
                      </span>
                    </p>
                  </div>
                  <span className="bg-[#1D7447] group-hover:bg-[#155734] text-white font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-1 text-xs sm:text-sm shadow-sm group-hover:shadow-md">
                    View Tour
                    <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
