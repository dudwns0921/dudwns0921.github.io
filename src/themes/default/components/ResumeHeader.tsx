import type { Profile } from '@/content/types';
import DotComponent from './common/DotComponent';
import StrongComponent from './common/StrongComponent';
import { renderInline } from './common/Inline';

// 소개글. 문장은 content/resume/profile.yaml에 있다.
// 작은 글씨 한 줄(eyebrow) → 큰 제목(headline) → 소개 문단.
// printName: 머리(로고)는 PDF에서 숨겨지므로, PDF에서만 이름을 맨 위에 보여 준다.
const ResumeHeader = ({ profile, printName }: { profile: Profile; printName?: string }) => {
  return (
    <section>
      {printName && <p className="hidden print:block text-xl font-bold mb-4">{printName}</p>}
      {profile.eyebrow && <p className="text-sm font-semibold tracking-wide text-gray-500 mb-3">{profile.eyebrow}</p>}
      <div className="flex flex-col-reverse gap-5 md:flex-row md:items-start md:justify-between md:gap-8 mb-6">
        {/* 큰 제목: 쉼표 뒤에서 줄을 바꿔 넓은 화면에서 두 줄로 둔다. 좁은 화면은 자연스럽게 줄바꿈한다. */}
        <h1 className="text-3xl md:text-4xl font-bold leading-tight break-keep">
          {profile.headline.split(/(?<=,)\s+/).map((part, i, all) => (
            <span key={i}>
              {part}
              {i < all.length - 1 && <br className="hidden md:block" />}
              {i < all.length - 1 && <span className="md:hidden"> </span>}
            </span>
          ))}
          <DotComponent />
        </h1>
        {profile.photo && (
          <img
            src={profile.photo}
            alt=""
            width={80}
            height={80}
            className="h-14 w-14 shrink-0 rounded-full border border-gray-200 object-cover md:h-20 md:w-20"
          />
        )}
      </div>
      <div className="flex flex-col gap-3 text-lg">
        {profile.paragraphs.map((paragraph, i) => (
          <p key={i}>{renderInline(paragraph, StrongComponent)}</p>
        ))}
      </div>
    </section>
  );
};

export default ResumeHeader;
