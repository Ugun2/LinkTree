"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
  // 서버가 페이지를 만들 때 DB에서 미리 읽어 온 클릭 수
  initialCounts: Record<string, number>;
};

export default function LinkList({ links, initialCounts }: Props) {
  const [counts, setCounts] = useState(initialCounts);

  function handleClick(id: string) {
    // 화면 숫자는 바로 +1 하고, 서버에는 따로 기록 요청을 보냅니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    // keepalive: 링크로 이동하며 페이지를 떠나도 요청이 끝까지 전송되게 합니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch((error) => console.error("클릭 수 저장 실패:", error));
  }

  return (
    <ul className="flex flex-col gap-4 md:w-3/5 md:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
