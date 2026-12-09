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
};

export default function LinkCard({ link }: Props) {
  // mailto: 링크는 새 탭 대신 메일 앱을 바로 엽니다.
  const isExternal = !link.url.startsWith("mailto:");
  const CustomIcon = customIcons[link.id];

  return (
    <a
      href={link.url}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center justify-between rounded-xl border border-neutral-300 px-5 py-4 transition hover:-translate-y-0.5 hover:border-neutral-500 hover:shadow-md dark:border-neutral-700 dark:hover:border-neutral-400"
    >
      <p className="flex items-center gap-3 font-semibold">
        <span aria-hidden="true" className="flex items-center">
          {CustomIcon ? <CustomIcon /> : link.emoji}
        </span>
        {link.title}
      </p>
      <span
        aria-hidden="true"
        className="text-neutral-400 transition group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
