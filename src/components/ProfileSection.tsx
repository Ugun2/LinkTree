import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = {
  profile: Profile;
};

export default function ProfileSection({ profile }: Props) {
  return (
    <section className="flex flex-col items-center text-center md:items-start md:text-left">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        unoptimized
        className="h-28 w-28 rounded-full border-2 border-neutral-300 object-cover md:h-32 md:w-32 dark:border-neutral-600"
      />
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <div className="mt-3 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
        {profile.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
