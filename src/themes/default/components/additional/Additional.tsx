import type { Additional as AdditionalData } from '@/content/types';
import TitleComponent from '../common/TitleComponent';
import AdditionalItem from './AdditionalItem';

// 항목이 없으면 절을 그리지 않는다.
const Additional = ({ items }: { items: AdditionalData[] }) => items.length === 0 ? null : (
  <section className="w-full break-inside-avoid">
    <TitleComponent title="Additional" size="4xl" />
    <ul className="space-y-2 list-disc pl-6">
      {items.map((c) => (
        <AdditionalItem key={c.href} {...c} />
      ))}
    </ul>
  </section>
);

export default Additional;
