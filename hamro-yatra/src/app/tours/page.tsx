import { connectDB } from "@/lib/db";
import { TourPackage } from "@/models/tourPackage";
import type { Tour } from "@/lib/types";
import Image from "next/image";
import { MessageSquare, Phone, Mail } from "lucide-react";
import TourCard from "@/components/tours/tour-card";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { buildMetadata } from "@/lib/seo";
import { getPageContent } from "@/lib/page-content";
import { getHeroImage } from "@/lib/cloudinary";
import { getIcon } from "@/lib/icon-map";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Nepal Tour Packages 2026 | Pokhara",
  description:
    "Best Nepal tour packages from Pokhara: Kathmandu, Chitwan safari & Lumbini. Expert-guided sightseeing tours, 26+ years experience. Book online today.",
  path: "/tours",
  keywords: [
    "Nepal tour packages",
    "Kathmandu Pokhara tour package",
    "Pokhara to Chitwan tour",
    "Chitwan jungle safari",
    "Lumbini tour package",
    "Kathmandu tour package",
    "Pokhara tour packages",
    "Nepal sightseeing tour",
    "Nepal cultural tour",
    "Nepal tour cost",
    "best Nepal tour company",
  ],
});

async function getTours(): Promise<Tour[]> {
  await connectDB();
  const tours = await TourPackage.find({ category: "tour", status: "published" })
    .sort({ sortOrder: 1, createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(tours)) as Tour[];
}

export default async function TourPackagesPage() {
  const [tours, content] = await Promise.all([
    getTours(),
    getPageContent("tours"),
  ]);
  const hero = content.hero;
  const section = content.section;
  const customize = content.customize;

  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Tours", url: "/tours" },
        ])}
      />
      <Navbar />
      <div className="min-h-screen bg-[#F2F4F3]">
        <main>
          {/* Hero Section */}
          <section className="relative h-[380px] md:h-[420px] overflow-hidden bg-[#1A2B23]">
            <Image
              src={getHeroImage(hero.image)}
              alt={hero.title}
              fill
              priority
              sizes="100vw"
              quality={85}
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B23] via-black/40 to-black/60 z-[1]" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
              <span className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
                Curated Experiences • 26+ Years Experience
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 tracking-tight drop-shadow-sm">
                {hero.title}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl font-light leading-relaxed">
                {hero.subtitle}
              </p>
            </div>
          </section>

          {/* Tours Section */}
          <section className="py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10 md:mb-14">
                <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
                  Tailored Itineraries
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3 tracking-tight">
                  {section.title}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto font-light">
                  {section.subtitle}
                </p>
              </div>
              <TourCard tours={tours} />
            </div>
          </section>

          {/* Customize Tour CTA Section */}
          <section className="py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-3xl shadow-xl p-6 sm:p-10 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
                      Custom Travel Planning
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
                      {customize.title}
                    </h2>
                    <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed font-light">
                      {customize.paragraph}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {(customize.points ?? []).map((rawPoint, index) => {
                        const point = rawPoint as { icon: string; text: string };
                        const PointIcon = getIcon(String(point.icon ?? "Calendar"));
                        return (
                          <li
                            key={index}
                            className="flex items-center gap-3 text-gray-700 text-sm sm:text-base"
                          >
                            <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 text-[#1D7447]">
                              <PointIcon className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-gray-800">{point.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <a
                        href={customize.primaryLink}
                        className="inline-flex items-center justify-center gap-2 bg-[#1D7447] hover:bg-[#165a36] text-white px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        {customize.primaryText}
                      </a>
                      <a
                        href={customize.secondaryLink}
                        className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide border border-gray-300 transition-all shadow-sm cursor-pointer"
                      >
                        <Phone className="w-4 h-4 text-[#1D7447]" />
                        {customize.secondaryText}
                      </a>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                      <video
                        className="w-full h-[360px] md:h-[400px] object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      >
                        <source src={customize.videoSrc} type="video/mp4" />
                      </video>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-[#FDFDFD]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-gray-100 max-w-[260px]">
                      <p className="text-xs text-gray-500 mb-2 font-light">
                        {customize.helpText}
                      </p>
                      <div className="flex items-center gap-2 text-[#1D7447] font-semibold text-xs">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{customize.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#1D7447] font-semibold text-xs mt-1">
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>{customize.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}