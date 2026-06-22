import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "연락 — dp-minari",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-12">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <p className="font-mono text-xs text-[var(--fg-muted)] mb-3">contact</p>
        <h1 className="text-4xl font-bold text-[var(--fg)] mb-4 tracking-tight">연락하기</h1>
        <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-14 max-w-lg">
          버그 제보, 협업 제안, 또는 그냥 안녕이라도 좋습니다.
        </p>

        <a
          href="mailto:contact@dp-minari.com"
          className="inline-flex items-center gap-3 border border-[var(--border)] hover:border-[var(--green)]/40 rounded-lg px-6 py-4 bg-[var(--bg-card)] transition-colors group mb-12"
        >
          <span className="font-mono text-[var(--green)] text-sm">✉</span>
          <span className="text-[var(--fg)] text-sm group-hover:text-[var(--green)] transition-colors">
            contact@dp-minari.com
          </span>
        </a>

        <div className="grid md:grid-cols-2 gap-4 mb-16">
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--bg-card)]">
            <p className="font-mono text-xs text-[var(--fg-muted)] mb-2">응답 시간</p>
            <p className="text-sm text-[var(--fg)]">보통 24시간 이내</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">주말 포함. 혼자 운영하지만 빠르게 확인합니다.</p>
          </div>
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--bg-card)]">
            <p className="font-mono text-xs text-[var(--fg-muted)] mb-2">어떤 문의든 괜찮아요</p>
            <ul className="text-xs text-[var(--fg-muted)] space-y-1">
              <li>앱 버그 · 기능 제안</li>
              <li>협업 또는 외주 제안</li>
              <li>그냥 안녕</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-8 font-mono text-xs text-[var(--fg-dim)] space-y-1">
          <p className="text-[var(--fg-muted)] mb-2">사업자 정보</p>
          <p>상호: dp-minari</p>
          <p>대표: 도채원</p>
          <p>이메일: contact@dp-minari.com</p>
          <p>도메인: dp-minari.com</p>
        </div>
      </div>

      <footer className="border-t border-[var(--border)] py-6">
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center font-mono text-xs text-[var(--fg-dim)]">
          <span>© 2025 dp-minari</span>
          <Link href="/privacy" className="hover:text-[var(--fg-muted)] transition-colors">개인정보처리방침</Link>
        </div>
      </footer>
    </main>
  );
}
