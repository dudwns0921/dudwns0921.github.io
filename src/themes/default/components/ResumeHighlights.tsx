import type { Profile } from '@/content/types';

// 소개글 아래 큰 숫자 칸. 값은 content/resume/profile.yaml의 highlights에서 온다.
const ResumeHighlights = ({ items }: { items: NonNullable<Profile['highlights']> }) => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-y border-gray-200 py-6">
      {items.map((item) => (
        <div key={item.value + item.label}>
          <div className="text-3xl md:text-4xl font-bold">{item.value}</div>
          <div className="mt-1 text-sm text-gray-600 break-keep">{item.label}</div>
        </div>
      ))}
    </section>
  );
};

export default ResumeHighlights;
