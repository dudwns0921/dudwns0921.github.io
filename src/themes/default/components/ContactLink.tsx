// 소개글 아래 연락 단추. 주소는 content/resume/profile.yaml의 email · links에서 온다.
// primary는 파란 알약(이메일 보내기), 나머지는 회색 테두리 알약이다.
const ContactLink = ({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) => {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center rounded-full px-4 py-2 text-sm transition ${
        primary ? 'bg-blue-500 text-white hover:bg-blue-600' : 'border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
      }`}
    >
      {label}
    </a>
  );
};

export default ContactLink;
