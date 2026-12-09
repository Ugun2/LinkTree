import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = {
  profile: Profile;
};

export default function ProfileSection({ profile }: Props) {
  return (
    <section className="flex flex-col items-center text-center md:items-start md:text-left">
      {/* 바깥 원: 입체감을 주는 그림자와 얇은 테두리 */}
      <div className="relative h-32 w-32 overflow-hidden rounded-full shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85),0_8px_16px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/15 md:h-36 md:w-36">
        {/* 얼굴 쪽으로 살짝 확대 (얼굴 위치 기준으로 원점을 잡음) */}
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          fill
          sizes="144px"
          priority
          unoptimized
          className="scale-125 object-cover"
          style={{ objectPosition: "50% 22%", transformOrigin: "55% 15%" }}
        />
      </div>
      <h1 className="mt-7 text-2xl font-semibold tracking-tight text-white">
        {profile.name}
      </h1>
      <div className="mt-3 space-y-1 text-sm leading-relaxed text-white/55">
        {profile.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
