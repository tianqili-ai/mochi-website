import { useState, useEffect, useRef, useCallback } from "react";
import { Building2, TrendingUp, Shield, Phone, Mail, MapPin, ChevronDown, ArrowRight, Waves, Eye, Repeat, Home, Users, Star } from "lucide-react";

/* ─── Hooks ─── */
const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, isInView];
};

const CountUp = ({ end, suffix = "", duration = 2200 }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = end / (duration / 16);
    const t = setInterval(() => {
      v += step;
      if (v >= end) { setCount(end); clearInterval(t); } else setCount(Math.floor(v));
    }, 16);
    return () => clearInterval(t);
  }, [inView, end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const [ref, inView] = useInView();
  const tr = { up: "translateY(48px)", down: "translateY(-48px)", left: "translateX(48px)", right: "translateX(-48px)", none: "none" };
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0, transform: inView ? "none" : tr[direction],
      transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
    }}>{children}</div>
  );
};

/* ─── Palette: Deep ocean navy + warm champagne gold ─── */
const C = {
  bg: "#060B14", bgAlt: "#0B1120", card: "#0E1526", border: "#1A2238",
  gold: "#C9A96E", goldLight: "#DBBF8A", goldDim: "#8B7A52",
  text: "#E2DDD5", textMuted: "#8A8A96", textDim: "#5E5E6E",
  accent: "#1E3A5F", accentLight: "#264D7A",
};

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const navItems = [["事業内容", "services"], ["実績", "stats"], ["代表挨拶", "message"], ["会社概要", "company"], ["お問い合わせ", "contact"]];

  return (
    <div style={{ fontFamily: "'Noto Sans JP', sans-serif", background: C.bg, color: C.text, minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Sans+JP:wght@300;400;500;700&display=swap" rel="stylesheet" />

      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        ::selection{background:${C.gold}33;color:#fff}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:${C.bg}}
        ::-webkit-scrollbar-thumb{background:${C.gold}30;border-radius:3px}
        html{scroll-behavior:smooth}

        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes pulse{0%,100%{opacity:.4}50%{opacity:.8}}
        @keyframes wave{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes revealLine{from{transform:scaleX(0)}to{transform:scaleX(1)}}

        .gold-divider{height:1px;background:linear-gradient(90deg,transparent,${C.gold}55,transparent);margin:0 auto;max-width:600px}
        .nav-link{color:${C.textMuted};text-decoration:none;font-size:11px;letter-spacing:3.5px;text-transform:uppercase;transition:color .4s;cursor:pointer;font-weight:400;position:relative}
        .nav-link:hover{color:${C.gold}}
        .nav-link::after{content:'';position:absolute;bottom:-4px;left:0;width:100%;height:1px;background:${C.gold};transform:scaleX(0);transition:transform .4s cubic-bezier(.16,1,.3,1);transform-origin:left}
        .nav-link:hover::after{transform:scaleX(1)}

        .btn-outline{
          display:inline-flex;align-items:center;gap:10px;padding:16px 42px;
          border:1px solid ${C.gold}88;color:${C.gold};background:transparent;
          font-family:'Noto Sans JP',sans-serif;font-size:12px;letter-spacing:3px;
          cursor:pointer;transition:all .5s cubic-bezier(.16,1,.3,1);text-transform:uppercase;
        }
        .btn-outline:hover{background:${C.gold};color:${C.bg};border-color:${C.gold};transform:translateY(-2px);box-shadow:0 12px 36px ${C.gold}30}
        .btn-filled{
          display:inline-flex;align-items:center;gap:10px;padding:18px 50px;
          border:none;background:linear-gradient(135deg,${C.gold},${C.goldLight});color:${C.bg};
          font-family:'Noto Sans JP',sans-serif;font-size:12px;letter-spacing:3px;font-weight:600;
          cursor:pointer;transition:all .5s cubic-bezier(.16,1,.3,1);text-transform:uppercase;
        }
        .btn-filled:hover{transform:translateY(-3px);box-shadow:0 16px 48px ${C.gold}40}

        .svc-card{
          padding:52px 40px;background:linear-gradient(165deg,${C.card},${C.bgAlt});
          border:1px solid ${C.border};transition:all .6s cubic-bezier(.16,1,.3,1);
          cursor:default;position:relative;overflow:hidden;height:100%;display:flex;flex-direction:column;
        }
        .svc-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,${C.gold}00,${C.gold},${C.gold}00);transform:scaleX(0);transition:transform .6s cubic-bezier(.16,1,.3,1)}
        .svc-card:hover{border-color:${C.gold}30;transform:translateY(-8px);box-shadow:0 24px 60px rgba(0,0,0,.5)}
        .svc-card:hover::after{transform:scaleX(1)}

        .label{font-size:10px;letter-spacing:5px;text-transform:uppercase;color:${C.gold};margin-bottom:20px;font-weight:400}
        .title{font-family:'Noto Sans JP',sans-serif;font-size:clamp(28px,4.2vw,48px);font-weight:700;line-height:1.25;color:${C.text}}

        @media(max-width:768px){
          .hero-title{font-size:30px!important}
          .svc-grid{grid-template-columns:1fr!important}
          .stats-grid{grid-template-columns:1fr 1fr!important}
          .nav-desktop{display:none!important}
          .footer-grid{grid-template-columns:1fr!important;text-align:center}
          .msg-layout{flex-direction:column!important}
          .msg-sidebar{display:none!important}
        }
        @media(min-width:769px){.nav-mobile-btn{display:none!important}}
        .h-full{height:100%}
      `}</style>

      {/* ══════════ NAV ══════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrollY > 80 ? `${C.bg}EE` : "transparent",
        backdropFilter: scrollY > 80 ? "blur(24px)" : "none",
        borderBottom: scrollY > 80 ? `1px solid ${C.border}` : "1px solid transparent",
        transition: "all .5s", padding: "0 clamp(20px,5vw,72px)",
      }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 76 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: `linear-gradient(135deg,${C.gold}22,${C.accent}44)`,
              border: `1.5px solid ${C.gold}55`, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Waves size={16} color={C.gold} strokeWidth={1.5} />
            </div>
            <div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 19, letterSpacing: 2, fontWeight: 600, color: C.text, display: "block", lineHeight: 1 }}>MOCHI</span>
              <span style={{ fontSize: 7, letterSpacing: 4, color: C.goldDim, textTransform: "uppercase" }}>Real Estate</span>
            </div>
          </div>

          <div className="nav-desktop" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {navItems.map(([l, id]) => <span key={id} className="nav-link" onClick={() => scrollTo(id)}>{l}</span>)}
          </div>
          <button className="nav-mobile-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: C.text, fontSize: 22, cursor: "pointer" }}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div style={{ padding: "16px 0 28px", display: "flex", flexDirection: "column", gap: 18, alignItems: "center", background: `${C.bg}F8` }}>
            {navItems.map(([l, id]) => <span key={id} className="nav-link" onClick={() => scrollTo(id)}>{l}</span>)}
          </div>
        )}
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        position: "relative", overflow: "hidden", padding: "130px clamp(20px,5vw,80px) 80px", textAlign: "center",
      }}>
        {/* Atmospheric background: layered gradients evoking waterfront skyline at dusk */}
        <div style={{
          position: "absolute", inset: 0, background: `
          radial-gradient(ellipse 70% 45% at 50% 55%, ${C.accent}18 0%, transparent 70%),
          radial-gradient(ellipse 50% 35% at 75% 30%, ${C.gold}06 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 25% 70%, #0D1B30 0%, transparent 60%),
          linear-gradient(180deg, ${C.bg} 0%, #070D1A 40%, #0A1525 70%, ${C.bg} 100%)
        `}} />
        {/* Horizon line - evokes waterfront */}
        <div style={{ position: "absolute", bottom: "28%", left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent 5%,${C.gold}12 30%,${C.gold}18 50%,${C.gold}12 70%,transparent 95%)` }} />
        {/* Vertical accent lines */}
        <div style={{ position: "absolute", top: "15%", left: "8%", width: 1, height: "35%", background: `linear-gradient(180deg,transparent,${C.gold}15,transparent)`, transform: `translateY(${scrollY * .08}px)` }} />
        <div style={{ position: "absolute", top: "25%", right: "10%", width: 1, height: "28%", background: `linear-gradient(180deg,transparent,${C.gold}10,transparent)`, transform: `translateY(${scrollY * .12}px)` }} />
        {/* Subtle reflected light dots */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            bottom: `${26 + Math.random() * 4}%`,
            left: `${15 + i * 13}%`,
            width: 2, height: 2, borderRadius: "50%",
            background: C.gold, opacity: .08 + Math.random() * .08,
            animation: `pulse ${2 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${i * .4}s`,
          }} />
        ))}

        <div style={{ position: "relative", zIndex: 2, maxWidth: 840 }}>
          <FadeIn delay={0.15}>
            <p style={{ fontSize: 10, letterSpacing: 7, textTransform: "uppercase", color: C.gold, marginBottom: 36, fontWeight: 300 }}>
              Tokyo Bayfront Premium Real Estate
            </p>
          </FadeIn>
          <FadeIn delay={0.45}>
            <h1 className="hero-title" style={{
              fontFamily: "'Noto Sans JP',sans-serif",
              fontSize: "clamp(34px,6.5vw,72px)", fontWeight: 700, lineHeight: 1.15, color: C.text, marginBottom: 32,
            }}>
              湾岸の眺望を、<br />
              <span style={{ fontStyle: "italic", color: C.gold }}>資産に変える。</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.75}>
            <p style={{ fontSize: "clamp(13px,1.4vw,15px)", lineHeight: 2.1, color: C.textMuted, maxWidth: 540, margin: "0 auto 52px", fontWeight: 300 }}>
              東京湾岸エリアのタワーマンションに特化。<br />
              買取再販と仲介の両面から、<br />
              お客様の不動産取引を最適な形でサポートします。
            </p>
          </FadeIn>
          <FadeIn delay={1.0}>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>
              お問い合わせ <ArrowRight size={15} />
            </button>
          </FadeIn>
        </div>

        <div style={{ position: "absolute", bottom: 36, zIndex: 2, animation: "float 3s ease-in-out infinite" }}>
          <ChevronDown size={18} color={C.gold} style={{ opacity: .45 }} />
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section id="services" style={{ padding: "120px clamp(20px,5vw,80px)", position: "relative" }}>
        <div className="gold-divider" style={{ marginBottom: 80 }} />
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p className="label">Services</p>
            <h2 className="title" style={{ marginBottom: 20 }}>湾岸タワーマンションの<br />プロフェッショナル。</h2>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 2, maxWidth: 560, marginBottom: 64, fontWeight: 300 }}>
              買取再販・仲介・資産コンサルティングの三つの柱で、<br />湾岸エリアの不動産取引をトータルサポートします。
            </p>
          </FadeIn>
          <div className="svc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {[
              { icon: Repeat, title: "買取再販", sub: "Purchase & Resale", desc: "湾岸タワーマンションを自社で買い取り、リノベーションやバリューアップを施して再販。市場を熟知したプロの目利きで、確かな価値を創出します。" },
              { icon: Home, title: "売買仲介", sub: "Brokerage", desc: "売主様・買主様双方の利益を最大化する仲介サービス。湾岸エリアの相場観と豊富なネットワークで、最適なマッチングを実現します。" },
              { icon: TrendingUp, title: "資産コンサルティング", sub: "Asset Consulting", desc: "投資用タワーマンションの購入戦略から出口戦略まで。ポートフォリオ全体を見据えた資産運用アドバイスを提供いたします。" },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * .12} className="h-full">
                <div className="svc-card">
                  <div style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${C.gold}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, background: `${C.gold}08` }}>
                    <s.icon size={20} color={C.gold} strokeWidth={1.2} />
                  </div>
                  <p style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: C.goldDim, marginBottom: 10, fontWeight: 400 }}>{s.sub}</p>
                  <h3 style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 20, lineHeight: 1.5 }}>{s.title}</h3>
                  <p style={{ fontSize: 13.5, lineHeight: 1.95, color: C.textMuted, fontWeight: 300 }}>{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section id="stats" style={{ padding: "100px clamp(20px,5vw,80px)", background: `linear-gradient(180deg,${C.bg},${C.bgAlt},${C.bg})` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <p className="label">Track Record</p>
              <h2 className="title">湾岸エリアを知り尽くした実績。</h2>
            </div>
          </FadeIn>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: C.border }}>
            {[
              { num: 50, suffix: "件+", label: "湾岸エリア取引実績" },
              { num: 98, suffix: "%", label: "顧客満足度" },
              { num: 20, suffix: "億円+", label: "累計取引総額" },
              { num: 15, suffix: "棟+", label: "取扱タワーマンション" },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * .1}>
                <div style={{ textAlign: "center", padding: "40px 20px", background: C.bg }}>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "clamp(36px,5vw,54px)", fontWeight: 300, color: C.gold, marginBottom: 14, lineHeight: 1 }}>
                    <CountUp end={s.num} suffix={s.suffix} />
                  </div>
                  <p style={{ fontSize: 11, letterSpacing: 1.5, color: C.textDim, fontWeight: 300 }}>{s.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ AREA ══════════ */}
      <section style={{ padding: "120px clamp(20px,5vw,80px)", position: "relative" }}>
        <div className="gold-divider" style={{ marginBottom: 80 }} />
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <p className="label">Coverage Area</p>
            <h2 className="title" style={{ marginBottom: 24 }}>対象エリア</h2>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 2, marginBottom: 56, fontWeight: 300 }}>
              東京湾岸エリアを中心に、都内主要タワーマンションをカバー
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
              {["豊洲", "晴海", "勝どき", "月島", "有明", "東雲", "芝浦", "港南", "品川", "お台場"].map((area, i) => (
                <div key={i} style={{
                  padding: "14px 28px", border: `1px solid ${C.border}`, background: `${C.card}88`,
                  fontSize: 13, letterSpacing: 2, color: C.textMuted, fontWeight: 300,
                  transition: "all .4s cubic-bezier(.16,1,.3,1)", cursor: "default",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${C.gold}55`; e.currentTarget.style.color = C.gold; e.currentTarget.style.background = `${C.gold}08` }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMuted; e.currentTarget.style.background = `${C.card}88` }}
                >
                  {area}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ MESSAGE ══════════ */}
      <section id="message" style={{ padding: "120px clamp(20px,5vw,80px)", background: `linear-gradient(180deg,${C.bg},${C.bgAlt}55,${C.bg})` }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <FadeIn>
            <p className="label">Message</p>
            <h2 className="title" style={{ marginBottom: 56 }}>代表挨拶</h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="msg-layout" style={{ display: "flex", gap: 56 }}>
              <div style={{ flex: 1 }}>
                <div style={{ paddingLeft: "clamp(20px,3.5vw,44px)", borderLeft: `1px solid ${C.gold}30` }}>
                  <p style={{ fontSize: "clamp(13.5px,1.35vw,15px)", lineHeight: 2.3, color: "#9A9AA6", fontWeight: 300, marginBottom: 24 }}>
                    東京湾岸エリアのタワーマンション市場は、この数年で大きく変化しました。再開発の進展、交通インフラの整備、そして国際的な注目——この街は今、かつてないスピードで進化を続けています。
                  </p>
                  <p style={{ fontSize: "clamp(13.5px,1.35vw,15px)", lineHeight: 2.3, color: "#9A9AA6", fontWeight: 300, marginBottom: 24 }}>
                    私たちモチ株式会社は、この湾岸エリアに特化することで培った深い市場理解と、買取再販・仲介の両面での実践力を武器に、お客様一人ひとりに最適な不動産ソリューションをご提供しています。
                  </p>
                  <p style={{ fontSize: "clamp(13.5px,1.35vw,15px)", lineHeight: 2.3, color: "#9A9AA6", fontWeight: 300, marginBottom: 44 }}>
                    不動産は人生を豊かにする力を持っています。その力を最大限に引き出すお手伝いをすることが、私たちの使命です。
                  </p>
                  <div>
                    <p style={{ fontSize: 10, letterSpacing: 4, color: C.gold, marginBottom: 10 }}>代表取締役</p>
                    <p style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 24, fontWeight: 500, color: C.text, letterSpacing: 4 }}>張　詩研</p>
                  </div>
                </div>
              </div>
              {/* Decorative sidebar */}
              <div className="msg-sidebar" style={{ width: 120, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, opacity: .15 }}>
                <div style={{ width: 1, height: 80, background: `linear-gradient(180deg,transparent,${C.gold})` }} />
                <div style={{ writingMode: "vertical-rl", fontSize: 10, letterSpacing: 6, color: C.gold }}>MOCHI Inc.</div>
                <div style={{ width: 1, height: 80, background: `linear-gradient(180deg,${C.gold},transparent)` }} />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ COMPANY ══════════ */}
      <section id="company" style={{ padding: "120px clamp(20px,5vw,80px)" }}>
        <div className="gold-divider" style={{ marginBottom: 80 }} />
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <FadeIn>
            <p className="label">Company</p>
            <h2 className="title" style={{ marginBottom: 56 }}>会社概要</h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div>
              {[
                ["商号", "モチ株式会社"],
                ["代表取締役", "張 詩研"],
                ["設立", "令和6年5月15日"],
                ["資本金", "200万円"],
                ["所在地", "東京都豊島区西池袋3-33-28"],
                ["電話番号", "03-6709-2237"],
                ["免許番号", "東京都知事 (01) 第111119号"],
                ["所属団体", "(公社) 全日本不動産協会"],
                ["加入保証協会", "(公社) 不動産保証協会"],
                ["事業内容", "不動産の売買・賃貸・仲介及び管理 / レンタルスペースの運営 / 宿泊施設の運営 / 各種コンサルティング事業 他"],
              ].map(([k, v], i) => (
                <div key={i} style={{ display: "flex", gap: "clamp(16px,3.5vw,44px)", padding: "18px 0", borderBottom: `1px solid ${C.border}`, flexWrap: "wrap", alignItems: "baseline" }}>
                  <span style={{ minWidth: 110, fontSize: 11.5, letterSpacing: 2, color: C.gold, fontWeight: 400, flexShrink: 0 }}>{k}</span>
                  <span style={{ fontSize: 13.5, color: "#B0B0BA", fontWeight: 300, lineHeight: 1.9, flex: 1 }}>{v}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" style={{ padding: "120px clamp(20px,5vw,80px)", textAlign: "center", background: `linear-gradient(180deg,${C.bg},${C.bgAlt},${C.bg})` }}>
        <div className="gold-divider" style={{ marginBottom: 80 }} />
        <div style={{ maxWidth: 660, margin: "0 auto" }}>
          <FadeIn>
            <p className="label">Contact</p>
            <h2 className="title" style={{ marginBottom: 24 }}>お問い合わせ</h2>
            <p style={{ fontSize: 13.5, color: C.textMuted, lineHeight: 2.1, marginBottom: 56, fontWeight: 300 }}>
              湾岸タワーマンションのご売却・ご購入のご相談、<br />
              投資用不動産のお問い合わせはお気軽にどうぞ。
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div style={{ display: "flex", gap: 48, justifyContent: "center", marginBottom: 60, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", border: `1px solid ${C.gold}28`, display: "flex", alignItems: "center", justifyContent: "center", background: `${C.gold}06` }}>
                  <Phone size={18} color={C.gold} strokeWidth={1} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontSize: 9, letterSpacing: 3, color: C.textDim, marginBottom: 4 }}>TEL</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, color: C.text, letterSpacing: 2, fontWeight: 400 }}>050-6860-7179</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", border: `1px solid ${C.gold}28`, display: "flex", alignItems: "center", justifyContent: "center", background: `${C.gold}06` }}>
                  <Mail size={18} color={C.gold} strokeWidth={1} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontSize: 9, letterSpacing: 3, color: C.textDim, marginBottom: 4 }}>EMAIL</p>
                  <p style={{ fontSize: 14, color: C.text, letterSpacing: 1 }}>zsyanyan080@gmail.com</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 60 }}>
              <MapPin size={14} color={C.goldDim} strokeWidth={1} />
              <p style={{ fontSize: 13, color: C.textMuted, letterSpacing: 1 }}>東京都豊島区西池袋3-33-28</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <button className="btn-filled">
              無料相談を予約する <ArrowRight size={15} />
            </button>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ borderTop: `1px solid ${C.border}`, padding: "60px clamp(20px,5vw,80px) 36px" }}>
        <div className="footer-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", border: `1px solid ${C.gold}40`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Waves size={13} color={C.gold} strokeWidth={1.5} />
              </div>
              <div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, letterSpacing: 2, fontWeight: 600, color: "#888", display: "block", lineHeight: 1 }}>MOCHI</span>
                <span style={{ fontSize: 6.5, letterSpacing: 3, color: C.goldDim }}>REAL ESTATE</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.9 }}>東京湾岸エリア<br />タワーマンション専門の不動産会社</p>
          </div>
          <div>
            <p style={{ fontSize: 9, letterSpacing: 3, color: C.goldDim, marginBottom: 16 }}>NAVIGATION</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {navItems.map(([l, id]) => (
                <span key={id} style={{ fontSize: 12.5, color: "#555", cursor: "pointer", transition: "color .3s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.gold}
                  onMouseLeave={e => e.currentTarget.style.color = "#555"}
                  onClick={() => scrollTo(id)}>{l}</span>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: 9, letterSpacing: 3, color: C.goldDim, marginBottom: 16 }}>ACCESS</p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
              <MapPin size={13} color="#555" style={{ marginTop: 3, flexShrink: 0 }} />
              <p style={{ fontSize: 12.5, color: "#555", lineHeight: 1.9 }}>
                〒171-0021<br />東京都豊島区西池袋<br />3-33-28
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
              <Phone size={13} color="#555" />
              <p style={{ fontSize: 12.5, color: "#555" }}>03-6709-2237</p>
            </div>
          </div>
        </div>
        <div className="gold-divider" style={{ marginBottom: 28 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 10, color: "#383840", letterSpacing: 2 }}>© 2024 モチ株式会社 All Rights Reserved.</p>
          <p style={{ fontSize: 9, color: "#333", letterSpacing: 1.5 }}>東京都知事免許 (01) 第111119号</p>
        </div>
      </footer>
    </div>
  );
}
