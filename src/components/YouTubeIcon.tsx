// 차분한 빨간 배경에 흰 재생 버튼. 기본 이모지에는 빨간 유튜브 버튼이 없어서 직접 그립니다.
export default function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className="h-[1em] w-[1.4em]"
    >
      <rect width="28" height="20" rx="5" fill="#C4302B" />
      <path d="M11 5.5v9l8-4.5z" fill="#FFFFFF" />
    </svg>
  );
}
