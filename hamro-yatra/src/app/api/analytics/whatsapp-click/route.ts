import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { WhatsappClick } from "@/models/whatsappClick";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json().catch(() => ({}));

    const page = String(body.page || "/").slice(0, 500);
    const label = String(body.label || "WhatsApp Link").slice(0, 200);
    const href = String(body.href || "https://wa.me/9779856006671").slice(0, 1000);
    const phoneNumber = String(body.phoneNumber || "9856006671").slice(0, 50);
    const userAgent = String(req.headers.get("user-agent") || "").slice(0, 500);
    const referrer = String(req.headers.get("referer") || "").slice(0, 500);

    const click = await WhatsappClick.create({
      page,
      label,
      href,
      phoneNumber,
      userAgent,
      referrer,
    });

    const totalCount = await WhatsappClick.countDocuments();

    return NextResponse.json({
      success: true,
      id: click._id,
      totalCount,
    });
  } catch (error) {
    console.error("Error logging WhatsApp click:", error);
    return NextResponse.json(
      { success: false, error: "Failed to record click" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [totalClicks, todayClicks, thisWeekClicks, thisMonthClicks, byPage, byLabel, recentClicks] =
      await Promise.all([
        WhatsappClick.countDocuments(),
        WhatsappClick.countDocuments({ createdAt: { $gte: startOfToday } }),
        WhatsappClick.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
        WhatsappClick.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
        WhatsappClick.aggregate([
          { $group: { _id: "$page", count: { $sum: 1 }, lastClick: { $max: "$createdAt" } } },
          { $sort: { count: -1 } },
          { $limit: 15 },
        ]),
        WhatsappClick.aggregate([
          { $group: { _id: "$label", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 15 },
        ]),
        WhatsappClick.find()
          .sort({ createdAt: -1 })
          .limit(50)
          .lean(),
      ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalClicks,
        todayClicks,
        thisWeekClicks,
        thisMonthClicks,
        byPage,
        byLabel,
        recentClicks,
      },
    });
  } catch (error) {
    console.error("Error fetching WhatsApp click stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
