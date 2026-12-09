import LinkCard from "@/components/LinkCard";
import ProfileSection from "@/components/ProfileSection";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4 md:p-8">
      {/* 모바일: 세로로 쌓기 / md 이상: 좌(프로필) · 우(링크) 배치 */}
      <div className="flex w-full max-w-3xl flex-col gap-10 rounded-3xl border border-neutral-300 p-8 md:flex-row md:items-center md:gap-16 md:p-12 dark:border-neutral-700">
        <div className="md:w-2/5 md:pl-6">
          <ProfileSection profile={profile} />
        </div>
        <ul className="flex flex-col gap-4 md:w-3/5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
