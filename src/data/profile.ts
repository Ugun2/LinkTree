// 보여주기용 더미 데이터입니다. 실제 내용은 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string[];
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  emoji: string;
  url: string;
};

export const profile: Profile = {
  name: "주유건",
  bio: ["그는 전설이다.", "그는 신이다.", "지금은 성장중."],
  imageUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    emoji: "🐙",
    url: "https://github.com",
  },
  {
    id: "youtube",
    title: "YouTube",
    emoji: "▶️",
    url: "https://www.youtube.com/@Ugun2",
  },
  {
    id: "email",
    title: "Email",
    emoji: "💌",
    url: "mailto:wndbrjs33@gmail.com",
  },
];
