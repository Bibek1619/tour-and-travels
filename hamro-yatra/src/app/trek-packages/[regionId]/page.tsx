import { connectDB } from "@/lib/db";
import { TourPackage } from "@/models/tourPackage";
import { formatDuration, type Tour } from "@/lib/types";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Mountain,
  TrendingUp,
  MapPin,
  Clock,
  Star,
  ArrowLeft,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { buildMetadata } from "@/lib/seo";
import { getCardImage, getHeroImage } from "@/lib/cloudinary";
import { getTrekRegion, getTrekRegions, type TrekRegion } from "@/lib/regions";

export const revalidate = 3600;

export async function generateStaticParams() {
  const regions = await getTrekRegions();
  return regions.map((r) => ({ regionId: r.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ regionId: string }>;
}): Promise<Metadata> {
  const { regionId } = await params;
  const region = (await getTrekRegion(regionId)) ?? DEFAULT_REGION;
  return buildMetadata({
    title: `${region.name} - Trekking Packages Nepal`,
    description: region.description,
    path: `/trek-packages/${regionId}`,
    keywords: [
      `${region.keyword} trekking`,
      `${region.keyword} trek package`,
      `${region.keyword} trail Nepal`,
      `${region.keyword} trek cost`,
      `best ${region.keyword} treks`,
      `${region.keyword} trek guide`,
      `${region.keyword} trek permit`,
      "Nepal trekking packages",
    ],
  });
}

const DEFAULT_REGION: TrekRegion = {
  id: "everest",
  name: "Everest Region Trekking",
  description:
    "Home to the world's highest peak Mount Everest (8,848m), the Everest region offers iconic treks through Sherpa villages, Buddhist monasteries, and stunning Himalayan panoramas.",
  image: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1920",
  keyword: "everest",
};

async function getTreksByRegion(keyword: string): Promise<Tour[]> {
  await connectDB();
  const regex = new RegExp(keyword, "i");
  const treks = await TourPackage.find({
    category: "trek",
    status: "published",
    $or: [
      { title: { $regex: regex } },
      { location: { $regex: regex } },
      { slug: { $regex: regex } },
    ],
  })
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(treks)) as Tour[];
}

function getDifficultyColor(difficulty?: string) {
  const colors: Record<string, string> = {
    easy: "bg-green-100 text-green-700",
    moderate: "bg-yellow-100 text-yellow-700",
    hard: "bg-red-100 text-red-700",
    challenging: "bg-orange-100 text-orange-700",
  };
  return colors[difficulty?.toLowerCase() || ""] || "bg-gray-100 text-gray-700";
}

export default async function TrekRegionPage({
  params,
}: {
  params: Promise<{ regionId: string }>;
}) {
  const { regionId } = await params;
  const region = (await getTrekRegion(regionId)) ?? DEFAULT_REGION;
  const treks = await getTreksByRegion(region.keyword);

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-[#F2F4F3]">
        {/* Hero Section */}
        <section className="relative h-[380px] md:h-[420px] overflow-hidden bg-[#1A2B23]">
          <Image
            src={getHeroImage(region.image)}
            alt={region.name}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B23] via-black/40 to-black/60 z-[1]" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
            <span className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
              Region Guide • Certified Local Experts
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-3 tracking-tight drop-shadow-sm">
              {region.name}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-3xl mx-auto font-light leading-relaxed">
              {region.description}
            </p>
          </div>
        </section>

        {/* Back Button */}
        <section className="bg-[#FDFDFD] border-b border-gray-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
            <Link
              href="/trek-packages"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-[#1D7447] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#1D7447]" />
              <span>Back to All Regions</span>
            </Link>
          </div>
        </section>

        {/* Trek Cards Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-1 block">
                Expeditions
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-1">
                Available Treks
              </h2>
              <p className="text-gray-600 text-sm font-light">
                {treks.length} trek{treks.length !== 1 ? "s" : ""} in {region.name}
              </p>
            </div>

            {treks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {treks.map((trek, index) => (
                  <Link
                    key={trek._id}
                    href={`/treks/${trek.slug}`}
                    className="block group h-full"
                  >
                    <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-2xl md:rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full flex flex-col justify-between">
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={getCardImage(
                            trek.images?.[0] ||
                            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
                          )}
                          alt={trek.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          priority={index < 3}
                          loading={index < 3 ? undefined : "lazy"}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute top-3 right-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold shadow-md ${getDifficultyColor(trek.difficulty)}`}
                          >
                            {trek.difficulty || "Moderate"}
                          </span>
                        </div>
                        {(trek.rating ?? 0) > 0 && (
                          <div className="absolute top-3 left-3 bg-[#FDFDFD]/95 backdrop-blur-md px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-md border border-gray-100">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span className="text-xs font-bold text-gray-900">
                              {trek.rating}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-1 justify-between">
                        <div>
                          <h3 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-[#1D7447] transition-colors line-clamp-2 leading-snug">
                            {trek.title}
                          </h3>
                          <div className="space-y-1.5 mb-3 text-xs text-gray-600">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#1D7447] flex-shrink-0" />
                              <span className="truncate">
                                {trek.location || "Nepal"}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-[#1D7447] flex-shrink-0" />
                              <span>{formatDuration(trek.durationDays, trek.durationText)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-3.5 h-3.5 text-[#1D7447] flex-shrink-0" />
                              <span className="truncate">
                                Max Altitude: {trek.maxAltitude || "N/A"}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 font-light leading-relaxed">
                            {trek.shortOverview ||
                              "Experience the breathtaking beauty and culture of the Himalayas."}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
                          <div>
                            <span className="text-xl sm:text-2xl font-serif font-bold text-gray-900">
                              ${trek.price}
                            </span>
                            <span className="text-xs font-normal text-gray-500 font-sans">
                              {" "}/person
                            </span>
                          </div>
                          <button className="bg-[#1D7447] group-hover:bg-[#155734] text-white px-4 py-2 rounded-xl font-semibold transition-all text-xs sm:text-sm shadow-sm group-hover:shadow-md cursor-pointer">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-[#FDFDFD] rounded-3xl border border-gray-200/60 p-8">
                <Mountain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2">
                  No Treks Available
                </h3>
                <p className="text-gray-500 mb-6 text-sm font-light">
                  We&apos;re currently updating trek packages for this region.
                </p>
                <Link
                  href="/trek-packages"
                  className="inline-flex items-center gap-2 bg-[#1D7447] hover:bg-[#165a36] text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Browse All Regions
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
