import LinkList from "@/components/LinkList";
import ProfileSection from "@/components/ProfileSection";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

// 방문할 때마다 최신 클릭 수로 페이지를 새로 만듭니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  // 서버에서 클릭 수를 미리 읽어 처음부터 실제 숫자가 담긴 화면을 보냅니다.
  // DB에 문제가 있어도 페이지는 0회로 정상 표시되게 합니다.
  const initialCounts = await getClickCounts().catch((error) => {
    console.error("클릭 수 조회 실패:", error);
    return {};
  });

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10 md:px-16">
      {/* 모바일: 세로로 쌓기 / md 이상: 좌(프로필) · 우(링크) 배치 */}
      <div className="flex w-full max-w-md flex-col gap-12 rounded-[2rem] border border-white/10 bg-white/[0.02] px-6 py-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:px-10 md:max-w-4xl md:flex-row md:items-center md:gap-16 md:p-14">
        <div className="md:w-2/5">
          <ProfileSection profile={profile} />
        </div>
        <LinkList links={links} initialCounts={initialCounts} />
      </div>
    </main>
  );
}
