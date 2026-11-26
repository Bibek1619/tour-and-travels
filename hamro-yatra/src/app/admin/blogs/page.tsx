import { connectDB } from "@/lib/db";
import { Blog, type IBlog } from "@/models/blog";
import AdminLayout from "@/components/admin/admin-layout";
import {
  BookOpen,
  Eye,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ExternalLink,
  Award,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  await connectDB();

  const blogsRaw = await Blog.find()
    .sort({ views: -1, createdAt: -1 })
    .lean();

  const blogs = JSON.parse(JSON.stringify(blogsRaw)) as Array<{
    _id: string;
    title: string;
    slug: string;
    excerpt: string;
    featuredImage?: string;
    category: string;
    tags: string[];
    author?: { name: string };
    status: string;
    featured?: boolean;
    readTime: number;
    views: number;
    createdAt: string;
    updatedAt: string;
  }>;

  const totalBlogs = blogs.length;
  const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);
  const avgViews = totalBlogs > 0 ? Math.round(totalViews / totalBlogs) : 0;
  const topBlog = blogs[0];

  const maxViews = Math.max(...blogs.map((b) => b.views || 0), 1);

  const statCards = [
    {
      title: "Total Blog Clicks & Views",
      value: totalViews,
      change: "All Articles",
      icon: Eye,
      iconBg: "bg-blue-600",
      description: "Total reader impressions",
    },
    {
      title: "Published Articles",
      value: totalBlogs,
      change: "Guides & Stories",
      icon: BookOpen,
      iconBg: "bg-emerald-600",
      description: "Active published travel blogs",
    },
    {
      title: "Top Read Post Clicks",
      value: topBlog ? topBlog.views : 0,
      change: "Most Popular",
      icon: Award,
      iconBg: "bg-amber-500",
      description: topBlog ? topBlog.title.slice(0, 32) + "..." : "No blogs yet",
    },
    {
      title: "Average Views / Clicks",
      value: avgViews,
      change: "Per Post",
      icon: TrendingUp,
      iconBg: "bg-violet-600",
      description: "Average engagement rate",
    },
  ];

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
              <BookOpen className="w-3 h-3 text-blue-600" />
              Content Performance
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Blog Posts & Click Counts
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Monitor real-time visitor clicks and readership numbers for every published travel article.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white font-medium text-sm shadow-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Blog</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.iconBg} p-3 rounded-xl text-white shadow-sm`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="inline-flex items-center gap-1 text-blue-800 bg-blue-50 border border-blue-200 rounded-full px-2.5 py-1 text-xs font-semibold">
                <ArrowUpRight className="h-3 w-3" />
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                {stat.title}
              </p>
              <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {stat.value.toLocaleString()}
              </h3>
              <p className="text-xs text-gray-500 mt-1 truncate">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Top 3 Performing Posts Leaderboard */}
      {blogs.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Top Performing Articles by Clicks</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {blogs.slice(0, 3).map((post, idx) => {
              const medals = ["🥇 #1 Most Clicked", "🥈 #2 Top Read", "🥉 #3 Popular"];
              const borderColors = [
                "border-amber-200 bg-gradient-to-br from-amber-50/50 to-white",
                "border-slate-200 bg-gradient-to-br from-slate-50/50 to-white",
                "border-orange-200 bg-gradient-to-br from-orange-50/50 to-white",
              ];

              return (
                <div
                  key={post._id}
                  className={`rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow ${borderColors[idx]}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-700 bg-white/90 px-2.5 py-1 rounded-full border border-gray-200 shadow-2xs">
                      {medals[idx]}
                    </span>
                    <div className="flex items-center gap-1 text-emerald-700 font-extrabold text-sm">
                      <Eye className="w-4 h-4" />
                      <span>{post.views} clicks</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
                    <span className="text-gray-400 font-medium">{post.category}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center gap-1"
                    >
                      <span>Read Guide</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Blogs Full Table with Click Counts */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>All Articles & Reader Click Counts</span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Ranked by total click / view count in descending order
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 rounded-lg text-gray-600">
            {blogs.length} articles
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3 px-6">Article</th>
                <th className="py-3 px-6">Category</th>
                <th className="py-3 px-6 text-center">Total Clicks / Views</th>
                <th className="py-3 px-6">Published</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
              {blogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400">
                    <BookOpen className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    No blog posts published yet.
                  </td>
                </tr>
              ) : (
                blogs.map((post) => {
                  const clickPercentage = Math.round((post.views / maxViews) * 100);
                  const postDate = new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });

                  return (
                    <tr key={post._id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-4 px-6 max-w-sm">
                        <div className="flex items-center gap-3">
                          {post.featuredImage ? (
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0 relative border border-gray-100">
                              <img
                                src={post.featuredImage}
                                alt={post.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                              <BookOpen className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900 line-clamp-1 text-xs sm:text-sm">
                              {post.title}
                            </p>
                            <p className="text-[11px] text-gray-400 font-mono truncate mt-0.5">
                              /blog/{post.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-800">
                          {post.category || "General"}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="max-w-[160px] mx-auto text-center space-y-1">
                          <div className="flex items-center justify-center gap-1.5 font-extrabold text-sm text-gray-900">
                            <Eye className="w-4 h-4 text-emerald-600" />
                            <span>{post.views.toLocaleString()}</span>
                            <span className="text-[10px] font-normal text-gray-400">clicks</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full transition-all"
                              style={{ width: `${Math.max(clickPercentage, 4)}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6 whitespace-nowrap text-gray-500">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          <span>{postDate}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-0.5">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime || 5} min read</span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold text-xs transition-colors"
                        >
                          <span>View Live</span>
                          <ExternalLink className="w-3 h-3 text-gray-400" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
