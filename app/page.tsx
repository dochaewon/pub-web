"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const TERM_LINES = [
  { t: "$ git log --oneline --all", type: "cmd", delay: 0 },
  { t: "3f2a1c9 [minari] 위젯 업데이트", type: "out", delay: 280 },
  { t: "a91b004 [dokidoki] 지도 검색 필터 추가", type: "out", delay: 520 },
  { t: "c38e712 [minari] 관심사 추천 알고리즘 개선", type: "out", delay: 760 },
  { t: "9d0f3a1 [dokidoki] 분양 게시판 v2", type: "out", delay: 1000 },
  { t: "$ ▌", type: "cur", delay: 1240 },
];

const APPS = [
  {
    id: "minari-app",
    name: "미나리",
    sub: "하루를 바꾸는 문장",
    color: "#8bb87a",
    colorDim: "rgba(139,184,122,0.08)",
    desc: "하루에 한 문장. 관심사에 맞는 명언·동기부여 문장을 원하는 시간에 푸시로 받는다. 읽고, 저장하고, 나눈다.",
    detail: "잠들기 전 스크롤보다 의미 있는 문장 하나가 낫다는 생각에서 시작했다. 위젯으로 잠금화면에 띄우거나, 원하는 시간에 알림으로 받는다.",
    tags: ["명언", "루틴", "동기부여", "위젯"],
    url: "https://apps.apple.com/kr/app/%EB%AF%B8%EB%82%98%EB%A6%AC-%ED%95%98%EB%A3%A8%EB%A5%BC-%EB%B0%94%EA%BE%B8%EB%8A%94-%EB%AC%B8%EC%9E%A5/id6754667450",
    platform: "iOS",
    status: "App Store",
    symbol: "✦",
  },
  {
    id: "dokidoki",
    name: "도키도키",
    sub: "파충류 성장 기록과 커뮤니티",
    color: "#c9a84c",
    colorDim: "rgba(201,168,76,0.08)",
    desc: "파충류를 키우는 사람들을 위한 사육 기록 앱이자 커뮤니티. 체중·급여·탈피 기록, 분양, Q&A, 병원·샵 지도.",
    detail: "국내에 제대로 된 파충류 전용 커뮤니티가 없었다. 도마뱀 키우면서 직접 불편함을 느꼈고, 직접 만들었다.",
    tags: ["파충류", "사육일지", "커뮤니티", "분양"],
    url: "https://apps.apple.com/kr/app/%EB%8F%84%ED%82%A4%EB%8F%84%ED%82%A4-%ED%8C%8C%EC%B6%A9%EB%A5%98-%EC%84%B1%EC%9E%A5-%EA%B8%B0%EB%A1%9D%EA%B3%BC-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id6769673452",
    platform: "iOS · Android",
    status: "App Store",
    symbol: "◈",
  },
];

