"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { Link } from "@/data/profile";

type Props = { links: Link[] };

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전에는 모든 링크를 0회로 보여준다
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 받아 온다
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { counts: Record<string, number> }) => {
        setCounts((prev) => ({ ...prev, ...data.counts }));
      })
      .catch((error) => {
        // 조회에 실패해도 링크는 그대로 쓸 수 있으므로 0회 표시를 유지한다
        if (!controller.signal.aborted) console.error("클릭 수를 불러오지 못했습니다:", error);
      });
    return () => controller.abort();
  }, []);

  // 누른 즉시 화면의 숫자를 1 올린다 (서버 기록은 LinkCard가 보낸다)
  const handleClick = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} count={counts[link.id] ?? 0} onClick={handleClick} />
        </li>
      ))}
    </ul>
  );
}
