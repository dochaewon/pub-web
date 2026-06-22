import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "서비스 — dp-minari",
  description: "dp-minari가 만드는 앱",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen grain pt-13">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="divider mb-14">
          <span>PRODUCTS</span>
        </div>

        <h1 className="text-4xl font-bold text-[var(--fg)] mb-4 tracking-tight">만든 것들</h1>
        <p className="text-[var(--fg2)] text-sm leading-relaxed mb-16 max-w-lg">
          없어서 만들었거나, 불편해서 다시 만들었다. 지금도 계속 만들고 있다.
        </p>

        {/* 미나리 */}
        <div className="border border-[var(--border2)] rounded-2xl overflow-hidden mb-6 bg-[var(--bg2)]">
          <div className="border-b border-[var(--border)] px-8 py-6"
            style={{ background: "linear-gradient(135deg, rgba(139,184,122,0.06), transparent)" }}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl font-bold" style={{ color: "#8bb87a" }}>✦ 미나리</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded border text-[#8bb87a] border-[#8bb87a40] bg-[rgba(139,184,122,0.08)]">App Store</span>
                </div>
                <div className="text-xs text-[var(--fg2)] font-mono">하루를 바꾸는 문장</div>
              </div>
              <span className="text-xs text-[var(--fg3)] font-mono">iOS</span>
            </div>
          </div>

          <div className="px-8 py-8">
            <p className="text-sm text-[var(--fg2)] leading-relaxed mb-4">
              하루에 한 문장. 내가 관심 있는 주제의 명언·동기부여 문장을 원하는 시간에 푸시 알림으로 받는다.
              잠금화면 위젯으로 띄워두거나, 마음에 드는 문장은 저장하고 공유할 수 있다.
            </p>
            <p className="text-xs text-[var(--fg3)] leading-relaxed italic mb-8">
              "잠들기 전 30분 숏폼 스크롤보다, 의미 있는 문장 하나가 더 낫다"는 생각에서 시작했다.
              알림이 스팸이 아니라 하루의 점처럼 느껴지길 바랐다.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                { title: "맞춤 명언", desc: "관심사 선택 → 그에 맞는 문장만 큐레이션" },
                { title: "시간 설정", desc: "원하는 요일·시간에 알림 수신" },
                { title: "위젯", desc: "잠금화면 / 홈 화면 위젯으로 항상 표시" },
                { title: "저장·공유", desc: "북마크, 메모, 이미지로 SNS 공유" },
              ].map((f) => (
                <div key={f.title} className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg3)]">
                  <div className="text-xs font-semibold text-[#8bb87a] mb-1">{f.title}</div>
                  <div className="text-xs text-[var(--fg3)]">{f.desc}</div>
                </div>
              ))}
            </div>

            <a href="https://apps.apple.com/kr/app/%EB%AF%B8%EB%82%98%EB%A6%AC-%ED%95%98%EB%A3%A8%EB%A5%BC-%EB%B0%94%EA%BE%B8%EB%8A%94-%EB%AC%B8%EC%9E%A5/id6754667450"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded border"
              style={{ color: "#8bb87a", borderColor: "#8bb87a40", background: "rgba(139,184,122,0.06)" }}>
              App Store에서 보기 →
            </a>
          </div>
        </div>

        {/* 도키도키 */}
        <div className="border border-[var(--border2)] rounded-2xl overflow-hidden mb-6 bg-[var(--bg2)]">
          <div className="border-b border-[var(--border)] px-8 py-6"
            style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.06), transparent)" }}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl font-bold" style={{ color: "#c9a84c" }}>◈ 도키도키</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded border text-[#c9a84c] border-[#c9a84c40] bg-[rgba(201,168,76,0.08)]">App Store</span>
                </div>
                <div className="text-xs text-[var(--fg2)] font-mono">파충류 성장 기록과 커뮤니티</div>
              </div>
              <span className="text-xs text-[var(--fg3)] font-mono">iOS · Android</span>
            </div>
          </div>

          <div className="px-8 py-8">
            <p className="text-sm text-[var(--fg2)] leading-relaxed mb-4">
              파충류를 키우는 사람들을 위한 전용 앱. 체중·급여·탈피 기록, 커뮤니티(Q&A·자유글·분양·피드),
              파충류 병원·분양샵·브리더 지도 검색까지 한 앱에서 해결한다.
            </p>
            <p className="text-xs text-[var(--fg3)] leading-relaxed italic mb-8">
              직접 도마뱀을 키우면서 국내에 제대로 된 파충류 커뮤니티가 없다는 걸 알았다.
              카페도 있고 오픈채팅도 있었지만, 앱으로 만들어진 건 없었다. 그래서 만들었다.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                { title: "사육 기록", desc: "체중·급여·탈피·사진을 날짜별로 기록" },
                { title: "커뮤니티", desc: "Q&A, 자유글, 분양·입양 게시판" },
                { title: "지도 검색", desc: "파충류 병원, 분양샵, 브리더 위치" },
                { title: "종·모프 탐색", desc: "종, 모프, 태그 기반 검색 및 필터" },
              ].map((f) => (
                <div key={f.title} className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg3)]">
                  <div className="text-xs font-semibold text-[#c9a84c] mb-1">{f.title}</div>
                  <div className="text-xs text-[var(--fg3)]">{f.desc}</div>
                </div>
              ))}
            </div>

            <a href="https://apps.apple.com/kr/app/%EB%8F%84%ED%82%A4%EB%8F%84%ED%82%A4-%ED%8C%8C%EC%B6%A9%EB%A5%98-%EC%84%B1%EC%9E%A5-%EA%B8%B0%EB%A1%9D%EA%B3%BC-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id6769673452"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded border"
              style={{ color: "#c9a84c", borderColor: "#c9a84c40", background: "rgba(201,168,76,0.06)" }}>
              App Store에서 보기 →
            </a>
          </div>
        </div>

        {/* Coming next */}
        <div className="border border-dashed border-[var(--border)] rounded-2xl p-8 opacity-40">
          <p className="font-mono text-xs text-[var(--fg3)]">다음 — 준비 중</p>
        </div>

        <div className="mt-16 pt-10 border-t border-[var(--border)]">
          <p className="text-sm text-[var(--fg2)] mb-4">제안이나 피드백이 있으신가요?</p>
          <Link href="/contact" className="text-sm text-[var(--green)] hover:underline">
            연락하기 →
          </Link>
        </div>
      </div>

      <footer className="border-t border-[var(--border)] py-6">
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center font-mono text-xs text-[var(--fg4)]">
          <span>© 2025 dp-minari</span>
          <Link href="/privacy" className="hover:text-[var(--fg3)] transition-colors">개인정보처리방침</Link>
        </div>
      </footer>
    </main>
  );
}
