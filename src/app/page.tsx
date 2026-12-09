import LinkList from "@/components/LinkList";
import ProfileSection from "@/components/ProfileSection";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 md:px-16">
      {/* 모바일: 세로로 쌓기 / md 이상: 좌(프로필) · 우(링크) 배치 */}
      <div className="flex w-full max-w-md flex-col gap-12 rounded-[2rem] border border-white/10 bg-white/[0.02] px-6 py-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:px-10 md:max-w-4xl md:flex-row md:items-center md:gap-16 md:p-14">
        <div className="md:w-2/5">
          <ProfileSection profile={profile} />
        </div>
        <LinkList links={links} />
      </div>
    </main>
  );
}
