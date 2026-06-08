import { useEffect, useState } from "react";

/* ── Sparkline ── */
const Sparkline = ({ color, pts }) => (
  <svg width="100" height="28" viewBox="0 0 100 28" fill="none">
    <polyline points={pts} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ── Kenya SVG Map ── */
const KenyaMap = () => (
  <svg viewBox="0 0 280 310" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <defs>
      <clipPath id="kc">
        <path d="M138,6 L162,9 L182,16 L204,28 L220,44 L230,62 L234,80 L230,98 L234,116 L230,132 L226,150 L224,168 L228,186 L224,202 L214,218 L200,234 L184,250 L168,264 L152,274 L136,278 L120,274 L106,264 L92,250 L80,234 L70,216 L62,198 L56,180 L52,162 L48,144 L44,126 L42,108 L44,90 L50,72 L60,56 L72,42 L88,30 L106,18 Z" />
      </clipPath>
      <linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#14532d" />
        <stop offset="100%" stopColor="#86efac" />
      </linearGradient>
    </defs>
    <path d="M138,6 L162,9 L182,16 L204,28 L220,44 L230,62 L234,80 L230,98 L234,116 L230,132 L226,150 L224,168 L228,186 L224,202 L214,218 L200,234 L184,250 L168,264 L152,274 L136,278 L120,274 L106,264 L92,250 L80,234 L70,216 L62,198 L56,180 L52,162 L48,144 L44,126 L42,108 L44,90 L50,72 L60,56 L72,42 L88,30 L106,18 Z"
      fill="#166534" />
    <g clipPath="url(#kc)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.7">
      <rect x="42" y="6"   width="48" height="42" fill="#14532d" />
      <rect x="90" y="6"   width="48" height="42" fill="#166534" />
      <rect x="138" y="6"  width="48" height="42" fill="#15803d" />
      <rect x="186" y="6"  width="52" height="42" fill="#166534" />
      <rect x="42" y="48"  width="48" height="42" fill="#166534" />
      <rect x="90" y="48"  width="48" height="42" fill="#15803d" />
      <rect x="138" y="48" width="48" height="42" fill="#22c55e" />
      <rect x="186" y="48" width="52" height="42" fill="#16a34a" />
      <rect x="42" y="90"  width="48" height="42" fill="#15803d" />
      <rect x="90" y="90"  width="48" height="42" fill="#4ade80" />
      <rect x="138" y="90" width="48" height="42" fill="#86efac" />
      <rect x="186" y="90" width="52" height="42" fill="#22c55e" />
      <rect x="42" y="132" width="48" height="42" fill="#166534" />
      <rect x="90" y="132" width="48" height="42" fill="#4ade80" />
      <rect x="138" y="132" width="48" height="42" fill="#86efac" />
      <rect x="186" y="132" width="52" height="42" fill="#4ade80" />
      <rect x="42" y="174" width="48" height="42" fill="#15803d" />
      <rect x="90" y="174" width="48" height="42" fill="#16a34a" />
      <rect x="138" y="174" width="48" height="42" fill="#15803d" />
      <rect x="186" y="174" width="52" height="42" fill="#166534" />
      <rect x="42" y="216" width="48" height="68" fill="#14532d" />
      <rect x="90" y="216" width="48" height="68" fill="#166534" />
      <rect x="138" y="216" width="48" height="68" fill="#15803d" />
      <rect x="186" y="216" width="52" height="68" fill="#14532d" />
    </g>
    <circle cx="138" cy="152" r="5" fill="#bbf7d0" stroke="white" strokeWidth="1.5" />
    <text x="234" y="76" fontSize="8" fill="#6b7280">High</text>
    <rect x="236" y="80" width="10" height="56" rx="3" fill="url(#lg2)" />
    <text x="234" y="146" fontSize="8" fill="#6b7280">Low</text>
  </svg>
);

/* ── Project thumbnail ── */
const Thumb = ({ type }) => {
  const s = {
    road:      { bg: "linear-gradient(135deg,#4b5563,#9ca3af)", emoji: "🛣️" },
    hospital:  { bg: "linear-gradient(135deg,#1e3a8a,#3b82f6)", emoji: "🏥" },
    water:     { bg: "linear-gradient(135deg,#075985,#38bdf8)", emoji: "🚰" },
    classroom: { bg: "linear-gradient(135deg,#78350f,#d97706)", emoji: "🏫" },
  }[type];
  return (
    <div style={{ background: s.bg, width: 68, height: 52, borderRadius: 8, flexShrink: 0, display:"flex", alignItems:"center", justifyContent:"center", fontSize: 22 }}>
      {s.emoji}
    </div>
  );
};

/* ══════════════════════ MAIN PAGE ══════════════════════ */
export default function HomePage() {
  const [bar, setBar] = useState(0);
  useEffect(() => { setTimeout(() => setBar(85), 600); }, []);

  const glance = [
    { icon:"📊", bg:"#dcfce7", val:"12,540",    lbl:"Total Projects"   },
    { icon:"💰", bg:"#dbeafe", val:"KES 2.31T", lbl:"Total Budget"     },
    { icon:"✅", bg:"#ede9fe", val:"8,320",     lbl:"Completed"        },
    { icon:"⏰", bg:"#ffedd5", val:"1,120",     lbl:"Delayed Projects" },
  ];

  const features = [
    { icon:"🖥️",  bg:"#dcfce7", title:"Track Development",      desc:"Monitor projects in real time across counties, constituencies and wards." },
    { icon:"🗄️",  bg:"#dbeafe", title:"Budget Transparency",     desc:"Track budgets, expenditures and utilization for every project." },
    { icon:"👥",  bg:"#ffedd5", title:"Citizen Participation",   desc:"Report issues, upload photos and track project progress." },
    { icon:"📈",  bg:"#ede9fe", title:"Development Intelligence", desc:"Measure outcomes, compare counties and make data-driven decisions." },
  ];

  const projects = [
    { type:"road",      name:"Kisumu – Busia Road Upgrade",  county:"Kisumu County",   pct:75, status:"Ongoing",   sbg:"#dbeafe", stc:"#1d4ed8" },
    { type:"hospital",  name:"Machakos Level 5 Hospital",    county:"Machakos County", pct:60, status:"Ongoing",   sbg:"#dbeafe", stc:"#1d4ed8" },
    { type:"water",     name:"Nakuru Water Supply Project",  county:"Nakuru County",   pct:90, status:"Completed", sbg:"#dcfce7", stc:"#15803d" },
    { type:"classroom", name:"Garissa Modern Classroom",     county:"Garissa County",  pct:40, status:"Delayed",   sbg:"#fee2e2", stc:"#b91c1c" },
  ];

  const indicators = [
    { icon:"💧", bg:"#dbeafe", title:"Water Access",       val:"78%", chg:"+5.4% from last year", sc:"#3b82f6", pts:"0,24 15,20 30,16 45,17 60,12 75,9 85,7 100,4"  },
    { icon:"🎓", bg:"#dcfce7", title:"School Enrollment",  val:"84%", chg:"+3.2% from last year", sc:"#22c55e", pts:"0,22 15,17 30,14 45,16 60,10 75,7 85,5 100,2"  },
    { icon:"❤️", bg:"#ede9fe", title:"Healthcare Coverage",val:"62%", chg:"+4.1% from last year", sc:"#a855f7", pts:"0,20 15,22 30,17 45,20 60,14 75,16 85,12 100,8" },
    { icon:"💼", bg:"#ffedd5", title:"Employment Rate",    val:"68%", chg:"+2.8% from last year", sc:"#f97316", pts:"0,5 15,9 30,7 45,12 60,14 75,17 85,19 100,22"  },
  ];

  return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", background:"#f3f4f6", minHeight:"100vh" }}>

      {/* ══════════ HERO SECTION ══════════ */}
      <section style={{ position:"relative", width:"100%", height:340, overflow:"hidden" }}>

        {/* ── Layer 1: Real Nairobi Westlands flyover photo ── */}
        <img
          src="https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1800&q=95&fit=crop&crop=focalpoint&fp-x=0.6&fp-y=0.5"
          alt="Nairobi Highway Interchange"
          style={{
            position:"absolute", inset:0,
            width:"100%", height:"100%",
            objectFit:"cover",
            objectPosition:"60% 50%",
          }}
        />

        {/* ── Layer 2: Exact dark-olive-green tint from the design ──
             The hero in the design has a uniform dark green tint across
             the full width, slightly lighter on the right where the bridge shows */}
        <div style={{
          position:"absolute", inset:0,
          background:"linear-gradient(105deg, rgba(2,28,14,0.91) 0%, rgba(3,38,18,0.82) 35%, rgba(4,44,20,0.65) 60%, rgba(4,44,20,0.50) 100%)"
        }} />

        {/* ── Layer 3: subtle bottom fade to white ── */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0, height:48,
          background:"linear-gradient(to bottom, transparent, rgba(243,244,246,0.15))"
        }} />

        {/* ── Content ── */}
        <div style={{
          position:"relative", zIndex:10,
          height:"100%",
          display:"flex",
          alignItems:"center",
          padding:"0 56px",
          gap:0,
        }}>
          {/* LEFT: text block */}
          <div style={{ width:420, flexShrink:0, paddingRight:32 }}>

            {/* Badge */}
            <div style={{
              display:"inline-flex", alignItems:"center", gap:6,
              background:"rgba(74,222,128,0.15)",
              border:"1px solid rgba(74,222,128,0.30)",
              borderRadius:99, padding:"4px 12px",
              marginBottom:16
            }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#4ade80", display:"inline-block" }} />
              <span style={{ fontSize:11.5, fontWeight:600, color:"#86efac", letterSpacing:"0.4px" }}>
                KENYA DEVELOPMENT INTELLIGENCE PLATFORM
              </span>
            </div>

            <h1 style={{
              color:"#ffffff",
              fontSize:42,
              fontWeight:800,
              lineHeight:1.17,
              margin:"0 0 16px 0",
              letterSpacing:"-0.6px",
              textShadow:"0 2px 16px rgba(0,0,0,0.35)"
            }}>
              Building a Transparent<br />
              and Developing{" "}
              <span style={{
                color:"#4ade80",
                textShadow:"0 0 24px rgba(74,222,128,0.40)"
              }}>Kenya</span>
            </h1>

            <p style={{
              color:"rgba(187,247,208,0.90)",
              fontSize:13.5,
              lineHeight:1.72,
              margin:"0 0 28px 0",
              maxWidth:360,
              fontWeight:400
            }}>
              KDIP tracks development projects, budgets and impact<br />
              across all counties. Real data. Real impact.
            </p>

            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <button style={{
                background:"#16a34a",
                color:"#fff",
                border:"none",
                padding:"11px 24px",
                borderRadius:8,
                fontSize:13.5,
                fontWeight:700,
                cursor:"pointer",
                display:"flex",
                alignItems:"center",
                gap:9,
                boxShadow:"0 4px 18px rgba(22,163,74,0.45)",
                letterSpacing:"0.1px",
              }}>
                Explore Projects
                <span style={{
                  display:"inline-flex", alignItems:"center", justifyContent:"center",
                  width:20, height:20, borderRadius:"50%",
                  background:"rgba(255,255,255,0.22)", fontSize:12
                }}>→</span>
              </button>

              <button style={{
                background:"rgba(255,255,255,0.10)",
                color:"#ffffff",
                border:"1.5px solid rgba(255,255,255,0.38)",
                padding:"11px 24px",
                borderRadius:8,
                fontSize:13.5,
                fontWeight:700,
                cursor:"pointer",
                display:"flex",
                alignItems:"center",
                gap:8,
                backdropFilter:"blur(8px)",
                WebkitBackdropFilter:"blur(8px)",
              }}>
                <span style={{ fontSize:15 }}>📊</span> View Dashboard
              </button>
            </div>
          </div>

          {/* RIGHT: Kenya at a Glance card */}
          <div style={{ flex:1, display:"flex", justifyContent:"flex-end" }}>
            <div style={{
              background:"rgba(255,255,255,0.97)",
              backdropFilter:"blur(12px)",
              WebkitBackdropFilter:"blur(12px)",
              borderRadius:18,
              padding:"22px 28px 20px",
              width:600,
              boxShadow:"0 20px 64px rgba(0,0,0,0.30), 0 4px 16px rgba(0,0,0,0.12)",
              border:"1px solid rgba(255,255,255,0.8)"
            }}>

              {/* Card header */}
              <p style={{
                fontWeight:600, fontSize:15,
                color:"#111827", margin:"0 0 20px 0",
                letterSpacing:"-0.1px"
              }}>
                Kenya{" "}
                <span style={{
                  textDecoration:"underline",
                  textDecorationThickness:1.5,
                  textUnderlineOffset:3,
                  textDecorationColor:"#111827"
                }}>at a</span>{" "}
                Glance
              </p>

              {/* 4 stat columns with dividers */}
              <div style={{
                display:"grid",
                gridTemplateColumns:"1fr 1fr 1fr 1fr",
                gap:0,
                paddingBottom:18,
                marginBottom:16,
                borderBottom:"1px solid #f0f0f0"
              }}>
                {glance.map((s, i) => (
                  <div key={i} style={{
                    display:"flex",
                    flexDirection:"column",
                    alignItems:"center",
                    padding:"0 8px",
                    borderRight: i < 3 ? "1px solid #f0f0f0" : "none",
                  }}>
                    <div style={{
                      width:48, height:48,
                      background:s.bg,
                      borderRadius:13,
                      display:"flex",
                      alignItems:"center",
                      justifyContent:"center",
                      fontSize:22,
                      marginBottom:10,
                    }}>
                      {s.icon}
                    </div>
                    <span style={{
                      fontWeight:800, fontSize:22,
                      color:"#0f172a", lineHeight:1,
                      letterSpacing:"-0.5px"
                    }}>
                      {s.val}
                    </span>
                    <span style={{
                      fontSize:11, color:"#9ca3af",
                      marginTop:5, textAlign:"center",
                      lineHeight:1.4, fontWeight:500
                    }}>
                      {s.lbl}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                  <span style={{ fontSize:12.5, color:"#6b7280", fontWeight:500 }}>
                    Development across 47 Counties
                  </span>
                  <span style={{ fontSize:13.5, fontWeight:800, color:"#16a34a" }}>85%</span>
                </div>
                <div style={{
                  height:10, background:"#e5e7eb",
                  borderRadius:99, overflow:"hidden",
                  position:"relative"
                }}>
                  <div style={{
                    position:"absolute", top:0, left:0,
                    height:"100%",
                    background:"linear-gradient(90deg,#15803d,#22c55e)",
                    borderRadius:99,
                    width:`${bar}%`,
                    transition:"width 1.4s cubic-bezier(0.22,1,0.36,1)",
                    boxShadow:"0 0 8px rgba(34,197,94,0.5)"
                  }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 4 FEATURES ══════════ */}
      <section style={{ background:"#fff", borderBottom:"1px solid #e5e7eb", padding:"20px 56px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr" }}>
          {features.map((f, i) => (
            <div key={i} style={{
              display:"flex", alignItems:"flex-start", gap:14,
              padding:"8px 28px 8px 0",
              borderRight: i < 3 ? "1px solid #e5e7eb" : "none",
              marginRight: i < 3 ? 28 : 0
            }}>
              <div style={{
                width:50, height:50, background:f.bg, borderRadius:12,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:24, flexShrink:0
              }}>
                {f.icon}
              </div>
              <div>
                <p style={{ fontWeight:700, fontSize:13.5, color:"#111827", margin:"0 0 4px 0" }}>
                  {f.title}
                </p>
                <p style={{ fontSize:12, color:"#6b7280", lineHeight:1.6, margin:0 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 3-COLUMN MAIN ══════════ */}
      <section style={{ padding:"28px 56px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:22 }}>

          {/* Projects by County */}
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #e5e7eb", padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <span style={{ fontWeight:700, fontSize:14, color:"#111827" }}>Projects by County</span>
              <span style={{ fontSize:12, color:"#16a34a", fontWeight:600, cursor:"pointer" }}>View All</span>
            </div>
            <div style={{ height:265 }}>
              <KenyaMap />
            </div>
          </div>

          {/* Recent Projects */}
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #e5e7eb", padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <span style={{ fontWeight:700, fontSize:14, color:"#111827" }}>Recent Projects</span>
              <span style={{ fontSize:12, color:"#16a34a", fontWeight:600, cursor:"pointer" }}>View All</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {projects.map((p, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <Thumb type={p.type} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontWeight:600, fontSize:13, color:"#111827", margin:"0 0 2px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      {p.name}
                    </p>
                    <p style={{ fontSize:11.5, color:"#9ca3af", margin:"0 0 6px" }}>{p.county}</p>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ flex:1, height:6, background:"#e5e7eb", borderRadius:99, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${p.pct}%`, background:"#16a34a", borderRadius:99 }} />
                      </div>
                      <span style={{ fontSize:11.5, color:"#374151", fontWeight:600, width:28, textAlign:"right" }}>{p.pct}%</span>
                    </div>
                  </div>
                  <span style={{
                    fontSize:11, fontWeight:600, padding:"4px 10px",
                    borderRadius:99, background:p.sbg, color:p.stc, flexShrink:0
                  }}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Development Indicators */}
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #e5e7eb", padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <span style={{ fontWeight:700, fontSize:14, color:"#111827" }}>Development Indicators</span>
              <span style={{ fontSize:12, color:"#16a34a", fontWeight:600, cursor:"pointer" }}>View All</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {indicators.map((ind, i) => (
                <div key={i} style={{ border:"1px solid #e5e7eb", borderRadius:12, padding:"12px 12px 8px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                    <div style={{
                      width:28, height:28, background:ind.bg, borderRadius:8,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:15, flexShrink:0
                    }}>
                      {ind.icon}
                    </div>
                    <span style={{ fontSize:11.5, color:"#6b7280", fontWeight:600, lineHeight:1.3 }}>
                      {ind.title}
                    </span>
                  </div>
                  <p style={{ fontWeight:800, fontSize:28, color:"#111827", margin:"3px 0 1px", lineHeight:1 }}>
                    {ind.val}
                  </p>
                  <p style={{ fontSize:11, color:"#16a34a", margin:"0 0 6px" }}>{ind.chg}</p>
                  <Sparkline color={ind.sc} pts={ind.pts} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER CTA ══════════ */}
      <section style={{ padding:"0 56px 36px" }}>
        <div style={{
          background:"#fff", borderRadius:16,
          border:"1px solid #e5e7eb",
          padding:"18px 28px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
          boxShadow:"0 1px 4px rgba(0,0,0,0.05)"
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <div style={{
              width:46, height:46, background:"#dcfce7", borderRadius:12,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:24
            }}>👥</div>
            <div>
              <p style={{ fontWeight:700, fontSize:14, color:"#111827", margin:"0 0 3px" }}>
                Be part of Kenya's development
              </p>
              <p style={{ fontSize:12, color:"#9ca3af", margin:0 }}>
                Join citizens, leaders and organizations working together for a better Kenya.
              </p>
            </div>
          </div>
          <div style={{ display:"flex", gap:12, flexShrink:0 }}>
            <button style={{
              background:"#16a34a", color:"#fff", border:"none",
              padding:"11px 22px", borderRadius:10, fontSize:13,
              fontWeight:700, cursor:"pointer",
              display:"flex", alignItems:"center", gap:8
            }}>
              🚩 Report an Issue ▾
            </button>
            <button style={{
              background:"#fff", color:"#374151",
              border:"1.5px solid #e5e7eb",
              padding:"11px 22px", borderRadius:10,
              fontSize:13, fontWeight:700, cursor:"pointer",
              display:"flex", alignItems:"center", gap:8
            }}>
              📍 Explore Map
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}