export default function Home() {
  const [vis, setVis] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    TERM_LINES.forEach((l, i) => {
      setTimeout(() => {
        setVis((p) => [...p, i]);
        if (i === TERM_LINES.length - 1) setTimeout(() => setReady(true), 350);
      }, l.delay);
    });
  }, []);

  return (
    <main className="min-h-screen grain pt-13">
      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20">
        {/* Terminal */}
        <div className="font-mono text-xs space-y-0.5 mb-14 opacity-70">
          {TERM_LINES.map((l, i) =>
            vis.includes(i) ? (
              <div key={i} className="term-line">
                {l.type === "cmd" && <span className="text-[var(--green)]">{l.t}</span>}
                {l.type === "out" && <span className="text-[var(--fg3)]">{l.t}</span>}
                {l.type === "cur" && <span className="text-[var(--fg3)]">$ <span className="blink text-[var(--green)]">▌</span></span>}
              </div>
            ) : null
          )}
        </div>

        {ready && (
          <div>
            {/* Ornamental label */}
            <div className="divider mb-10 fade-in">
              <span>DP — MINARI</span>
            </div>

            <div className="fade-up">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
                흙탕물에서도<br />
                <span className="text-[var(--green)]">자란다.</span>
              </h1>
            </div>

            <p className="fade-up-2 text-[var(--fg2)] text-base md:text-lg max-w-lg leading-relaxed mb-3">
              미나리는 어디서든 자라는 식물이다.
              화려하지 않지만 질기고, 작지만 끈질기다.
            </p>
            <p className="fade-up-2 text-[var(--fg2)] text-base md:text-lg max-w-lg leading-relaxed mb-10">
              혼자 앱을 만들고, 출시하고, 데이터를 본다.
              잘 안 되면 이유를 찾고, 다시 만든다.
              그게 전부다.
            </p>

            <div className="fade-up-3 flex gap-3">
              <Link href="/services"
                className="px-5 py-2.5 bg-[var(--green)] text-[var(--bg)] rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                만든 앱 보기
              </Link>
              <Link href="/contact"
                className="px-5 py-2.5 border border-[var(--border2)] text-[var(--fg2)] hover:text-[var(--fg)] hover:border-[var(--fg3)] rounded-md text-sm transition-colors">
                연락하기
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ── Apps ── */}
      {ready && (
        <section className="border-t border-[var(--border)] bg-[var(--bg2)]">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <div className="divider mb-14">
              <span>PRODUCTS</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {APPS.map((app) => (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-[var(--border2)] bg-[var(--bg3)] p-8 hover:border-opacity-60 transition-all duration-300"
                  style={{ "--app-color": app.color } as React.CSSProperties}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div
                        className="text-2xl font-bold mb-0.5 group-hover:opacity-90 transition-opacity"
                        style={{ color: app.color }}
                      >
                        {app.symbol} {app.name}
                      </div>
                      <div className="text-xs text-[var(--fg2)] font-mono">{app.sub}</div>
                    </div>
                    <span
                      className="text-xs font-mono px-2.5 py-1 rounded border"
                      style={{ color: app.color, borderColor: app.color + "40", background: app.colorDim }}
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px mb-6" style={{ background: `linear-gradient(90deg, ${app.color}30, transparent)` }} />

                  <p className="text-sm text-[var(--fg2)] leading-relaxed mb-3">{app.desc}</p>
                  <p className="text-xs text-[var(--fg3)] leading-relaxed mb-6 italic">{app.detail}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {app.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-2 py-0.5 rounded border border-[var(--border2)] text-[var(--fg3)]">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--fg3)] font-mono">{app.platform}</span>
                    <span className="text-xs font-mono transition-colors" style={{ color: app.color }}>
                      App Store →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Philosophy ── */}
      {ready && (
        <section className="border-t border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <div className="divider mb-14">
              <span>PHILOSOPHY</span>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              <div>
                <div className="text-[var(--green)] font-mono text-xs mb-3">01</div>
                <h3 className="text-[var(--fg)] font-semibold mb-3">데이터가 먼저다</h3>
                <p className="text-xs text-[var(--fg2)] leading-relaxed">
                  감이 아니라 숫자로 결정한다. 출시 후 지표를 보고, 무엇이 안 되는지 파악하고, 고친다. 반복한다.
                </p>
              </div>
              <div>
                <div className="text-[var(--gold)] font-mono text-xs mb-3">02</div>
                <h3 className="text-[var(--fg)] font-semibold mb-3">실패는 결과물이다</h3>
                <p className="text-xs text-[var(--fg2)] leading-relaxed">
                  모든 도전이 성공하진 않는다. 그래도 괜찮다. 뭔가를 만들고 세상에 내놓는 것 자체가 이미 의미 있는 일이다.
                </p>
              </div>
              <div>
                <div className="text-[var(--fg2)] font-mono text-xs mb-3">03</div>
                <h3 className="text-[var(--fg)] font-semibold mb-3">작은 문제부터</h3>
                <p className="text-xs text-[var(--fg2)] leading-relaxed">
                  틈새 시장의 아무도 안 만든 것들. 파충류 앱도, 문장 앱도 그렇게 시작했다. 불편하면 만든다.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── About strip ── */}
      {ready && (
        <section className="border-t border-[var(--border)] bg-[var(--bg2)]">
          <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="font-mono text-xs text-[var(--fg3)] space-y-1">
              <div><span className="text-[var(--fg2)]">운영자</span> — 도채원</div>
              <div><span className="text-[var(--fg2)]">형태</span> — 개인사업자 · 1인 개발</div>
              <div><span className="text-[var(--fg2)]">스택</span> — Next.js · Laravel · Flutter</div>
            </div>
            <Link href="/contact"
              className="text-sm text-[var(--green)] border border-[var(--green2)] hover:bg-[var(--green3)] px-4 py-2 rounded transition-colors">
              contact@dp-minari.com
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-6">
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center font-mono text-xs text-[var(--fg4)]">
          <span>© 2025 dp-minari</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-[var(--fg3)] transition-colors">개인정보처리방침</Link>
            <Link href="/contact" className="hover:text-[var(--fg3)] transition-colors">contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
