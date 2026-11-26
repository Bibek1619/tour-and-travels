import { connectDB } from "@/lib/db";
import { Blog } from "@/models/blog";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { buildMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import BlogViewTracker from "@/components/analytics/blog-view-tracker";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  await connectDB();
  const blogs = await Blog.find({ status: "published" }).select("slug").lean();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const blog = await Blog.findOne({ slug, status: "published" }).lean();

  if (!blog) return {};

  // Enhanced SEO description with keywords
  const seoDescription =
    blog.excerpt.length > 155
      ? blog.excerpt.substring(0, 155) + "..."
      : blog.excerpt;

  const defaultKeywords = [
    "Nepal travel blog",
    "Nepal travel guide 2026",
    "Himalayan trekking tips",
    "Hamro Yatra Adventure",
    "Nepal tour guide",
  ];
  const postKeywords = Array.from(
    new Set([
      ...(blog.tags || []),
      ...(blog.slug.includes("manang") || (blog.tags || []).some((t: string) => t.toLowerCase().includes("manang"))
        ? ["winter tour in Manang", "winter tour in manage", "Manang winter tour", "Scorpio hire Pokhara to Manang"]
        : []),
      ...defaultKeywords,
    ])
  );

  return buildMetadata({
    title: `${blog.title} | Hamro Yatra Travel Blog`,
    description: seoDescription,
    path: `/blog/${slug}`,
    keywords: postKeywords,
    images: blog.featuredImage ? [blog.featuredImage] : undefined,
    category: blog.category,
    article: {
      publishedTime: new Date(blog.createdAt).toISOString(),
      modifiedTime: new Date(blog.updatedAt).toISOString(),
      authors: [blog.author.name],
      tags: blog.tags,
    },
  });
}

async function getBlog(slug: string) {
  await connectDB();
  const blog = await Blog.findOne({ slug, status: "published" }).lean();
  if (!blog) return null;

  // Increment views
  await Blog.updateOne({ slug }, { $inc: { views: 1 } });

  return JSON.parse(JSON.stringify(blog));
}

