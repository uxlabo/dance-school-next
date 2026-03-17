"use client";

import { useEffect, useMemo, useRef, useState } from "react";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function buildMailto(params: {
  to: string;
  subject: string;
  body: string;
}) {
  const qs = new URLSearchParams();
  qs.set("subject", params.subject);
  qs.set("body", params.body);
  return `mailto:${params.to}?${qs.toString()}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [status, setStatus] = useState("");
  const statusTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
    };
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  const onNavClick = () => setMenuOpen(false);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const category = String(fd.get("category") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("必須項目を入力してください。");
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
      statusTimer.current = window.setTimeout(() => setStatus(""), 3500);
      return;
    }

    const subject = `【NEON GROOVE】お問い合わせ（${category || "other"}）`;
    const body = [
      `お名前: ${name}`,
      `メール: ${email}`,
      `内容: ${category}`,
      "",
      message,
    ].join("\n");

    setStatus("メールアプリを開きます…");
    const mailto = buildMailto({
      to: "info@example.com",
      subject,
      body,
    });

    window.location.href = mailto;

    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(""), 3500);
  };

  return (
    <div className="min-h-dvh">
      <a
        className={cx(
          "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]",
          "rounded-xl px-4 py-2 text-sm font-semibold",
          "bg-white/15 text-white border border-white/20 shadow-lg backdrop-blur-md"
        )}
        href="#top"
      >
        本文へスキップ
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mt-3 flex items-center justify-between rounded-2xl px-3 py-3 glass">
            <a
              className="group flex items-center gap-3"
              href="#top"
              aria-label="NEON GROOVE トップへ"
              onClick={onNavClick}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "grid h-10 w-10 place-items-center rounded-xl",
                  "bg-gradient-to-br from-[var(--pink)] via-[var(--cyan)] to-[var(--blue)]",
                  "shadow-[0_0_22px_rgba(26,168,255,0.28)]"
                )}
              >
                <span className="h-4 w-4 rounded-md bg-white/90" />
              </span>
              <span className="leading-tight">
                <span className="block font-[family-name:var(--font-display)] text-base font-bold tracking-wide">
                  NEON GROOVE
                </span>
                <span className="block text-[11px] tracking-[0.22em] text-muted">
                  DANCE TEAM
                </span>
              </span>
            </a>

            <button
              type="button"
              className={cx(
                "md:hidden inline-flex items-center gap-2 rounded-xl px-3 py-2",
                "border border-white/15 bg-white/10 hover:bg-white/15 transition-colors"
              )}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "relative block h-4 w-5",
                  menuOpen ? "[&>i]:translate-y-0 [&>i:nth-child(1)]:rotate-45 [&>i:nth-child(2)]:opacity-0 [&>i:nth-child(3)]:-rotate-45" : ""
                )}
              >
                <i className="absolute left-0 top-0 block h-0.5 w-full rounded bg-white transition-all" />
                <i className="absolute left-0 top-1.5 block h-0.5 w-full rounded bg-white transition-all" />
                <i className="absolute left-0 top-3 block h-0.5 w-full rounded bg-white transition-all" />
              </span>
              <span className="text-sm font-semibold">メニュー</span>
            </button>

            <nav
              id="site-nav"
              className={cx(
                "hidden md:flex items-center gap-2 text-sm",
                "[&>a]:rounded-xl [&>a]:px-3 [&>a]:py-2 [&>a]:text-muted",
                "[&>a:hover]:text-white [&>a:hover]:bg-white/10 [&>a]:transition-colors"
              )}
            >
              <a href="#features">特徴</a>
              <a href="#classes">クラス紹介</a>
              <a href="#pricing">料金</a>
              <a href="#instructors">インストラクター</a>
              <a
                href="#contact"
                className={cx(
                  "ml-1 text-white bg-white/12 border border-white/15 hover:bg-white/16",
                  "btn-shine"
                )}
              >
                無料体験はこちら
              </a>
            </nav>
          </div>
        </div>

        {menuOpen ? (
          <div className="md:hidden">
            <div
              className="fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-[2px]"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
            />
            <div className="fixed inset-x-0 top-[76px] z-50 mx-auto max-w-6xl px-4 sm:px-6">
              <div className="rounded-2xl glass-strong neon-shadow p-3">
                <div className="grid gap-2 text-sm">
                  <a
                    className="rounded-xl px-4 py-3 bg-white/10 hover:bg-white/15 transition-colors border border-white/15"
                    href="#features"
                    onClick={onNavClick}
                  >
                    特徴
                  </a>
                  <a
                    className="rounded-xl px-4 py-3 bg-white/10 hover:bg-white/15 transition-colors border border-white/15"
                    href="#classes"
                    onClick={onNavClick}
                  >
                    クラス紹介
                  </a>
                  <a
                    className="rounded-xl px-4 py-3 bg-white/10 hover:bg-white/15 transition-colors border border-white/15"
                    href="#pricing"
                    onClick={onNavClick}
                  >
                    料金
                  </a>
                  <a
                    className="rounded-xl px-4 py-3 bg-white/10 hover:bg-white/15 transition-colors border border-white/15"
                    href="#instructors"
                    onClick={onNavClick}
                  >
                    インストラクター
                  </a>
                  <a
                    className={cx(
                      "rounded-xl px-4 py-3 text-center font-semibold",
                        "bg-gradient-to-r from-[var(--pink)] via-[var(--cyan)] to-[var(--blue)] text-white",
                      "shadow-[0_12px_40px_rgba(35,213,255,0.16)]"
                    )}
                    href="#contact"
                    onClick={onNavClick}
                  >
                    無料体験はこちら
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top" className="pt-[92px]">
        <section aria-label="トップ" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-center bg-cover"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1589383544287-a670dcc9d242?auto=format&fit=crop&w=2200&q=80)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,11,26,0.55),rgba(7,11,26,0.28),rgba(246,251,255,0.20))]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(900px_620px_at_18%_10%,rgba(255,79,216,0.18),transparent_60%),radial-gradient(900px_620px_at_82%_14%,rgba(26,168,255,0.18),transparent_58%),radial-gradient(900px_700px_at_60%_90%,rgba(79,124,255,0.14),transparent_62%)]"
          />
          <div
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-50",
              "bg-[radial-gradient(circle_at_30%_30%,rgba(255,79,216,0.34),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(26,168,255,0.30),transparent_58%),radial-gradient(circle_at_40%_70%,rgba(79,124,255,0.22),transparent_60%)]"
            )}
          />

          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide">
                  キッズ中心
                  <span className="h-1.5 w-1.5 rounded-full bg-white/60" aria-hidden="true" />
                  親御さんも安心
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--pink)]" aria-hidden="true" />
                  無料体験受付中
                </p>

                <h1 className="mt-5 text-4xl font-[family-name:var(--font-display)] font-bold leading-[1.12] tracking-tight sm:text-5xl">
                  たのしく踊って、<span className="text-[var(--cyan)]">自信</span>
                  がつく。
                  <br />
                  キッズのためのHIPHOP
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                  はじめてでも大丈夫。やさしい先生と、明るいスタジオで「できた！」を増やしていきます。大人初心者の参加もOKです。
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    className={cx(
                      "btn-shine inline-flex items-center justify-center rounded-2xl px-6 py-4 text-sm font-bold",
                      "bg-gradient-to-r from-[var(--pink)] via-[var(--cyan)] to-[var(--blue)] text-white",
                      "shadow-[0_18px_60px_rgba(26,168,255,0.16)]"
                    )}
                    href="#contact"
                    onClick={onNavClick}
                  >
                    無料体験はこちら
                  </a>
                  <a
                    className={cx(
                      "inline-flex items-center justify-center rounded-2xl px-6 py-4 text-sm font-semibold",
                      "border border-white/15 bg-white/10 hover:bg-white/15 transition-colors"
                    )}
                    href="#classes"
                    onClick={onNavClick}
                  >
                    クラスを見る
                  </a>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2 text-sm" aria-label="安心ポイント">
                  {["保護者見学OK", "少人数で丁寧", "初心者ステップから"].map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div aria-label="レッスンの雰囲気写真" className="relative">
                <div className="relative overflow-hidden rounded-3xl glass-strong neon-shadow">
                  <img
                    className="h-[380px] w-full object-cover sm:h-[460px]"
                    alt="子供がダンスを楽しく練習しているイメージ写真"
                    src="https://images.unsplash.com/photo-1528567656495-d439e32f6be1?auto=format&fit=crop&w=1400&q=80"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className={cx(
                    "absolute -left-3 top-6 rounded-2xl px-4 py-3",
                    "bg-white/12 backdrop-blur-md border border-white/15",
                    "shadow-[0_16px_60px_rgba(0,0,0,0.45)]"
                  )}
                >
                  <div className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.24em] text-white/80">
                    FREE
                  </div>
                  <div className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-wide">
                    TRIAL
                  </div>
                </div>

                <div
                  aria-label="お知らせ"
                  className={cx(
                    "absolute -bottom-5 right-2 left-2 sm:left-auto sm:right-4 sm:w-[360px]",
                    "rounded-2xl p-4 glass-strong neon-shadow"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold">春の体験キャンペーン</p>
                      <p className="mt-1 text-sm text-muted">
                        無料体験 + 入会金割引（期間限定）
                      </p>
                    </div>
                    <a
                      className={cx(
                        "shrink-0 rounded-xl px-4 py-2 text-sm font-semibold",
                        "bg-white/12 hover:bg-white/16 border border-white/15 transition-colors"
                      )}
                      href="#contact"
                      onClick={onNavClick}
                    >
                      空き状況をチェック
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" aria-label="特徴" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-tight sm:text-3xl">
              特徴
            </h2>
            <p className="text-muted">安心して通える仕組みと、ワクワクするストリートの空気感。</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "基礎から段階設計",
                text: "リズムトレーニング→アイソレーション→ステップ→短い振付の順で、自然に身につくカリキュラム。",
              },
              {
                n: "02",
                title: "キッズの集中が続く",
                text: "ゲーム性のある練習とテンポの良い進行で、楽しみながら挑戦。成功体験を増やします。",
              },
              {
                n: "03",
                title: "大人初心者も歓迎",
                text: "柔らかい音取り・ゆっくり解説・復習タイムで安心。運動不足解消や趣味デビューにも。",
              },
            ].map((c) => (
                <article key={c.n} className="rounded-3xl p-6 glass-strong neon-shadow">
                  <div className="text-sm font-[family-name:var(--font-display)] font-bold tracking-[0.28em] text-white/70">
                  {c.n}
                </div>
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl p-6 sm:p-8 glass neon-shadow">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-white/90">保護者さまへ</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  スタジオは明るく清潔に。入退室の見守り・連絡体制・体調配慮を徹底しています（見学OK）。
                </p>
              </div>
              <a
                className={cx(
                  "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold",
                    "border border-white/15 bg-white/10 hover:bg-white/15 transition-colors"
                )}
                href="#contact"
                onClick={onNavClick}
              >
                相談してみる
              </a>
            </div>
          </div>
        </section>

        <section id="classes" aria-label="クラス紹介" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-tight sm:text-3xl">
              クラス紹介
            </h2>
            <p className="text-muted">年齢・レベルに合わせて無理なく上達。</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                tags: ["人気", "小学生"],
                title: "キッズ HIPHOP（入門）",
                text: "はじめての子向け。リズム遊び→基本ステップ→短い振付で楽しく習慣化。",
                items: ["対象: 小1〜小6", "目安: 45分", "曜日: 火/木/土"],
                accent: "var(--yellow)",
              },
              {
                tags: ["おすすめ", "中高生"],
                title: "ジュニア HIPHOP（基礎）",
                text: "体の使い方を丁寧に。音ハメ・グルーヴを育て、踊れる土台を作ります。",
                items: ["対象: 中学生〜高校生", "目安: 60分", "曜日: 水/金"],
                accent: "var(--cyan)",
              },
              {
                tags: ["初心者OK", "大人"],
                title: "大人ビギナー HIPHOP",
                text: "ストレッチ→基礎→ゆっくり振付。置いていかない進行で、運動が久々でも安心。",
                items: ["対象: 18歳〜", "目安: 60分", "曜日: 月/土"],
                accent: "var(--pink)",
              },
            ].map((c) => (
              <article key={c.title} className="rounded-3xl p-6 glass-strong neon-shadow">
                <div className="relative overflow-hidden rounded-2xl">
                  <div
                    aria-hidden="true"
                    className="aspect-video w-full bg-[linear-gradient(135deg,rgba(26,168,255,0.22),rgba(255,79,216,0.18),rgba(79,124,255,0.16))]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_20%,rgba(255,255,255,0.25),transparent_55%),radial-gradient(900px_420px_at_80%_30%,rgba(255,255,255,0.18),transparent_55%)]"
                  />
                  <div className="absolute bottom-2 right-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white border border-white/20 backdrop-blur-md">
                    画像 / 動画（後で差し替え）
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t, idx) => (
                    <span
                      key={t}
                      className={cx(
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        idx === 0
                          ? "text-white"
                          : "text-white/85 border border-white/15 bg-white/10"
                      )}
                      style={idx === 0 ? { background: c.accent } : undefined}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/85">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl p-6 sm:p-8 glass neon-shadow">
            <p className="font-bold">はじめての方へ</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              体験は1回からOK。クラス選びに迷ったら、お問い合わせで「年齢・運動経験・目的」を教えてください。最適なクラスをご提案します。
            </p>
          </div>
        </section>

        <section id="pricing" aria-label="料金" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-tight sm:text-3xl">
              料金
            </h2>
            <p className="text-muted">続けやすい月謝制。はじめは体験から。</p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: "体験",
                amount: "0",
                per: "/ 1回",
                list: ["クラス1回参加", "レベル相談つき", "持ち物案内"],
                cta: "体験予約",
                variant: "secondary" as const,
              },
              {
                title: "月4回",
                amount: "7,800",
                per: "/ 月",
                list: ["週1ペースに最適", "振替OK（規定あり）", "キッズ/大人共通"],
                cta: "入会相談",
                variant: "primary" as const,
                featured: true,
              },
              {
                title: "通い放題",
                amount: "12,800",
                per: "/ 月",
                list: ["複数クラス受講OK", "上達スピード重視", "イベント参加優先"],
                cta: "詳細を聞く",
                variant: "secondary" as const,
              },
            ].map((p) => (
              <div
                key={p.title}
                aria-label={p.featured ? "おすすめの料金プラン" : undefined}
                className={cx(
                  "relative rounded-3xl p-6 glass-strong neon-shadow",
                  p.featured ? "ring-1 ring-[color-mix(in_oklab,var(--cyan),white_20%)]" : ""
                )}
              >
                {p.featured ? (
                  <div className="absolute -top-3 left-5 rounded-full bg-[var(--cyan)] px-3 py-1 text-xs font-bold text-white">
                    おすすめ
                  </div>
                ) : null}
                <p className="text-sm font-bold text-white/90">{p.title}</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight">
                  <span className="text-xl font-bold text-white/70">¥</span>
                  {p.amount}
                  <span className="ml-2 text-sm font-semibold text-white/60">{p.per}</span>
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted">
                  {p.list.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className={cx(
                    "mt-6 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold",
                    p.variant === "primary"
                      ? "bg-gradient-to-r from-[var(--pink)] via-[var(--cyan)] to-[var(--blue)] text-white"
                      : "bg-white/12 hover:bg-white/16 border border-white/15 transition-colors text-white"
                  )}
                  href="#contact"
                  onClick={onNavClick}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>

          <div
            className="mt-10 rounded-3xl p-4 sm:p-6 glass neon-shadow"
            role="region"
            aria-label="料金の詳細表"
            tabIndex={0}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-white/90">
                  <tr className="[&>th]:py-3 [&>th]:px-3">
                    <th>項目</th>
                    <th>金額</th>
                    <th>備考</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  {[
                    ["入会金", "¥5,000", "キャンペーンで割引あり"],
                    ["月4回", "¥7,800", "振替: 月1回まで"],
                    ["通い放題", "¥12,800", "予約制（混雑時は調整）"],
                    ["チケット", "¥2,500 / 回", "スポット受講向け"],
                  ].map((row) => (
                    <tr
                      key={row[0]}
                      className="border-t border-white/12 [&>td]:py-3 [&>td]:px-3"
                    >
                      <td className="text-white/85">{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted">
            ※金額はサンプルです。実運用に合わせて書き換えてください。
          </p>
        </section>

        <section id="instructors" aria-label="インストラクター" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-tight sm:text-3xl">
              インストラクター
            </h2>
            <p className="text-muted">優しく、でも本格。はじめてを全力でサポート。</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                initial: "R",
                name: "RINA",
                role: "キッズ / 基礎",
                text: "「できた！」を引き出すレッスンが得意。リズム感と身体の使い方を楽しく丁寧に。",
                items: ["指導歴: 8年", "得意: Groove / Foundation"],
                accent: "var(--pink)",
              },
              {
                initial: "S",
                name: "SHO",
                role: "ジュニア / 振付",
                text: "ストリートの空気感を大切に、音の取り方・魅せ方を伝授。イベント出演経験多数。",
                items: ["指導歴: 6年", "得意: Musicality / Choreo"],
                accent: "var(--cyan)",
              },
              {
                initial: "M",
                name: "MAYU",
                role: "大人ビギナー",
                text: "体の硬さや運動不足も歓迎。ゆっくり丁寧に解説し、続けられるペースを作ります。",
                items: ["指導歴: 5年", "得意: Beginner Support"],
                accent: "var(--lime)",
              },
            ].map((p) => (
              <article key={p.name} className="rounded-3xl p-6 glass-strong neon-shadow">
                <div
                  aria-hidden="true"
                  className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-[family-name:var(--font-display)] font-extrabold text-white"
                  style={{ background: p.accent }}
                >
                  {p.initial}
                </div>
                <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/85">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-label="お問い合わせ" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-tight sm:text-3xl">
              お問い合わせ / 体験予約
            </h2>
            <p className="text-muted">気軽にどうぞ。24時間受付（返信は営業時間内）。</p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <form className="rounded-3xl p-6 sm:p-7 glass-strong neon-shadow" onSubmit={onSubmit}>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-semibold" htmlFor="name">
                    お名前 <span className="text-[var(--pink)]">必須</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="例）山田 花子"
                    className={cx(
                      "w-full rounded-2xl px-4 py-3 text-sm",
                      "bg-white/10 border border-white/15 focus:border-white/25 text-white",
                      "placeholder:text-white/45"
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold" htmlFor="email">
                    メール <span className="text-[var(--pink)]">必須</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="例）example@email.com"
                    className={cx(
                      "w-full rounded-2xl px-4 py-3 text-sm",
                      "bg-white/10 border border-white/15 focus:border-white/25 text-white",
                      "placeholder:text-white/45"
                    )}
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold" htmlFor="category">
                    内容
                  </label>
                  <select
                    id="category"
                    name="category"
                    className={cx(
                      "w-full rounded-2xl px-4 py-3 text-sm",
                      "bg-white/10 border border-white/15 focus:border-white/25 text-white"
                    )}
                    defaultValue="trial"
                  >
                    <option value="trial">体験レッスン予約</option>
                    <option value="kids">キッズクラス相談</option>
                    <option value="adult">大人ビギナー相談</option>
                    <option value="pricing">料金について</option>
                    <option value="other">その他</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-semibold" htmlFor="message">
                    メッセージ <span className="text-[var(--pink)]">必須</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="例）小学3年生、運動は得意ではありません。まずは入門クラス希望です。曜日は土曜が都合が良いです。"
                    className={cx(
                      "w-full rounded-2xl px-4 py-3 text-sm",
                      "bg-white/10 border border-white/15 focus:border-white/25 text-white",
                      "placeholder:text-white/45"
                    )}
                  />
                </div>

                <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    className={cx(
                      "btn-shine inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-bold",
                      "bg-gradient-to-r from-[var(--pink)] via-[var(--cyan)] to-[var(--blue)] text-white"
                    )}
                    type="submit"
                  >
                    送信（メールを開く）
                  </button>
                  <p className="text-xs text-muted">
                    ※このデモはサーバー送信ではなく、端末のメールアプリを開きます。
                  </p>
                </div>

                <p className="min-h-5 text-sm text-white/90" role="status" aria-live="polite">
                  {status}
                </p>
              </div>
            </form>

            <aside className="rounded-3xl p-6 sm:p-7 glass neon-shadow" aria-label="連絡先">
              <h3 className="text-lg font-bold">すぐに知りたい方へ</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li className="flex items-start justify-between gap-4">
                  <span className="text-muted">電話</span>
                  <a className="font-semibold hover:underline" href="tel:000-0000-0000">
                    000-0000-0000
                  </a>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span className="text-muted">メール</span>
                  <a className="font-semibold hover:underline" href="mailto:info@example.com">
                    info@example.com
                  </a>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span className="text-muted">営業時間</span>
                  <span className="text-right text-white/90">
                    平日 15:00–22:00 / 土日 10:00–19:00
                  </span>
                </li>
              </ul>

              <div className="my-6 h-px w-full bg-white/12" role="presentation" />

              <p className="text-sm text-muted">SNS（任意）</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  className="rounded-2xl px-4 py-2 text-sm font-semibold border border-white/15 bg-white/10 hover:bg-white/15 transition-colors"
                  href="#"
                  aria-label="Instagram（サンプル）"
                >
                  Instagram
                </a>
                <a
                  className="rounded-2xl px-4 py-2 text-sm font-semibold border border-white/15 bg-white/10 hover:bg-white/15 transition-colors"
                  href="#"
                  aria-label="TikTok（サンプル）"
                >
                  TikTok
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 sm:px-6 pb-10">
        <div className="rounded-3xl p-6 sm:p-8 glass neon-shadow">
          <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-wide">
                NEON GROOVE
              </p>
              <p className="mt-2 text-sm text-muted">
                子供中心 / 大人初心者もOKのダンスチーム
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
              {[
                ["特徴", "#features"],
                ["クラス", "#classes"],
                ["料金", "#pricing"],
                ["講師", "#instructors"],
                ["お問い合わせ", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={onNavClick}
                  className="hover:text-white transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 h-px w-full bg-white/12" />
          <div className="mt-5 text-xs text-muted">
            <small>© {year} NEON GROOVE. All rights reserved.</small>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="ページ上部へ"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cx(
          "fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-2xl",
          "border border-white/15 bg-white/10 hover:bg-white/15 transition-all",
          showToTop ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2"
        )}
      >
        <span aria-hidden="true" className="text-lg font-bold">
          ↑
        </span>
      </button>
    </div>
  );
}