import { connectDB } from "@/lib/db";
import { WhatsappClick } from "@/models/whatsappClick";
import AdminLayout from "@/components/admin/admin-layout";
import {
  MessageCircle,
  ExternalLink,
  Smartphone,
  Globe,
  Clock,
  Calendar,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  MousePointerClick,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminWhatsappPage() {
  await connectDB();

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [totalClicks, todayClicks, thisWeekClicks, thisMonthClicks, byPage, byLabel, recentClicksRaw] =
    await Promise.all([
      WhatsappClick.countDocuments(),
      WhatsappClick.countDocuments({ createdAt: { $gte: startOfToday } }),
      WhatsappClick.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
      WhatsappClick.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      WhatsappClick.aggregate([
        { $group: { _id: "$page", count: { $sum: 1 }, lastClick: { $max: "$createdAt" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      WhatsappClick.aggregate([
        { $group: { _id: "$label", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      WhatsappClick.find()
        .sort({ createdAt: -1 })
        .limit(50)
        .lean(),
    ]);

  const recentClicks = JSON.parse(JSON.stringify(recentClicksRaw));

  const statCards = [
    {
      title: "Total WhatsApp Clicks",
      value: totalClicks,
      change: "All Time",
      icon: MessageCircle,
      iconBg: "bg-emerald-500",
      description: "Direct conversations initiated",
    },
    {
      title: "Today's Inquiries",
      value: todayClicks,
      change: "Today",
      icon: Activity,
      iconBg: "bg-green-500",
      description: "Clicks since midnight",
    },
    {
      title: "Last 7 Days",
      value: thisWeekClicks,
      change: "7-Day Active",
      icon: TrendingUp,
      iconBg: "bg-teal-500",
      description: "Weekly message conversion",
    },
    {
      title: "Last 30 Days",
      value: thisMonthClicks,
      change: "Monthly",
      icon: Calendar,
      iconBg: "bg-blue-500",
      description: "Total month engagements",
    },
  ];

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Link Tracker
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            WhatsApp Click Analytics
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Tracking customer inquiries directed to{" "}
            <span className="font-semibold text-emerald-700">+977 9856006671</span> across all website pages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/9779856006671?text=Admin%20Test%20Click"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Test WhatsApp Link</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>
      </div>

      {/* Target Number Information Banner */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50/50 border border-emerald-200/80 rounded-2xl p-5 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-900 text-base">
                  Active WhatsApp: +977 9856006671
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> Verified
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-0.5">
                Every click on floating buttons, best trip CTAs, vehicle hires, and tour booking links is logged in real-time.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-gray-600 pl-2">
            <div>
              <span className="block text-gray-400 uppercase tracking-wider text-[10px]">Today</span>
              <span className="text-sm font-bold text-emerald-700">{todayClicks} clicks</span>
            </div>
            <div className="w-px h-8 bg-emerald-200" />
            <div>
              <span className="block text-gray-400 uppercase tracking-wider text-[10px]">Total Recorded</span>
              <span className="text-sm font-bold text-emerald-900">{totalClicks} clicks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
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
              <span className="inline-flex items-center gap-1 text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1 text-xs font-semibold">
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
              <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Section: Top Pages & Top Buttons */}
      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        {/* Clicks by Page */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span>Clicks by Page / Route</span>
            </h2>
            <span className="text-xs text-gray-400">Top routes</span>
          </div>

          <div className="p-6 space-y-4">
            {byPage.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No page click data recorded yet.</p>
            ) : (
              byPage.map((item: { _id: string; count: number; lastClick: string }, idx: number) => {
                const percentage = totalClicks > 0 ? Math.round((item.count / totalClicks) * 100) : 0;
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-gray-800 truncate max-w-[260px]">
                        {item._id || "/"}
                      </span>
                      <span className="font-bold text-emerald-700">
                        {item.count} clicks ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(percentage, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Clicks by Button / Label */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 text-emerald-600" />
              <span>Clicks by Button / CTA</span>
            </h2>
            <span className="text-xs text-gray-400">Conversion sources</span>
          </div>

          <div className="p-6 space-y-4">
            {byLabel.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No button click data recorded yet.</p>
            ) : (
              byLabel.map((item: { _id: string; count: number }, idx: number) => {
                const percentage = totalClicks > 0 ? Math.round((item.count / totalClicks) * 100) : 0;
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-gray-800 truncate max-w-[260px]">
                        {item._id || "Direct WhatsApp Link"}
                      </span>
                      <span className="font-bold text-teal-700">
                        {item.count} clicks ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(percentage, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Recent Clicks Activity Log Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span>Recent WhatsApp Click Log</span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing the latest visitor interactions in chronological order
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 rounded-lg text-gray-600">
            {recentClicks.length} entries
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3 px-6">Time</th>
                <th className="py-3 px-6">Page Source</th>
                <th className="py-3 px-6">Button / Action</th>
                <th className="py-3 px-6">Target Number</th>
                <th className="py-3 px-6">Device / Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
              {recentClicks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400">
                    <MessageCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    No WhatsApp clicks recorded yet. Clicks will automatically appear here as visitors tap your WhatsApp links.
                  </td>
                </tr>
              ) : (
                recentClicks.map(
                  (
                    click: {
                      _id: string;
                      page: string;
                      label: string;
                      phoneNumber: string;
                      createdAt: string;
                      userAgent?: string;
                    },
                    idx: number
                  ) => {
                    const clickDate = new Date(click.createdAt);
                    const formattedDate = clickDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                    const formattedTime = clickDate.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    const isMobile =
                      click.userAgent &&
                      /iPhone|iPad|iPod|Android|Mobile/i.test(click.userAgent);

                    return (
                      <tr key={click._id || idx} className="hover:bg-gray-50/60 transition-colors">
                        <td className="py-3.5 px-6 whitespace-nowrap">
                          <span className="font-semibold text-gray-800">{formattedDate}</span>
                          <span className="text-gray-400 ml-1.5">{formattedTime}</span>
                        </td>
                        <td className="py-3.5 px-6">
                          <Link
                            href={click.page}
                            target="_blank"
                            className="font-medium text-blue-600 hover:underline flex items-center gap-1 max-w-[200px] truncate"
                          >
                            <span>{click.page}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </Link>
                        </td>
                        <td className="py-3.5 px-6">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-semibold text-[11px] border border-emerald-100">
                            <MessageCircle className="w-3 h-3 text-emerald-600" />
                            {click.label || "WhatsApp Link"}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 font-mono text-gray-600 text-[11px]">
                          +{click.phoneNumber || "9779856006671"}
                        </td>
                        <td className="py-3.5 px-6">
                          <span className="inline-flex items-center gap-1 text-gray-500 text-[11px]">
                            {isMobile ? (
                              <>
                                <Smartphone className="w-3.5 h-3.5 text-gray-400" />
                                <span>Mobile</span>
                              </>
                            ) : (
                              <>
                                <Globe className="w-3.5 h-3.5 text-gray-400" />
                                <span>Desktop</span>
                              </>
                            )}
                          </span>
                        </td>
                      </tr>
                    );
                  }
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
