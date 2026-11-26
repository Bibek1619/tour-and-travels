import { connectDB } from "@/lib/db";
import { TourPackage } from "@/models/tourPackage";
import type { TrekRegion } from "@/lib/regions";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { buildMetadata } from "@/lib/seo";
import { getPageContent } from "@/lib/page-content";
import { getHeroImage } from "@/lib/cloudinary";
import { getIcon } from "@/lib/icon-map";
import { getTrekRegions } from "@/lib/regions";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Nepal Trekking Packages 2026 – Everest, Annapurna, Langtang & Manaslu",
  description:
    "Book Nepal trekking packages with the best trekking company: Everest Base Camp, Annapurna Circuit, Langtang Valley & Manaslu treks. Expert guides, permits included, 26+ years experience.",
  path: "/trek-packages",
  keywords: [
    "trekking packages Nepal",
    "Nepal trekking packages 2026",
    "Everest Base Camp trek package",
    "Everest Base Camp trek cost",
    "Annapurna Circuit trekking",
    "Langtang Valley trek",
    "Manaslu Circuit trek",
    "Himalaya treks",
    "best trekking company in Nepal",
    "Nepal trekking agency",
    "Nepal trekking cost",
    "trekking with guide Nepal",
    "Nepal trekking permits",
    "Visit Nepal 2026",
  ],
});

async function getTrekCount(keyword: string): Promise<number> {
  await connectDB();
  const regex = new RegExp(keyword, "i");
  const count = await TourPackage.countDocuments({
    category: "trek",
    status: "published",
    $or: [
      { title: { $regex: regex } },
      { location: { $regex: regex } },
      { slug: { $regex: regex } },
    ],
  });
  return count;
}

export default async function TrekPackagesPage() {
  const trekRegions: TrekRegion[] = await getTrekRegions();
  const counts = await Promise.all(
    trekRegions.map((r) => getTrekCount(r.keyword))
  );
  const content = await getPageContent("trek-packages");
  const hero = content.hero;
  const section = content.section;
  const info = content.info;

  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Trek Packages", url: "/trek-packages" },
        ])}
      />
      <Navbar />
      <main className="min-h-screen bg-[#F2F4F3]">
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
              Himalayan Expeditions • Certified Local Guides
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 tracking-tight drop-shadow-sm">
              {hero.title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
              {hero.subtitle}
            </p>
          </div>
        </section>

        {/* Trekking Regions Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 md:mb-14">
              <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
                Iconic Mountain Regions
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3 tracking-tight">
                {section.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto font-light">
                {section.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trekRegions.map((region, index) => {
                const trekCount = counts[index];
                return (
                  <Link
                    key={region.id}
                    href={`/trek-packages/${region.id}`}
                    className="block group h-full"
                  >
                    <div className="bg-[#FDFDFD] rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full flex flex-col justify-between">
                      <div className="relative h-52 overflow-hidden">
                        <Image
                          src={region.image}
                          alt={region.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        {trekCount > 0 && (
                          <div className="absolute top-3 right-3 bg-[#1D7447] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                            {trekCount} Trek{trekCount !== 1 ? "s" : ""}
                          </div>
                        )}
                      </div>
                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <div>
                          <h3 className="text-lg font-serif font-bold text-gray-900 mb-2 group-hover:text-[#1D7447] transition-colors leading-snug">
                            {region.name}
                          </h3>
                          <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 font-light leading-relaxed">
                            {region.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-[#1D7447] font-semibold text-xs sm:text-sm pt-3 border-t border-gray-100 mt-2">
                          <span>Explore Treks</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="bg-[#FDFDFD] py-12 md:py-16 border-t border-gray-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {(info.cards ?? []).map((rawCard, index) => {
                const card = rawCard as { icon: string; title: string; description: string };
                const CardIcon = getIcon(String(card.icon ?? "Mountain"));
                return (
                  <div
                    key={index}
                    className="bg-[#F2F4F3]/60 p-6 sm:p-8 rounded-2xl md:rounded-3xl border border-gray-200/60 text-center hover:bg-[#F2F4F3] transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-4 text-[#1D7447]">
                      <CardIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-gray-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-light">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}