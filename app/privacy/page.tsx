import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 — dp-minari",
};

const SECTION = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="mb-10">
    <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
      <span className="text-purple-400 font-mono text-sm">#</span> {title}
    </h2>
    <div className="text-[#8888aa] text-sm leading-relaxed space-y-2">{children}</div>
  </section>
);

export default function PrivacyPage() {
  return (
    <main className="min-h-screen grid-bg pt-14">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="font-mono text-xs text-purple-400 mb-3">// cat ./privacy-policy.md</p>
        <h1 className="text-4xl font-bold text-white mb-2">개인정보처리방침</h1>
        <p className="font-mono text-xs text-[#3f3f5a] mb-14">최종 수정일: 2025년 1월 1일</p>

        <div className="bg-[#0d0d18] border border-[#1e1e2e] rounded-2xl p-8">
          <SECTION title="개인정보 처리자 정보">
            <p>상호: dp-minari (개인사업자)</p>
            <p>대표자: 도채원</p>
            <p>이메일: contact@dp-minari.com</p>
            <p>웹사이트: https://dp-minari.com</p>
          </SECTION>

          <SECTION title="수집하는 개인정보 항목">
            <p>dp-minari의 서비스(lizard 등)를 이용하는 과정에서 아래와 같은 정보가 수집될 수 있습니다.</p>
            <ul className="list-none space-y-1 mt-2">
              <li className="flex gap-2"><span className="text-purple-400">→</span> 이메일 주소 (회원가입 시)</li>
              <li className="flex gap-2"><span className="text-purple-400">→</span> 닉네임 / 프로필 정보</li>
              <li className="flex gap-2"><span className="text-purple-400">→</span> 서비스 이용 기록, 접속 로그, 쿠키</li>
              <li className="flex gap-2"><span className="text-purple-400">→</span> 기기 정보 (앱 이용 시)</li>
            </ul>
          </SECTION>

          <SECTION title="개인정보 수집 및 이용 목적">
            <ul className="space-y-1">
              <li className="flex gap-2"><span className="text-cyan-400">→</span> 회원 가입 및 서비스 제공</li>
              <li className="flex gap-2"><span className="text-cyan-400">→</span> 서비스 개선 및 신규 기능 개발</li>
              <li className="flex gap-2"><span className="text-cyan-400">→</span> 고객 문의 응대</li>
              <li className="flex gap-2"><span className="text-cyan-400">→</span> 법령상 의무 이행</li>
            </ul>
          </SECTION>

          <SECTION title="개인정보 보유 및 이용 기간">
            <p>회원 탈퇴 시 지체 없이 파기합니다. 단, 관계 법령에 의해 보존해야 하는 경우 해당 기간 동안 보관합니다.</p>
            <ul className="mt-2 space-y-1">
              <li className="flex gap-2"><span className="text-yellow-400">→</span> 전자상거래 관련 기록: 5년 (전자상거래법)</li>
              <li className="flex gap-2"><span className="text-yellow-400">→</span> 접속에 관한 기록: 3개월 (통신비밀보호법)</li>
            </ul>
          </SECTION>

          <SECTION title="제3자 제공">
            <p>dp-minari는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 단, 법령에 의한 경우는 예외입니다.</p>
          </SECTION>

          <SECTION title="쿠키(Cookie) 사용">
            <p>서비스 이용 편의를 위해 쿠키를 사용할 수 있습니다. 브라우저 설정을 통해 쿠키 수집을 거부할 수 있으나, 일부 서비스 이용이 제한될 수 있습니다.</p>
          </SECTION>

          <SECTION title="개인정보 보호 책임자">
            <p>이름: 도채원</p>
            <p>이메일: contact@dp-minari.com</p>
            <p>개인정보 관련 문의는 위 이메일로 연락 주시면 신속히 처리하겠습니다.</p>
          </SECTION>

          <SECTION title="이용자의 권리">
            <p>이용자는 언제든지 아래 권리를 행사할 수 있습니다.</p>
            <ul className="mt-2 space-y-1">
              <li className="flex gap-2"><span className="text-green-400">→</span> 개인정보 열람 요청</li>
              <li className="flex gap-2"><span className="text-green-400">→</span> 개인정보 정정·삭제 요청</li>
              <li className="flex gap-2"><span className="text-green-400">→</span> 개인정보 처리 정지 요청</li>
            </ul>
            <p className="mt-2">요청은 contact@dp-minari.com으로 해주세요.</p>
          </SECTION>

          <SECTION title="방침 변경 안내">
            <p>이 방침은 법령·서비스 변경에 따라 업데이트될 수 있습니다. 변경 사항은 웹사이트 공지 또는 이메일을 통해 안내합니다.</p>
          </SECTION>
        </div>
      </div>
    </main>
  );
}
