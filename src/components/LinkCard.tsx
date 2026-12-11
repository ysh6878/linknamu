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
      className={[
        "block w-full rounded-[1.25rem] px-6 py-[1.125rem] text-center text-[15px] font-semibold text-stone-800",
        // 글래스모피즘: 반투명 흰 면 + 배경 흐림 + 밝은 테두리와 위쪽 하이라이트
        "border border-white/70 bg-white/40 backdrop-blur-xl backdrop-saturate-150",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.85),0_8px_24px_-14px_rgb(150_90_50/0.3)]",
        // 절제된 호버: 움직임 없이 면이 조금 밝아지는 정도
        "transition-colors duration-300 hover:border-white/90 hover:bg-white/60",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300",
      ].join(" ")}
    >
      {title}
    </a>
  );
}
