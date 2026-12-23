import InfoItem from '../common/InfoItem';
import StrongComponent from '../common/StrongComponent';
import Badge from '../common/Badge';
import { withBasePath } from '@/utils';
import type { Project } from '@/content/types';
import { renderInline } from '../common/Inline';

// 운영 PDF 환경에는 이모지 폰트가 없으므로 링크 label에 이모지를 쓰지 않는다.
// href가 '/'로 시작하면 이 사이트 안의 주소다. webOnly 링크는 PDF에 넣지 않는다.

interface ProjectInfoProps {
  project: Project;
  titleSize?: string;
}

// featured가 있는 프로젝트는 그리드 한 줄 전체를 차지하는 유리(글라스모피즘) 카드로 그린다.
// 유리가 유리처럼 보이려면 뒤에 비칠 색이 있어야 한다: 카드 뒤(조금 바깥까지)에 색 빛을 깔고,
// 색 빛은 연하게 둔다 (진하고 또렷한 원은 본인이 뺐다, 2026-12-23). 그 위에 반투명 흰 판 + backdrop blur(24px) · saturate(180%) (흐림이 빼앗는 채도를 되살림) + 흰 1px 테두리 · 윗면 하이라이트를 얹고,
// 왼쪽 위에서 비스듬히 비치는 반사광 한 겹을 더한다. 참고: Setproduct 'Glassmorphism UI design' (2026).
// PDF(인쇄)에서는 글라스 효과를 모두 빼고 보통 카드처럼 그린다 (본인 결정, 2026-12-23): 효과 층은 no-pdf, 카드 여백은 print:p-0.
const FEATURED_CARD = ' md:col-span-2 isolate rounded-2xl p-6 print:p-0';
const GLASS_PANE =
  'no-pdf pointer-events-none absolute inset-0 -z-10 rounded-2xl border border-white/80 bg-white/20 backdrop-blur-[22px] backdrop-saturate-[190%] shadow-[0_12px_40px_rgba(31,38,135,0.16),inset_0_1px_0_rgba(255,255,255,1),inset_1px_0_0_rgba(255,255,255,0.6),inset_0_-1px_0_rgba(255,255,255,0.3),inset_0_0_24px_rgba(255,255,255,0.35)]';
const GLASS_SHEEN =
  'no-pdf pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-[linear-gradient(125deg,rgba(255,255,255,0.75)_0%,rgba(255,255,255,0.2)_22%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.25)_100%)]';
const FEATURED_TAG =
  "mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/60 px-2.5 py-0.5 text-xs font-semibold text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur print:border-slate-300 print:shadow-none before:block before:h-1.5 before:w-1.5 before:rounded-full before:bg-blue-500 before:content-['']";

const ProjectInfo = ({ project, titleSize }: ProjectInfoProps) => (
  <div className={`relative flex flex-col gap-4${project.featured ? FEATURED_CARD : ''}`}>
    {project.featured && (
      <>
        <div aria-hidden="true" className="no-pdf pointer-events-none absolute -inset-3 -z-20">
          <div className="absolute left-0 top-0 h-44 w-44 rounded-full bg-sky-300/60 blur-2xl" />
          <div className="absolute bottom-0 right-6 h-52 w-52 rounded-full bg-violet-300/50 blur-2xl" />
          <div className="absolute right-1/3 top-6 h-32 w-32 rounded-full bg-pink-200/50 blur-2xl" />
          <div className="absolute bottom-4 left-1/4 h-28 w-28 rounded-full bg-amber-200/50 blur-2xl" />
        </div>
        <div aria-hidden="true" className={GLASS_PANE} />
        <div aria-hidden="true" className={GLASS_SHEEN} />
      </>
    )}
    <div>
      {project.featured && (
        <span className={FEATURED_TAG}>
          {project.featured}
        </span>
      )}
      <InfoItem
        title={project.title}
        subInfo={project.period}
        subInfo2={project.role}
        description={project.description}
        keepTogether={false}
        titleSize={titleSize}
      />
      {project.links && project.links.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-x-3 text-sm">
          {project.links.map((link) => {
            const internal = link.href.startsWith('/');
            return (
              <a
                key={link.href}
                href={internal ? withBasePath(link.href) : link.href}
                target={internal ? undefined : '_blank'}
                rel={internal ? undefined : 'noopener noreferrer'}
                className={`text-blue-600 underline underline-offset-2${link.webOnly ? ' no-pdf' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
    {project.techStack.length > 0 && (
      <div className="flex flex-wrap gap-2 break-inside-avoid">
        {project.techStack.map((tech, index) => (
          <Badge key={index} text={tech} />
        ))}
      </div>
    )}
    <ul className="list-disc pl-5 text-gray-700 space-y-1">
      {project.achievements.map((a, i) => (
        <li key={i}>
          {a.strong ? <StrongComponent>{a.description}</StrongComponent> : renderInline(a.description, StrongComponent)}
        </li>
      ))}
    </ul>
  </div>
);

export default ProjectInfo;
