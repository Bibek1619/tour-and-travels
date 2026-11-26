import { connectDB } from "@/lib/db";
import { Blog } from "@/models/blog";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/json-ld";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Nepal Travel Blog – Trekking Guides, Winter Tours & Scorpio Rental Tips | Hamro Yatra",
  description:
    "Expert Nepal travel guides, winter tour in Manang itineraries, 4WD Scorpio rental Pokhara tips, EBC & ABC trekking advice, and cultural heritage insights from veteran Himalayan guides with 26+ years experience.",
  path: "/blog",
  keywords: [
    "winter tour in Manang",
    "winter tour in manage",
    "Manang winter tour",
    "Nepal travel blog",
    "Nepal travel blog 2026",
    "Nepal trekking guide",
    "winter trekking in Nepal",
    "Scorpio rental Pokhara guide",
    "Scorpio rent in Pokhara",
    "4WD jeep rental Nepal",
    "Everest Base Camp guide",
    "Annapurna Base Camp tips",
    "Nepal travel tips 2026",
    "best time trek Nepal",
    "Kathmandu UNESCO heritage sites tour",
    "Tilicho Lake winter road trip",
    "Nepal adventure blog",
    "Himalayan trekking advice",
    "altitude sickness prevention",
    "Nepal tour planning blog",
  ],
});

async function getBlogs() {
  await connectDB();
  const blogs = await Blog.find({ status: "published" })
    .sort({ featured: -1, createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(blogs));
}

async function getCategories() {
  await connectDB();
  const categories = await Blog.distinct("category", { status: "published" });
  return categories;
}

export default async function BlogPage() {
  const blogs = await getBlogs();
  const categories = await getCategories();
  const featuredPost = blogs[0];
  const recentPosts = blogs.slice(1);

  // JSON-LD for blog listing page
  const blogListJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Hamro Yatra Adventure Travel Blog",
    description: "Expert Nepal travel guides, trekking tips, and adventure stories from experienced guides",
    url: "https://hamroyatraadventure.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Hamro Yatra Adventure",
      logo: {
        "@type": "ImageObject",
        url: "https://hamroyatraadventure.com/hamro%20yatra.jpeg",
      },
    },
    blogPost: blogs.slice(0, 10).map((post: typeof featuredPost) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: post.featuredImage,
      datePublished: post.createdAt,
      dateModified: post.updatedAt,
      author: {
        "@type": "Person",
        name: post.author.name,
      },
      publisher: {
        "@type": "Organization",
        name: "Hamro Yatra Adventure",
      },
      url: `https://hamroyatraadventure.com/blog/${post.slug}`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://hamroyatraadventure.com/blog/${post.slug}`,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://hamroyatraadventure.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://hamroyatraadventure.com/blog",
      },
    ],
  };

  return (
    <div>
      <JsonLd data={blogListJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Navbar />
      <main className="min-h-screen bg-[#F2F4F3]">
        {/* Hero Section */}
        <section className="bg-[#1A2B23] text-white py-14 md:py-18 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B23] via-black/40 to-black/60 z-[1]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <span className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-3 inline-block bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
              Himalayan Travel Guides • 26+ Years Experience
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-3 tracking-tight drop-shadow-sm">
              Nepal Travel Blog &amp; Adventure Stories
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
              Expert trekking guides, off-road Scorpio advice, and authentic cultural stories curated by local Himalayan guides.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-[#FDFDFD] border-b border-gray-200/60 sticky top-[92px] sm:top-[105px] z-30 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/blog"
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#1D7447] text-white shadow-sm transition-all"
              >
                All Posts
              </Link>
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#F2F4F3] text-gray-700 hover:bg-emerald-50 hover:text-[#1D7447] transition-colors"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-10 md:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
                Editor&apos;s Pick
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-6">
                Featured Story
              </h2>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="block group"
              >
                <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden">
                      <Image
                        src={featuredPost.featuredImage}
                        alt={featuredPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#1D7447] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                          {featuredPost.category}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-3 group-hover:text-[#1D7447] transition-colors leading-snug">
                        {featuredPost.title}
                      </h3>
                      <p className="text-gray-600 mb-6 line-clamp-3 text-sm sm:text-base font-light leading-relaxed">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-5 text-xs text-gray-500 mb-6">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#1D7447]" />
                          {new Date(featuredPost.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#1D7447]" />
                          {featuredPost.readTime} min read
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-[#1D7447] font-semibold text-sm group-hover:gap-2.5 transition-all">
                        Read Full Story
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Recent Posts Grid */}
        <section className="py-8 md:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
              Himalayan Journal
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-8">
              Recent Articles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {recentPosts.map((post: typeof featuredPost) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}`}
                  className="block group bg-[#FDFDFD] border border-gray-200/80 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="relative h-48 sm:h-52 overflow-hidden">
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#1D7447] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-gray-900 mb-2.5 line-clamp-2 group-hover:text-[#1D7447] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm mb-4 line-clamp-2 font-light leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100 mt-2">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#1D7447]" />
                        <span>{post.readTime} min</span>
                      </div>
                      <span className="font-light">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
