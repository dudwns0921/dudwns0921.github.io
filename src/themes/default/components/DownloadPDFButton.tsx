import { useState } from 'react';
import Spinner from './common/Spinner';

// 운영에서는 빌드 때 만든 정적 PDF를, 개발에서는 /api/pdf가 그때그때 만든 PDF를 받는다 (주소는 라우트가 준다).
// size="sm": 머리 가로 메뉴 안의 작은 단추. block: 사이드 메뉴에서 폭을 꽉 채운다.
const DownloadPDFButton = ({ pdfUrl, size = 'md', block = false }: { pdfUrl: string; size?: 'sm' | 'md'; block?: boolean }) => {
  const [loading, setLoading] = useState(false);

  const handleDownloadPDF = async () => {
    setLoading(true);
    try {
      const response = await fetch(pdfUrl);
      if (!response.ok) throw new Error('PDF 생성에 실패했습니다.');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('PDF 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownloadPDF}
      className={`text-white bg-gray-900 rounded-full flex items-center justify-center transition ${size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2 min-w-[120px]'} ${block ? 'w-full' : ''}
        ${loading
          ? 'cursor-not-allowed opacity-70'
          : 'hover:bg-gray-700'
        }`}
      disabled={loading}
    >
      {loading ? (
        <div className="flex items-center gap-2">
            <div>PDF 생성 중</div>
            <Spinner />
        </div>
      ) : (
        'PDF 다운로드'
      )}
    </button>
  );
};

export default DownloadPDFButton;