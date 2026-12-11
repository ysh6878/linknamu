"use client";

import type { Link } from "@/data/profile";

export default function LinkCard({ id, title, url }: Link) {
  const recordClick = () => {
    // 페이지를 떠나도 요청이 전송되도록 sendBeacon 사용
    const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="block w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md active:translate-y-0"
    >
      {title}
    </a>
  );
}
