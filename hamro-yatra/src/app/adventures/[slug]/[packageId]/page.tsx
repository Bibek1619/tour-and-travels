import { connectDB } from "@/lib/db";
import { Adventure } from "@/models/adventure";
import type { Adventure as AdventureType } from "@/lib/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Star,
  ChevronLeft,
  MapPin,
  MessageCircle,
  Mail,
  Phone,
  Mountain,
  Clock,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { getAdventureCategory } from "@/lib/adventure-categories";
import FaqSection from "@/components/faq-section";
import { buildMetadata } from "@/lib/seo";
import MarkdownContent from "@/components/markdown-content";
import AdventureEnquiryButton from "@/components/adventure-enquiry-button";
import { getHeroImage } from "@/lib/cloudinary";
import JsonLd from "@/components/json-ld";
import { adventureJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export const revalidate = 3600;

export async function generateStaticParams() {
  await connectDB();
  const adventures = await Adventure.find({ status: "published" })
    .select("_id slug category")
    .lean();
  return adventures.flatMap((a) => {
    const slug = String(a.category);
    const params = [{ slug, packageId: String(a._id) }];
    if (a.slug) params.push({ slug, packageId: String(a.slug) });
    return params;
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; packageId: string }>;
}): Promise<Metadata> {
  const { slug, packageId } = await params;
  const pkg = await getPackage(slug, packageId);
  if (!pkg) return { title: "Package Not Found" };
  const category = await getAdventureCategory(slug);

  const pkgNameLower = (pkg.name || "").toLowerCase();
  const pkgSlugLower = (pkg.slug || "").toLowerCase();

  // 1. Kushma Bungee Jump (The Cliff Nepal)
  if (
    slug === "bungee" &&
    (pkgSlugLower.includes("kushma") || pkgNameLower.includes("kushma"))
  ) {
    return buildMetadata({
      title: "Kushma Bungee Jump 228m Price 2026 & Booking | The Cliff Nepal | Hamro Yatra",
      description:
        "Book Kushma Bungee Jump (228m) at The Cliff Nepal – world's 2nd highest cliff jump! Official rates NPR 8,000 solo & couple swing options, Pokhara transfers & GoPro video. Instant WhatsApp booking.",
      path: `/adventures/${slug}/${packageId}`,
      keywords: [
        "kushma bungee jump price 2026",
        "kushma bungee jump",
        "the cliff nepal kushma",
        "world second highest bungee jump",
        "kushma 228m bungee",
        "kushma cliff jump tickets",
        "couple swing nepal kushma",
        "kushma bungee cost for foreigners",
        "kushma bungee day trip from pokhara",
        "kushma parbat bungee jumping",
        "highest bungee jump in nepal",
        "bungee jumping in nepal",
        "the cliff nepal resort booking",
        "kushma bungee jump booking whatsapp",
      ],
      images: pkg.images || [],
    });
  }

  // 2. Pokhara Tower Bungee Jump (Hemja 80m HighGround)
  if (
    slug === "bungee" &&
    (pkgSlugLower.includes("pokhara") ||
      pkgNameLower.includes("pokhara") ||
      pkgNameLower.includes("hemja"))
  ) {
    return buildMetadata({
      title: "Pokhara Bungee Jumping Price 2026 (Hemja 80m Water Touch) | Hamro Yatra",
      description:
        "Experience Pokhara Tower Bungee Jump (80m) at Hemja with thrilling water touch! Just 20 mins from Lakeside. Official rates NPR 5,000, certified safety, video packages & easy WhatsApp booking.",
      path: `/adventures/${slug}/${packageId}`,
      keywords: [
        "pokhara bungee jumping price",
        "hemja pokhara bungee jump",
        "pokhara tower bungee jump 80m",
        "water touch bungee pokhara",
        "highground adventures pokhara bungee",
        "bungee jumping in pokhara lakeside",
        "pokhara bungee booking whatsapp",
        "bungee jumping cost in pokhara",
        "safest bungee jumping pokhara",
        "pokhara bungee jump price 2026",
        "bungee jumping nepal pokhara",
      ],
      images: pkg.images || [],
    });
  }

  // 3. Pokhara Tandem Paragliding (Sarangkot)
  if (
    slug === "paragliding" ||
    pkg.category === "paragliding" ||
    pkgSlugLower.includes("paragliding") ||
    pkgNameLower.includes("paragliding")
  ) {
    return buildMetadata({
      title: "Pokhara Paragliding Tandem Flight Price 2026 | Sarangkot Launch | Hamro Yatra",
      description:
        "Book tandem paragliding in Pokhara from Sarangkot over Fewa Lake with panoramic Annapurna views! Official 2026 price NPR 8,500, certified APPI pilots, GoPro photo/video & hotel transfers.",
      path: `/adventures/${slug}/${packageId}`,
      keywords: [
        "pokhara paragliding tandem flight",
        "paragliding in pokhara price 2026",
        "sarangkot paragliding pokhara booking",
        "tandem paragliding pokhara cost",
        "paragliding over fewa lake pokhara",
        "best paragliding in pokhara",
        "pokhara paragliding flight time",
        "pokhara paragliding photo video price",
        "safest paragliding pokhara nepal",
        "sarangkot to lake landing paragliding",
        "paragliding cost in pokhara for foreigners",
        "pokhara paragliding whatsapp booking",
        "annapurna paragliding pokhara",
      ],
      images: pkg.images || [],
    });
  }

  const description =
    pkg.shortDescription ||
    `${pkg.name} - ${pkg.duration || ""} in ${pkg.location || "Nepal"}. Price NPR ${pkg.price}. Book with Hamro Yatra Adventure.`;
  return buildMetadata({
    title: `${pkg.name} - ${category.name} Package Nepal`,
    description,
    path: `/adventures/${slug}/${packageId}`,
    keywords: [
      pkg.name,
      `${pkg.name.toLowerCase()} price`,
      `book ${pkg.name.toLowerCase()}`,
      `${pkg.name.toLowerCase()} cost`,
      `${category.name.toLowerCase()} in Nepal`,
      `${category.name.toLowerCase()} booking Nepal`,
      "Nepal adventure package",
      `${pkg.location || "Nepal"} adventure`,
    ],
    images: pkg.images || [],
  });
}

async function getPackage(
  slug: string,
  packageId: string
): Promise<AdventureType | null> {
  await connectDB();
  // The package segment can be either a MongoDB ObjectId (used by internal
  // links) or a slug (used by older/SEO-friendly links and the footer).
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(packageId);
  const adventure = await Adventure.findOne({
    ...(isObjectId ? { _id: packageId } : { slug: packageId }),
    category: slug,
    status: "published",
  } as unknown as Parameters<typeof Adventure.findOne>[0]).lean();
  if (!adventure) return null;
  return JSON.parse(JSON.stringify(adventure)) as AdventureType;
}

export default async function AdventurePackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string; packageId: string }>;
}) {
  const { slug, packageId } = await params;
  const category = await getAdventureCategory(slug);
  const pkg = await getPackage(slug, packageId);

  if (!pkg) {
    return (
      <div>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
          <Mountain className="w-20 h-20 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            Package Not Found
          </h2>
          <Link
            href={`/adventures/${slug}`}
            className="text-orange-600 hover:underline"
          >
            ← Back to {category.name}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const images =
    pkg.images && pkg.images.length > 0 ? pkg.images : [category.image];
  const price = pkg.price || 0;
  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in booking ${pkg.name}.\n\n` +
      `Duration: ${pkg.duration}\n` +
      `Price: NPR ${price.toLocaleString()}\n\n` +
      `Can you provide more details?`
  );

  return (
    <div>
      <JsonLd
        data={adventureJsonLd({
          name: pkg.name,
          description: pkg.shortDescription,
          image: getHeroImage(images[0]),
          url: `/adventures/${slug}/${packageId}`,
          category: category.name,
          location: pkg.location,
          duration: pkg.duration,
          price,
          rating: pkg.rating,
          ratingCount: pkg.reviewsCount || 0,
          faqs: pkg.faqs,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Adventures", url: "/adventures" },
          { name: category.name, url: `/adventures/${slug}` },
          { name: pkg.name, url: `/adventures/${slug}/${packageId}` },
        ])}
      />
      <Navbar />
      
      {/* Hero Section - BestTrip Style */}
      <section className="bg-gray-50 py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <article className="overflow-hidden rounded-3xl bg-white shadow-lg">
            <div className="grid lg:grid-cols-12">
              {/* Image */}
              <div className="relative min-h-[320px] sm:min-h-[420px] lg:col-span-7 lg:min-h-[600px]">
                <Image
                  src={images[0]}
                  alt={`${pkg.name} — ${pkg.location}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-gray-900 shadow-sm backdrop-blur">
                  <MapPin className="h-4 w-4 text-orange-600" />
                  {pkg.location}
                </div>
                {pkg.duration && (
                  <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm">
                    <Clock className="h-4 w-4 text-orange-400" />
                    {pkg.duration}
                  </div>
                )}
                {pkg.difficulty && (
                  <div className="absolute left-5 top-5 inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                    {pkg.difficulty}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5 lg:p-12">
                <p className="text-sm font-semibold text-orange-600">
                  {category.name}
                </p>
                <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl xl:text-5xl">
                  {pkg.name}
                </h1>
                {pkg.shortDescription && (
                  <p className="mt-4 max-w-prose text-base leading-relaxed text-gray-600">
                    {pkg.shortDescription}
                  </p>
                )}

                <div className="mt-8 flex items-end justify-between gap-4 border-t border-gray-200 pt-6">
                  <div>
                    <p className="text-sm text-gray-600">Starting from</p>
                    <p className="text-3xl font-semibold tracking-tight text-gray-900">
                      NPR {price.toLocaleString("en-IN")}
                      <span className="ml-1 text-sm font-normal text-gray-600">
                        per person
                      </span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      USD ${Math.round(price / 130)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <AdventureEnquiryButton
                    packageName={pkg.name}
                    packageId={pkg._id}
                    packageType="adventure"
                  />
                  <a
                    href={`https://wa.me/9779856006671?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-whatsapp-label={`Adventure Chat: ${pkg.name}`}
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white px-6 py-3.5 text-sm font-bold shadow-lg shadow-green-600/20 transition-all hover:scale-[1.02] active:scale-95 group"
                  >
                    <MessageCircle className="h-5 w-5 fill-white/20 group-hover:scale-110 transition-transform" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {/* Contact Info - Mobile Only */}
                <div className="lg:hidden mt-6 pt-6 border-t border-gray-200 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Phone className="w-4 h-4 text-orange-600" />
                    <a href="tel:+9779856006671" className="hover:text-orange-600">
                      +977 9856006671
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Mail className="w-4 h-4 text-orange-600" />
                    <a href="mailto:hamroyatraadventure@gmail.com" className="hover:text-orange-600 text-xs break-all">
                      hamroyatraadventure@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Description & Details */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Adventure</h2>
              <MarkdownContent content={pkg.description || ""} />
            </div>

            {pkg.safetyInfo && (
              <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                <h3 className="font-bold text-red-800 mb-2">Safety Info</h3>
                <p className="text-red-700 text-sm">{pkg.safetyInfo}</p>
              </div>
            )}

            {pkg.bestSeason && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h3 className="font-bold text-blue-800 mb-1">Best Season</h3>
                <p className="text-blue-700 text-sm">{pkg.bestSeason}</p>
              </div>
            )}

            {pkg.faqs && pkg.faqs.length > 0 && (
              <div className="mt-8">
                <FaqSection
                  title="Frequently Asked Questions"
                  items={pkg.faqs}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Booking Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
            Starting from
          </p>
          <p className="text-base font-extrabold text-gray-900">
            NPR {price.toLocaleString("en-IN")}
          </p>
        </div>
        <a
          href={`https://wa.me/9779856006671?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          data-whatsapp-label={`Adventure Sticky Mobile: ${pkg.name}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-green-600/25 active:scale-95 transition-all"
        >
          <MessageCircle className="w-4 h-4 fill-white/20" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      <Footer />
    </div>
  );
}