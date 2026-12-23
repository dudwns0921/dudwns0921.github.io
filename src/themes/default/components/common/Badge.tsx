interface BadgeProps {
  text: string;
}

// 기술 스택 칩. 예전에는 글자마다 다른 파스텔 색이었는데, 색이 많아 촌스러워 보여 무채색 테두리 칩 하나로 통일했다 (본인 요청, 2026-12-23).
// 반투명 흰 면이라 글라스 카드 위에서도 어울린다. 굵기는 가진 폰트(400 · 600 · 700) 가운데 600을 쓴다.
export const BADGE_VARIANTS = {
  outline: 'rounded-md border border-slate-200 bg-white/60 px-2 py-0.5 text-xs font-semibold text-slate-600',
  soft: 'rounded-md bg-slate-100/80 px-2 py-0.5 text-xs font-semibold text-slate-700',
};

const Badge = ({ text }: BadgeProps) => <span className={BADGE_VARIANTS.outline}>{text}</span>;

export default Badge;
