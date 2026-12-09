import type { LinkItem } from "@/data/profile";
import EmailIcon from "./EmailIcon";
import YouTubeIcon from "./YouTubeIcon";

// 이모지 대신 직접 그린 아이콘을 쓰는 링크
const customIcons: Record<string, () => JSX.Element> = {
  youtube: YouTubeIcon,
  email: EmailIcon,
};

type Props = {
  link: LinkItem;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // mailto: 링크는 새 탭 대신 메일 앱을 바로 엽니다.
  const isExternal = !link.url.startsWith("mailto:");
  const CustomIcon = customIcons[link.id];

  return (
    <a
      href={link.url}
      onClick={onClick}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.09] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_28px_-12px_rgba(0,0,0,0.75)]"
    >
      <p className="flex items-center gap-4 font-medium tracking-tight text-white/90">
        <span aria-hidden="true" className="flex items-center">
          {CustomIcon ? <CustomIcon /> : link.emoji}
        </span>
        {link.title}
      </p>
      <span className="flex items-center gap-3">
        <span className="text-xs tabular-nums text-white/40">
          {count.toLocaleString("ko-KR")}회
        </span>
        <span
          aria-hidden="true"
          className="text-white/30 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white/60"
        >
          →
        </span>
      </span>
    </a>
  );
}
