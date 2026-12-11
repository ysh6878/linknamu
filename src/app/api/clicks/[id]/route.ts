import type { NextRequest } from "next/server";
import { linkIds } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

// 링크 클릭 1회 기록
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;
  if (!linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const db = await getDb();
    await db
      .collection<ClickDoc>("clicks")
      .updateOne({ _id: id }, { $inc: { count: 1 }, $set: { updatedAt: new Date() } }, { upsert: true });
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
    return Response.json({ error: "클릭 수를 기록하지 못했습니다." }, { status: 500 });
  }
}

// 링크별 클릭 수 조회
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;
  if (!linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const db = await getDb();
    const doc = await db.collection<ClickDoc>("clicks").findOne({ _id: id });
    return Response.json({ id, count: doc?.count ?? 0 });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 조회하지 못했습니다." }, { status: 500 });
  }
}
