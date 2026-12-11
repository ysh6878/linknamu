"use client";

import type { Link } from "@/data/profile";

type Props = Link & {
  count: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ id, title, url, count, onClick }: Props) {
  const recordClick = () => {
    onClick(id);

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
        // 3칸 그리드: 제목은 가운데, 클릭 수는 오른쪽 끝
        "grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[1.25rem] px-6 py-[1.125rem] text-[15px] font-semibold text-stone-800",
        // 글래스모피즘: 반투명 흰 면 + 배경 흐림 + 밝은 테두리와 위쪽 하이라이트
        "border border-white/70 bg-white/40 backdrop-blur-xl backdrop-saturate-150",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.85),0_8px_24px_-14px_rgb(150_90_50/0.3)]",
        // 절제된 호버: 움직임 없이 면이 조금 밝아지는 정도
        "transition-colors duration-300 hover:border-white/90 hover:bg-white/60",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300",
      ].join(" ")}
    >
      <span aria-hidden="true" />
      <span className="text-center">{title}</span>
      <span className="justify-self-end text-xs font-medium text-stone-400 tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