async function getRelatedBlogs(category: string, currentSlug: string, limit = 3) {
  await connectDB();
  const blogs = await Blog.find({
    status: "published",
    category,
    slug: { $ne: currentSlug },
  })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return JSON.parse(JSON.stringify(blogs));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = await getRelatedBlogs(blog.category, blog.slug);

  // Article JSON-LD
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.featuredImage,
    datePublished: blog.createdAt,
    dateModified: blog.updatedAt,
    author: {
      "@type": "Person",
      name: blog.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Hamro Yatra Adventure",
      logo: {
        "@type": "ImageObject",
        url: "https://hamroyatraadventure.com/hamro%20yatra.jpeg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://hamroyatraadventure.com/blog/${slug}`,
    },
    articleBody: blog.content,
    wordCount: blog.content.split(/\s+/).length,
    keywords: blog.tags.join(", "),
    articleSection: blog.category,
    timeRequired: `PT${blog.readTime}M`,
    inLanguage: "en-US",
  };

  // Breadcrumb JSON-LD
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
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: `https://hamroyatraadventure.com/blog/${slug}`,
      },
    ],
  };

  // Organization JSON-LD
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Hamro Yatra Adventure",
    url: "https://hamroyatraadventure.com",
    logo: "https://hamroyatraadventure.com/hamro%20yatra.jpeg",
    description: "26+ years Nepal tour operator - trekking, tours, vehicle rental",
    sameAs: [
      "https://www.facebook.com/hamroyatraadventure",
      "https://www.instagram.com/hamroyatraadventure",
    ],
  };

  return (
    <div>
      <BlogViewTracker slug={slug} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={organizationJsonLd} />
      <Navbar />
      <main className="min-h-screen bg-[#F2F4F3]">
        {/* Article Content */}
        <article className="pt-6 pb-16" itemScope itemType="https://schema.org/BlogPosting">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#1D7447] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-[#1D7447] transition-colors">
                Blog
              </Link>
              <span>/</span>
              <span className="text-gray-800 font-medium">{blog.category}</span>
            </nav>

            <div className="bg-[#FDFDFD] border border-gray-200/80 rounded-3xl p-6 sm:p-10 md:p-12 shadow-sm">
              {/* Hero Image */}
              <div className="relative h-[280px] sm:h-[400px] md:h-[450px] rounded-2xl overflow-hidden mb-8 shadow-sm">
                <Image
                  src={blog.featuredImage}
                  alt={blog.title}
                  fill
                  priority
                  className="object-cover"
                  quality={90}
                  itemProp="image"
                />
              </div>

              {/* Category & Meta */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
                <span className="bg-emerald-50 border border-emerald-100 text-[#1D7447] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full" itemProp="articleSection">
                  {blog.category}
                </span>
                <time className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 font-light" dateTime={blog.createdAt} itemProp="datePublished">
                  <Calendar className="w-3.5 h-3.5 text-[#1D7447]" />
                  {new Date(blog.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 font-light">
                  <Clock className="w-3.5 h-3.5 text-[#1D7447]" />
                  <span itemProp="timeRequired" content={`PT${blog.readTime}M`}>{blog.readTime} min read</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4 leading-tight tracking-tight" itemProp="headline">
                {blog.title}
              </h1>

              {/* Author */}
              <p className="text-xs sm:text-sm text-gray-500 mb-8 font-light" itemProp="author" itemScope itemType="https://schema.org/Person">
                By <span itemProp="name" className="font-semibold text-gray-800">{blog.author.name}</span>
              </p>

              {/* Excerpt */}
              {blog.excerpt && (
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 pb-8 border-b border-gray-150 font-light italic" itemProp="description">
                  &ldquo;{blog.excerpt}&rdquo;
                </p>
              )}

              {/* Content */}
            <div className="prose-custom space-y-6 text-gray-700 leading-relaxed" itemProp="articleBody">
              {blog.content.split("\n").map((paragraph: string, idx: number) => {
                // H1
                if (paragraph.startsWith("# ")) {
                  return (
                    <h2 key={idx} className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
                      {paragraph.replace("# ", "")}
                    </h2>
                  );
                }
                // H2
                if (paragraph.startsWith("## ")) {
                  return (
                    <h3 key={idx} className="text-xl md:text-2xl font-bold text-gray-900 mt-10 mb-4">
                      {paragraph.replace("## ", "")}
                    </h3>
                  );
                }
                // H3
                if (paragraph.startsWith("### ")) {
                  return (
                    <h4 key={idx} className="text-lg md:text-xl font-bold text-gray-900 mt-8 mb-3">
                      {paragraph.replace("### ", "")}
                    </h4>
                  );
                }
                // H4
                if (paragraph.startsWith("#### ")) {
                  return (
                    <h5 key={idx} className="text-base md:text-lg font-semibold text-gray-900 mt-6 mb-2">
                      {paragraph.replace("#### ", "")}
                    </h5>
                  );
                }
                // Bold paragraph
                if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                  return (
                    <p key={idx} className="font-semibold text-gray-900 mt-4">
                      {paragraph.replace(/\*\*/g, "")}
                    </p>
                  );
                }
                // List item
                if (paragraph.startsWith("- ") || paragraph.startsWith("* ")) {
                  const text = paragraph.replace(/^[*-] /, "");
                  // Check for bold text and links in list items
                  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
                  return (
                    <li key={idx} className="ml-5 mb-2" style={{ listStyleType: 'disc' }}>
                      {parts.map((part, i) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return <strong key={i} className="font-semibold text-gray-900">{part.replace(/\*\*/g, "")}</strong>;
                        }
                        const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
                        if (linkMatch) {
                          return (
                            <Link key={i} href={linkMatch[2]} className="text-orange-600 hover:text-orange-700 underline font-medium">
                              {linkMatch[1]}
                            </Link>
                          );
                        }
                        return <span key={i}>{part}</span>;
                      })}
                    </li>
                  );
                }
                // Checkmark list (✅)
                if (paragraph.startsWith("✅")) {
                  const text = paragraph.replace("✅ ", "");
                  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
                  return (
                    <div key={idx} className="flex gap-2 mb-2">
                      <span className="text-green-600">✅</span>
                      <span>
                        {parts.map((part, i) => {
                          if (part.startsWith("**") && part.endsWith("**")) {
                            return <strong key={i} className="font-semibold text-gray-900">{part.replace(/\*\*/g, "")}</strong>;
                          }
                          const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
                          if (linkMatch) {
                            return (
                              <Link key={i} href={linkMatch[2]} className="text-orange-600 hover:text-orange-700 underline font-medium">
                                {linkMatch[1]}
                              </Link>
                            );
                          }
                          return <span key={i}>{part}</span>;
                        })}
                      </span>
                    </div>
                  );
                }
                // X mark list (❌)
                if (paragraph.startsWith("❌") || paragraph.startsWith("⛔")) {
                  const icon = paragraph.startsWith("❌") ? "❌" : "⛔";
                  const text = paragraph.replace(/^[❌⛔] /, "");
                  return (
                    <div key={idx} className="flex gap-2 mb-2">
                      <span>{icon}</span>
                      <span>{text}</span>
                    </div>
                  );
                }
                // Horizontal rule
                if (paragraph.trim() === "---") {
                  return <hr key={idx} className="my-8 border-gray-200" />;
                }
                // Empty line
                if (paragraph.trim() === "") {
                  return null;
                }
                // Regular paragraph - handle inline bold and links
                const parts = paragraph.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
                return (
                  <p key={idx} className="mb-4 leading-relaxed">
                    {parts.map((part, i) => {
                      // Bold text
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return <strong key={i} className="font-semibold text-gray-900">{part.replace(/\*\*/g, "")}</strong>;
                      }
                      // Markdown link [text](url)
                      const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
                      if (linkMatch) {
                        return (
                          <Link key={i} href={linkMatch[2]} className="text-orange-600 hover:text-orange-700 underline font-medium">
                            {linkMatch[1]}
                          </Link>
                        );
                      }
                      return <span key={i}>{part}</span>;
                    })}
                  </p>
                );
              })}
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-3 flex-wrap">
                  <Tag className="w-5 h-5 text-gray-500" />
                  {blog.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 text-sm px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors"
                      itemProp="keywords"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Author Bio */}
            <div className="mt-12 pt-8 border-t" itemProp="author" itemScope itemType="https://schema.org/Person">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-xl flex-shrink-0">
                  {blog.author.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1" itemProp="name">{blog.author.name}</h3>
                  <p className="text-gray-600 text-sm" itemProp="description">
                    Experienced Nepal travel guide at Hamro Yatra Adventure with 26+ years expertise in trekking, tours, and adventure travel.
                  </p>
                </div>
              </div>
            </div>

            {/* Back to Blog Button */}
            <div className="mt-12">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[#1D7447] hover:underline font-semibold text-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All Articles
              </Link>
            </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedBlogs.length > 0 && (
          <section className="py-12 md:py-16 bg-[#FDFDFD] border-t border-gray-200/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <span className="text-[#1D7447] font-bold tracking-[0.3em] uppercase text-[10px] mb-2 block">
                More Stories
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-8">
                Related Articles
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedBlogs.map((post: typeof blog) => (
                  <Link
                    key={post._id}
                    href={`/blog/${post.slug}`}
                    className="block group bg-[#F2F4F3]/60 rounded-2xl md:rounded-3xl overflow-hidden border border-gray-200/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <span className="text-xs text-[#1D7447] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                        <h3 className="text-lg font-serif font-bold text-gray-800 mt-2 mb-2 line-clamp-2 group-hover:text-[#1D7447] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 mb-3 font-light leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 pt-3 border-t border-gray-200/60 mt-2 font-light">
                        <Clock className="w-3.5 h-3.5 text-[#1D7447]" />
                        <span>{post.readTime} min read</span>
                        <span>·</span>
                        <span>
                          {new Date(post.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
