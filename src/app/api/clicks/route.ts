import { connection } from "next/server";
import { linkIds } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

// 모든 링크의 클릭 수를 한 번에 조회: { counts: { github: 42, ... } }
export async function GET() {
  // 빌드 시 미리 렌더링하지 않고, 매 요청마다 DB에서 최신 값을 읽는다
  await connection();

  try {
    const ids = [...linkIds];
    const db = await getDb();
    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: ids } }, { projection: { count: 1 } })
      .toArray();

    // 아직 한 번도 클릭되지 않은 링크는 0으로 채운다
    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 조회하지 못했습니다." }, { status: 500 });
  }
}
