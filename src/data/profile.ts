// 보여주기용 더미 데이터입니다. 실제 내용은 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string[];
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
};

export const profile: Profile = {
  name: "주유건",
  bio: ["그는 전설이다.", "그는 신이다."],
  imageUrl: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "github.com/username",
    url: "https://github.com",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "linkedin.com/in/username",
    url: "https://www.linkedin.com",
  },
  {
    id: "blog",
    title: "Blog",
    description: "blog.example.com",
    url: "https://example.com",
  },
];
