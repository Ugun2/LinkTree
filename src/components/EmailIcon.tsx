// 크라프트지 봉투 가운데에 빨간 밀랍 봉인이 찍힌 아이콘.
export default function EmailIcon() {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className="h-[1em] w-[1.4em]"
    >
      {/* 봉투 몸통 */}
      <rect
        x="0.75"
        y="0.75"
        width="26.5"
        height="18.5"
        rx="2"
        fill="#E8D8B4"
        stroke="#B8A27A"
        strokeWidth="1"
      />
      {/* 위 덮개와 아래 접힌 선 */}
      <path
        d="M1 1.5 14 11.5 27 1.5"
        fill="none"
        stroke="#B8A27A"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M1.5 18.5 11 11M26.5 18.5 17 11"
        fill="none"
        stroke="#CDB98F"
        strokeWidth="0.8"
      />
      {/* 밀랍 봉인: 울퉁불퉁한 가장자리 + 안쪽 도장 테두리 */}
      <g fill="#9B2C2C">
        <circle cx="14" cy="8.6" r="2" />
        <circle cx="14" cy="14.4" r="2" />
        <circle cx="11.1" cy="11.5" r="2" />
        <circle cx="16.9" cy="11.5" r="2" />
        <circle cx="14" cy="11.5" r="3.2" />
      </g>
      <circle
        cx="14"
        cy="11.5"
        r="2"
        fill="none"
        stroke="#6E1C1C"
        strokeWidth="0.7"
      />
    </svg>
  );
}
