import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════════════
   ROBOBUBA — NFT Mint Page  ·  OP_NET Bitcoin Layer 1
   Aesthetic: Luxury editorial · obsidian + chrome + electric mint
══════════════════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Azeret+Mono:wght@300;400;500;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --ink:#04060C;
  --surface:#080C16;
  --panel:#0C1120;
  --lift:#111827;
  --chrome:rgba(255,255,255,0.06);
  --border:rgba(255,255,255,0.07);
  --border-hi:rgba(100,255,200,0.25);
  --mint:#48FFB0;
  --mint2:#00E887;
  --silver:#C8D4E0;
  --gold:#D4AF72;
  --gold2:#F0CC88;
  --text:#EEF0F4;
  --muted:rgba(238,240,244,0.45);
  --dim:rgba(238,240,244,0.22);
  --serif:'Cormorant Garamond',serif;
  --mono:'Azeret Mono',monospace;
  --r:10px;
}
html,body{
  min-height:100%;background:var(--ink);
  color:var(--text);font-family:var(--mono);
  overflow-x:hidden;
}

/* ── Keyframes ── */
@keyframes drift{
  0%,100%{transform:translateY(0) rotate(-1deg)}
  50%{transform:translateY(-18px) rotate(1deg)}
}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes shimmer{
  0%{background-position:-400% center}
  100%{background-position:400% center}
}
@keyframes glow{
  0%,100%{box-shadow:0 0 30px rgba(72,255,176,.18),0 0 80px rgba(72,255,176,.06)}
  50%{box-shadow:0 0 60px rgba(72,255,176,.38),0 0 160px rgba(72,255,176,.14)}
}
@keyframes fadeUp{
  from{opacity:0;transform:translateY(28px)}
  to{opacity:1;transform:translateY(0)}
}
@keyframes scaleIn{
  from{opacity:0;transform:scale(.88)}
  to{opacity:1;transform:scale(1)}
}
@keyframes bounceIn{
  0%{transform:scale(.1);opacity:0}
  55%{transform:scale(1.08)}
  75%{transform:scale(.97)}
  100%{transform:scale(1);opacity:1}
}
@keyframes progressFill{
  from{width:0}
  to{width:var(--target-w)}
}
@keyframes particleFloat{
  0%{transform:translateY(0) translateX(0) scale(1);opacity:1}
  100%{transform:translateY(-220px) translateX(var(--px)) scale(.4);opacity:0}
}
@keyframes scanline{
  0%{transform:translateY(-100%)}
  100%{transform:translateY(100vh)}
}
@keyframes cardHover{
  0%,100%{transform:perspective(800px) rotateX(0deg) rotateY(0deg)}
}
@keyframes counterUp{
  from{opacity:0;transform:translateY(12px)}
  to{opacity:1;transform:translateY(0)}
}
@keyframes pulse{
  0%,100%{opacity:1}50%{opacity:.5}
}
@keyframes revealLine{
  from{transform:scaleX(0)}
  to{transform:scaleX(1)}
}
@keyframes waveSlideIn{
  0%{transform:translateX(140px) translateY(-10px) scale(.7);opacity:0}
  60%{transform:translateX(-8px) translateY(4px) scale(1.05);opacity:1}
  100%{transform:translateX(0) translateY(0) scale(1);opacity:1}
}
@keyframes waveSlideOut{
  0%{transform:translateX(0) scale(1);opacity:1}
  100%{transform:translateX(140px) scale(.7);opacity:0}
}
@keyframes waveArm{
  0%,100%{transform-origin:bottom left;transform:rotate(-12deg)}
  25%{transform-origin:bottom left;transform:rotate(30deg)}
  55%{transform-origin:bottom left;transform:rotate(-8deg)}
  80%{transform-origin:bottom left;transform:rotate(24deg)}
}
@keyframes waveBob{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-7px)}
}
@keyframes bubblePop{
  0%{transform:scale(0) translateY(4px);opacity:0}
  65%{transform:scale(1.12) translateY(-2px);opacity:1}
  100%{transform:scale(1) translateY(0);opacity:1}
}
@keyframes danceOverlayIn{
  from{opacity:0}to{opacity:1}
}
@keyframes danceOverlayOut{
  from{opacity:1}to{opacity:0}
}
@keyframes danceBody{
  0%,100%{transform:translateY(0) rotate(0deg) scaleX(1)}
  15%{transform:translateY(-22px) rotate(-6deg) scaleX(.97)}
  30%{transform:translateY(-6px) rotate(4deg) scaleX(1.03)}
  45%{transform:translateY(-26px) rotate(-4deg) scaleX(.96)}
  60%{transform:translateY(-8px) rotate(6deg) scaleX(1.04)}
  75%{transform:translateY(-20px) rotate(-5deg) scaleX(.98)}
  90%{transform:translateY(-4px) rotate(3deg) scaleX(1.02)}
}
@keyframes danceLeftArm{
  0%,100%{transform-origin:top right;transform:rotate(10deg)}
  20%{transform-origin:top right;transform:rotate(-55deg)}
  50%{transform-origin:top right;transform:rotate(30deg)}
  70%{transform-origin:top right;transform:rotate(-45deg)}
  90%{transform-origin:top right;transform:rotate(20deg)}
}
@keyframes danceRightArm{
  0%,100%{transform-origin:top left;transform:rotate(-10deg)}
  20%{transform-origin:top left;transform:rotate(55deg)}
  50%{transform-origin:top left;transform:rotate(-30deg)}
  70%{transform-origin:top left;transform:rotate(45deg)}
  90%{transform-origin:top left;transform:rotate(-20deg)}
}
@keyframes danceLeftLeg{
  0%,100%{transform-origin:top center;transform:rotate(0deg)}
  25%{transform-origin:top center;transform:rotate(28deg)}
  60%{transform-origin:top center;transform:rotate(-12deg)}
  80%{transform-origin:top center;transform:rotate(20deg)}
}
@keyframes danceRightLeg{
  0%,100%{transform-origin:top center;transform:rotate(0deg)}
  25%{transform-origin:top center;transform:rotate(-28deg)}
  60%{transform-origin:top center;transform:rotate(12deg)}
  80%{transform-origin:top center;transform:rotate(-20deg)}
}
@keyframes danceHead{
  0%,100%{transform:rotate(0deg)}
  20%{transform:rotate(-8deg)}
  40%{transform:rotate(8deg)}
  60%{transform:rotate(-6deg)}
  80%{transform:rotate(6deg)}
}
@keyframes eyeBlink{
  0%,90%,100%{transform:scaleY(1)}
  95%{transform:scaleY(.1)}
}
@keyframes danceGlow{
  0%,100%{filter:drop-shadow(0 0 12px rgba(72,255,176,.5)) drop-shadow(0 0 30px rgba(72,255,176,.2))}
  33%{filter:drop-shadow(0 0 18px rgba(240,204,136,.6)) drop-shadow(0 0 40px rgba(240,204,136,.25))}
  66%{filter:drop-shadow(0 0 16px rgba(192,132,252,.5)) drop-shadow(0 0 35px rgba(192,132,252,.2))}
}
@keyframes noteFloat1{
  0%{transform:translate(0,0) rotate(-10deg) scale(1);opacity:1}
  100%{transform:translate(-40px,-80px) rotate(-30deg) scale(.5);opacity:0}
}
@keyframes noteFloat2{
  0%{transform:translate(0,0) rotate(10deg) scale(1);opacity:1}
  100%{transform:translate(50px,-90px) rotate(25deg) scale(.4);opacity:0}
}
@keyframes noteFloat3{
  0%{transform:translate(0,0) rotate(-5deg) scale(1);opacity:1}
  100%{transform:translate(-20px,-100px) rotate(-20deg) scale(.3);opacity:0}
}
@keyframes stageGlow{
  0%,100%{opacity:.5}50%{opacity:1}
}
@keyframes spotlightPulse{
  0%,100%{opacity:.35}50%{opacity:.65}
}
@keyframes danceFadeIn{
  from{opacity:0;transform:scale(.6) translateY(30px)}
  to{opacity:1;transform:scale(1) translateY(0)}
}
@keyframes danceFadeOut{
  from{opacity:1;transform:scale(1) translateY(0)}
  to{opacity:0;transform:scale(.8) translateY(-20px)}
}
@keyframes progressBar{
  from{width:0%}to{width:100%}
}
@keyframes musicNote{
  0%{opacity:0;transform:translateY(0) scale(.5)}
  20%{opacity:1;transform:translateY(-15px) scale(1)}
  80%{opacity:.8;transform:translateY(-55px) scale(.8)}
  100%{opacity:0;transform:translateY(-80px) scale(.3)}
}

.mint-btn{
  position:relative;cursor:pointer;border:none;outline:none;
  padding:20px 64px;
  font-family:var(--mono);font-size:13px;font-weight:700;
  letter-spacing:.25em;text-transform:uppercase;
  color:var(--ink);border-radius:4px;
  background:linear-gradient(105deg,var(--mint),var(--gold2),var(--mint2),var(--mint));
  background-size:300% auto;
  animation:shimmer 4s linear infinite,glow 2.8s ease-in-out infinite;
  transition:transform .18s,opacity .18s;
  user-select:none;overflow:hidden;
}
.mint-btn::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.28) 50%,transparent 60%);
  transform:translateX(-100%);transition:transform .6s;
}
.mint-btn:hover{transform:translateY(-3px) scale(1.02)}
.mint-btn:hover::before{transform:translateX(100%)}
.mint-btn:active{transform:translateY(0) scale(.98)}
.mint-btn:disabled{opacity:.4;cursor:not-allowed;animation:none;background:var(--lift)}

.wallet-btn{
  cursor:pointer;border:1px solid #E07000;
  padding:11px 24px;background:#FF8C00;
  color:#000000;font-family:var(--mono);font-size:11px;
  font-weight:700;letter-spacing:.18em;text-transform:uppercase;
  border-radius:4px;transition:all .2s;outline:none;
}
.wallet-btn:hover{background:#FFA030;border-color:#FFA030;box-shadow:0 0 20px rgba(255,140,0,.4)}

.backdrop{
  position:fixed;inset:0;z-index:300;
  background:rgba(0,0,0,.9);backdrop-filter:blur(20px);
  display:flex;align-items:center;justify-content:center;padding:24px;
  animation:scaleIn .22s ease;
}
.modal{
  background:var(--panel);
  border:1px solid rgba(72,255,176,.2);
  border-top:1.5px solid var(--mint);
  border-radius:12px;padding:52px 44px;
  width:100%;max-width:520px;
  position:relative;text-align:center;
  animation:bounceIn .45s cubic-bezier(.34,1.56,.64,1);
}
`;

/* ─── ROBOBUBA SVG PREVIEW ──────────────────────────────────────── */
function RobobubaPreview({ tokenId, animated = false }) {
  const seed = tokenId || 42;
  const hue1 = (seed * 137) % 360;
  const hue2 = (seed * 97 + 120) % 360;
  const eyeColor = `hsl(${(seed * 53) % 360},90%,65%)`;
  const bodyColor = `hsl(${hue1},40%,22%)`;
  const accentColor = `hsl(${hue2},85%,58%)`;

  return (
    <svg viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", borderRadius: 8 }}>
      <defs>
        <radialGradient id={`bg${seed}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={`hsl(${hue1},30%,14%)`} />
          <stop offset="100%" stopColor="#040608" />
        </radialGradient>
        <filter id={`glow${seed}`}>
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id={`chrome${seed}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8899AA"/>
          <stop offset="50%" stopColor="#CCDDEE"/>
          <stop offset="100%" stopColor="#667788"/>
        </linearGradient>
        <pattern id={`grid${seed}`} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0L0 0 0 14" fill="none" stroke={`hsla(${hue2},60%,50%,.12)`} strokeWidth=".8"/>
        </pattern>
      </defs>

      {/* Background */}
      <rect width="280" height="280" fill={`url(#bg${seed})`}/>
      <rect width="280" height="280" fill={`url(#grid${seed})`}/>

      {/* Glow orb behind */}
      <circle cx="140" cy="148" r="80" fill={accentColor} opacity=".06" filter={`url(#glow${seed})`}/>

      {/* Body */}
      <rect x="78" y="130" width="124" height="100" rx="16" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.5"/>
      {/* Body panel lines */}
      <line x1="78" y1="162" x2="202" y2="162" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
      <line x1="78" y1="192" x2="202" y2="192" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>

      {/* Chest screen */}
      <rect x="104" y="140" width="72" height="40" rx="6" fill="#04080F" stroke={accentColor} strokeWidth="1" opacity=".9"/>
      <text x="140" y="162" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">
        #{String(tokenId || "???").padStart(3,"0")}
      </text>
      <text x="140" y="173" textAnchor="middle" fill="rgba(255,255,255,.3)" fontSize="7" fontFamily="monospace">
        ROBOBUBA
      </text>

      {/* Belly buttons */}
      {[112, 128, 144, 160, 176].map((x, i) => (
        <circle key={i} cx={x} cy="200" r="4" fill={i === 2 ? accentColor : "rgba(255,255,255,.12)"}
          filter={i === 2 ? `url(#glow${seed})` : undefined} />
      ))}

      {/* Arms */}
      <rect x="44" y="138" width="28" height="64" rx="10" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>
      <rect x="208" y="138" width="28" height="64" rx="10" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>
      {/* Hand grips */}
      <rect x="47" y="194" width="22" height="12" rx="4" fill="rgba(255,255,255,.08)"/>
      <rect x="211" y="194" width="22" height="12" rx="4" fill="rgba(255,255,255,.08)"/>

      {/* Legs */}
      <rect x="98" y="228" width="32" height="40" rx="8" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>
      <rect x="150" y="228" width="32" height="40" rx="8" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>
      {/* Feet */}
      <rect x="92" y="258" width="44" height="14" rx="6" fill="rgba(255,255,255,.08)"/>
      <rect x="144" y="258" width="44" height="14" rx="6" fill="rgba(255,255,255,.08)"/>

      {/* Head */}
      <rect x="86" y="60" width="108" height="80" rx="18" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.5"/>

      {/* Antenna */}
      <line x1="140" y1="60" x2="140" y2="34" stroke={`url(#chrome${seed})`} strokeWidth="2.5"/>
      <circle cx="140" cy="28" r="8" fill={accentColor} filter={`url(#glow${seed})`}/>
      <circle cx="140" cy="28" r="4" fill="white" opacity=".9"/>

      {/* Ears */}
      <rect x="72" y="80" width="14" height="28" rx="5" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>
      <rect x="194" y="80" width="14" height="28" rx="5" fill={bodyColor} stroke={`url(#chrome${seed})`} strokeWidth="1.2"/>

      {/* Eyes */}
      <rect x="100" y="78" width="30" height="24" rx="8" fill="#04080F" stroke={eyeColor} strokeWidth="1.5"/>
      <rect x="150" y="78" width="30" height="24" rx="8" fill="#04080F" stroke={eyeColor} strokeWidth="1.5"/>
      {/* Eye shine */}
      <circle cx="115" cy="90" r="8" fill={eyeColor} filter={`url(#glow${seed})`} opacity=".9"/>
      <circle cx="165" cy="90" r="8" fill={eyeColor} filter={`url(#glow${seed})`} opacity=".9"/>
      <circle cx="118" cy="87" r="3" fill="white" opacity=".8"/>
      <circle cx="168" cy="87" r="3" fill="white" opacity=".8"/>

      {/* Mouth / grill */}
      <rect x="106" y="116" width="68" height="14" rx="4" fill="#04080F" stroke="rgba(255,255,255,.1)" strokeWidth="1"/>
      {[0,1,2,3,4,5].map(i => (
        <rect key={i} x={110 + i * 10} y="119" width="6" height="8" rx="1.5"
          fill={i % 2 === 0 ? accentColor : "rgba(255,255,255,.15)"} opacity=".8"/>
      ))}

      {/* Head bolts */}
      <circle cx="96" cy="72" r="4" fill="rgba(255,255,255,.12)" stroke={`url(#chrome${seed})`} strokeWidth="1"/>
      <circle cx="184" cy="72" r="4" fill="rgba(255,255,255,.12)" stroke={`url(#chrome${seed})`} strokeWidth="1"/>

      {/* Animated scan line */}
      {animated && (
        <rect x="86" y="60" width="108" height="3" fill={accentColor} opacity=".4"
          style={{ animation: "scanline 2.4s linear infinite" }}/>
      )}
    </svg>
  );
}

/* ─── PARTICLE BURST ─────────────────────────────────────────────── */
function ParticleBurst({ active }) {
  const [parts, setParts] = useState([]);
  useEffect(() => {
    if (!active) return;
    setParts(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: `${(Math.random() - .5) * 260}px`,
      color: ["#48FFB0","#D4AF72","#F0CC88","#00E887","#FFFFFF"][i % 5],
      size: 4 + Math.random() * 8,
      delay: Math.random() * .4,
    })));
  }, [active]);
  if (!active && !parts.length) return null;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 400, overflow: "hidden" }}>
      {parts.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: "50%", top: "40%",
          width: p.size, height: p.size,
          borderRadius: "50%",
          background: p.color,
          "--px": p.x,
          animation: `particleFloat 1.6s ${p.delay}s ease-out forwards`,
        }}/>
      ))}
    </div>
  );
}

/* ─── SUCCESS MODAL ──────────────────────────────────────────────── */
function SuccessModal({ tokenId, onClose }) {
  return (
    <div className="backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button onClick={onClose} style={{
          position: "absolute", top: 18, right: 22,
          background: "none", border: "none",
          color: "var(--muted)", fontSize: 22, cursor: "pointer",
        }}>✕</button>

        {/* NFT preview in modal */}
        <div style={{
          width: 140, height: 140, margin: "0 auto 28px",
          borderRadius: 12, overflow: "hidden",
          border: "1px solid rgba(72,255,176,.3)",
          boxShadow: "0 0 40px rgba(72,255,176,.18)",
          animation: "bounceIn .5s .1s ease both",
        }}>
          <RobobubaPreview tokenId={tokenId} animated />
        </div>

        <div style={{
          fontSize: 11, letterSpacing: ".3em", color: "var(--mint)",
          marginBottom: 10, animation: "fadeUp .4s .2s ease both", opacity: 0,
        }}>✦ MINT SUCCESSFUL ✦</div>

        <h2 style={{
          fontFamily: "var(--serif)", fontSize: 38, fontWeight: 300,
          color: "var(--text)", letterSpacing: ".02em",
          marginBottom: 8, animation: "fadeUp .4s .3s ease both", opacity: 0,
          fontStyle: "italic",
        }}>
          Robobuba #{String(tokenId).padStart(3, "0")}
        </h2>
        <p style={{
          fontSize: 12, color: "var(--muted)", marginBottom: 32,
          animation: "fadeUp .4s .4s ease both", opacity: 0,
          lineHeight: 1.7,
        }}>
          Your NFT has been minted on Bitcoin Layer 1 via OP_NET.<br/>
          Welcome to the Robobuba family.
        </p>

        {/* Details */}
        <div style={{
          background: "rgba(72,255,176,.04)", border: "1px solid rgba(72,255,176,.12)",
          borderRadius: 8, padding: "20px 24px", marginBottom: 32, textAlign: "left",
          animation: "fadeUp .4s .45s ease both", opacity: 0,
        }}>
          {[
            ["Token ID", `#${String(tokenId).padStart(3, "0")}`],
            ["Collection", "Robobuba"],
            ["Network", "Bitcoin (OP_NET)"],
            ["Standard", "ORC-721"],
            ["Rarity", ["Common","Uncommon","Rare","Epic","Legendary"][tokenId % 5]],
          ].map(([k, v]) => (
            <div key={k} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,.05)",
            }}>
              <span style={{ fontSize: 11, color: "var(--dim)", letterSpacing: ".1em" }}>{k}</span>
              <span style={{ fontSize: 12, color: tokenId % 5 === 4 && k === "Rarity" ? "var(--gold2)" : "var(--text)", fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>

        <button className="mint-btn" onClick={onClose}
          style={{ animation: "fadeUp .4s .55s ease both", opacity: 0 }}>
          VIEW COLLECTION
        </button>
      </div>
    </div>
  );
}

/* ─── DANCING ROBOBUBA ───────────────────────────────────────────── */
function DancingRobobuba({ phase }) {
  // phase: 'in' | 'out' | null
  if (!phase) return null;

  const notes = ["♪","♫","♩","♬","♭"];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      background: "rgba(4,6,12,.92)",
      backdropFilter: "blur(18px)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      animation: phase === "in" ? "danceOverlayIn .4s ease forwards"
                                : "danceOverlayOut .5s ease forwards",
    }}>

      {/* Spotlight */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 400, height: 500,
        background: "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(72,255,176,.12) 0%, transparent 70%)",
        animation: "spotlightPulse 1.2s ease-in-out infinite",
        pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 300, height: 400,
        background: "radial-gradient(ellipse 40% 60% at 50% 0%, rgba(240,204,136,.07) 0%, transparent 70%)",
        animation: "spotlightPulse 1.2s .3s ease-in-out infinite",
        pointerEvents: "none",
      }}/>

      {/* Floating music notes */}
      {notes.map((n, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${38 + i * 6}%`,
          top: `${30 + (i % 3) * 8}%`,
          fontSize: 22 + (i % 3) * 6,
          color: ["#48FFB0","#F0CC88","#C084FC","#60A5FA","#48FFB0"][i],
          opacity: 0,
          animation: `musicNote 1.8s ${i * 0.38}s ease-out infinite`,
          pointerEvents: "none",
          userSelect: "none",
        }}>{n}</div>
      ))}

      {/* Main content */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 24,
        animation: phase === "in" ? "danceFadeIn .5s .1s cubic-bezier(.34,1.4,.64,1) both"
                                  : "danceFadeOut .4s ease forwards",
      }}>

        {/* Stage ring */}
        <div style={{
          position: "relative", display: "flex",
          alignItems: "center", justifyContent: "center",
        }}>
          {/* Outer glow rings */}
          {[180, 220, 260].map((s, i) => (
            <div key={i} style={{
              position: "absolute",
              width: s, height: s, borderRadius: "50%",
              border: `1px solid rgba(72,255,176,${.18 - i * .05})`,
              animation: `stageGlow ${1.4 + i * .3}s ${i * .2}s ease-in-out infinite`,
            }}/>
          ))}

          {/* Dancing Robot SVG */}
          <div style={{
            animation: "danceGlow 1.8s ease-in-out infinite",
          }}>
            <svg viewBox="0 0 200 240" width="200" height="240" xmlns="http://www.w3.org/2000/svg"
              style={{ overflow: "visible" }}>
              <defs>
                <linearGradient id="dbody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1A2640"/>
                  <stop offset="100%" stopColor="#0C1624"/>
                </linearGradient>
                <linearGradient id="dchrome" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6A8090"/>
                  <stop offset="50%" stopColor="#B0C8D8"/>
                  <stop offset="100%" stopColor="#4A6070"/>
                </linearGradient>
                <filter id="dglow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="dglow2" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="5" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* Whole robot bounces */}
              <g style={{ animation: "danceBody .7s ease-in-out infinite" }}>

                {/* LEFT ARM — swings */}
                <g style={{ animation: "danceLeftArm .7s ease-in-out infinite" }}>
                  <rect x="36" y="108" width="22" height="52" rx="9"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>
                  <rect x="38" y="150" width="18" height="11" rx="5" fill="rgba(255,255,255,.08)"/>
                  <circle cx="47" cy="115" r="5" fill="rgba(72,255,176,.15)" stroke="#48FFB0" strokeWidth=".8"/>
                </g>

                {/* RIGHT ARM — swings opposite */}
                <g style={{ animation: "danceRightArm .7s ease-in-out infinite" }}>
                  <rect x="142" y="108" width="22" height="52" rx="9"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>
                  <rect x="144" y="150" width="18" height="11" rx="5" fill="rgba(255,255,255,.08)"/>
                  <circle cx="153" cy="115" r="5" fill="rgba(240,204,136,.15)" stroke="#F0CC88" strokeWidth=".8"/>
                </g>

                {/* BODY */}
                <rect x="58" y="110" width="84" height="72" rx="12"
                  fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>

                {/* Body accent lines */}
                <line x1="58" y1="140" x2="142" y2="140" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
                <line x1="58" y1="162" x2="142" y2="162" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>

                {/* Chest screen — shows EQ bars */}
                <rect x="72" y="120" width="56" height="32" rx="6"
                  fill="#04080F" stroke="#48FFB0" strokeWidth=".8" opacity=".95"/>
                {/* Animated EQ bars */}
                {[0,1,2,3,4,5,6].map(i => (
                  <rect key={i}
                    x={75 + i * 7} y={136} width="4"
                    height={4 + (i % 3) * 6}
                    rx="1"
                    fill={i % 2 === 0 ? "#48FFB0" : "#F0CC88"}
                    opacity=".9"
                    filter="url(#dglow)"
                    style={{
                      transformOrigin: `${77 + i * 7}px 152px`,
                      animation: `danceBody ${.4 + i * .07}s ${i * .05}s ease-in-out infinite`,
                    }}
                  />
                ))}
                {/* Screen label */}
                <text x="100" y="120" textAnchor="middle" fill="rgba(72,255,176,.5)"
                  fontSize="7" fontFamily="monospace">♪ MINTING ♪</text>

                {/* Belly buttons */}
                {[74,88,100,112,126].map((x, i) => (
                  <circle key={i} cx={x} cy="176" r="4"
                    fill={i === 2 ? "#48FFB0" : i === 1 || i === 3 ? "#F0CC88" : "rgba(255,255,255,.12)"}
                    filter={i < 3 ? "url(#dglow)" : undefined}
                    style={{ animation: `pulse ${.5 + i * .1}s ${i * .12}s ease-in-out infinite` }}
                  />
                ))}

                {/* LEFT LEG */}
                <g style={{ animation: "danceLeftLeg .7s ease-in-out infinite" }}>
                  <rect x="68" y="180" width="28" height="42" rx="9"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>
                  <rect x="62" y="212" width="40" height="12" rx="6"
                    fill="rgba(255,255,255,.07)"/>
                </g>

                {/* RIGHT LEG */}
                <g style={{ animation: "danceRightLeg .7s ease-in-out infinite" }}>
                  <rect x="104" y="180" width="28" height="42" rx="9"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>
                  <rect x="98" y="212" width="40" height="12" rx="6"
                    fill="rgba(255,255,255,.07)"/>
                </g>

                {/* HEAD — nods */}
                <g style={{ animation: "danceHead .9s ease-in-out infinite", transformOrigin: "100px 100px" }}>
                  {/* Antenna */}
                  <line x1="100" y1="52" x2="100" y2="30"
                    stroke="url(#dchrome)" strokeWidth="2.5"/>
                  <circle cx="100" cy="22" r="9"
                    fill="#48FFB0" filter="url(#dglow2)"
                    style={{ animation: "pulse .7s ease-in-out infinite" }}/>
                  <circle cx="100" cy="22" r="4.5" fill="white" opacity=".9"/>

                  {/* Head */}
                  <rect x="58" y="52" width="84" height="60" rx="14"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.5"/>

                  {/* Ear bolts */}
                  <rect x="44" y="66" width="14" height="24" rx="5"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.2"/>
                  <rect x="142" y="66" width="14" height="24" rx="5"
                    fill="url(#dbody)" stroke="url(#dchrome)" strokeWidth="1.2"/>

                  {/* Eyes */}
                  <rect x="66" y="62" width="24" height="18" rx="7"
                    fill="#04080F" stroke="#48FFB0" strokeWidth="1.2"/>
                  <rect x="110" y="62" width="24" height="18" rx="7"
                    fill="#04080F" stroke="#48FFB0" strokeWidth="1.2"/>

                  {/* Happy glowing eyes */}
                  <g style={{ animation: "eyeBlink 2.5s ease-in-out infinite" }}>
                    <path d="M68 78 Q78 66 90 78"
                      fill="none" stroke="#48FFB0" strokeWidth="2.5"
                      strokeLinecap="round" filter="url(#dglow)"/>
                    <path d="M112 78 Q122 66 134 78"
                      fill="none" stroke="#48FFB0" strokeWidth="2.5"
                      strokeLinecap="round" filter="url(#dglow)"/>
                  </g>
                  {/* Eye sparkles */}
                  <circle cx="88" cy="68" r="3" fill="white" opacity=".7"/>
                  <circle cx="132" cy="68" r="3" fill="white" opacity=".7"/>

                  {/* Big smile / mouth grill */}
                  <rect x="72" y="90" width="56" height="14" rx="5"
                    fill="#04080F" stroke="rgba(255,255,255,.1)" strokeWidth=".8"/>
                  {/* Smile arc */}
                  <path d="M76 97 Q100 108 124 97"
                    fill="none" stroke="#48FFB0" strokeWidth="2.2"
                    strokeLinecap="round" filter="url(#dglow)"/>

                  {/* Head corner bolts */}
                  <circle cx="66" cy="58" r="3.5" fill="rgba(255,255,255,.1)" stroke="url(#dchrome)" strokeWidth=".8"/>
                  <circle cx="134" cy="58" r="3.5" fill="rgba(255,255,255,.1)" stroke="url(#dchrome)" strokeWidth=".8"/>
                </g>

              </g>{/* end danceBody */}

              {/* Floor shadow */}
              <ellipse cx="100" cy="232" rx="52" ry="7"
                fill="rgba(72,255,176,.12)"
                style={{ animation: "stageGlow 1s ease-in-out infinite" }}/>
            </svg>
          </div>
        </div>

        {/* Label */}
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic", fontWeight: 300,
            fontSize: 32, color: "var(--text)",
            letterSpacing: ".04em", marginBottom: 6,
          }}>
            Minting your Robobuba…
          </div>
          <div style={{
            fontSize: 11, color: "var(--mint)",
            letterSpacing: ".2em", marginBottom: 20,
          }}>
            CONFIRMING ON BITCOIN · OP_NET
          </div>

          {/* Progress bar */}
          <div style={{
            width: 280, height: 3, background: "rgba(255,255,255,.08)",
            borderRadius: 99, margin: "0 auto", overflow: "hidden",
          }}>
            <div style={{
              height: "100%", borderRadius: 99,
              background: "linear-gradient(90deg, var(--mint2), var(--mint))",
              boxShadow: "0 0 10px rgba(72,255,176,.5)",
              animation: "progressBar 4.5s linear forwards",
            }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── WAVING ROBOBUBA GREETING ───────────────────────────────────── */
function WavingRobobuba({ visible }) {
  const [phase, setPhase] = useState("hidden"); // hidden | in | out

  useEffect(() => {
    if (visible) {
      setPhase("in");
      const t = setTimeout(() => setPhase("out"), 5000);
      return () => clearTimeout(t);
    }
  }, [visible]);

  if (phase === "hidden") return null;

  return (
    <div style={{
      position: "fixed", top: 80, right: 28, zIndex: 500,
      display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8,
      animation: phase === "in" ? "waveSlideIn .6s cubic-bezier(.34,1.56,.64,1) forwards"
                                : "waveSlideOut .5s ease-in forwards",
    }}>
      {/* Robot */}
      <div style={{ animation: "waveBob 1.2s ease-in-out infinite" }}>
        <svg viewBox="0 0 120 140" width="110" height="130" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="wbg" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#141C2E"/>
              <stop offset="100%" stopColor="#080C16"/>
            </radialGradient>
            <linearGradient id="wchrome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7A8FA0"/>
              <stop offset="50%" stopColor="#C0D0E0"/>
              <stop offset="100%" stopColor="#5A6F80"/>
            </linearGradient>
            <filter id="wglow">
              <feGaussianBlur stdDeviation="2.5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Background circle */}
          <circle cx="60" cy="80" r="55" fill="url(#wbg)" opacity=".9"/>
          <circle cx="60" cy="80" r="55" fill="none" stroke="rgba(72,255,176,.2)" strokeWidth="1"/>

          {/* Body */}
          <rect x="34" y="72" width="52" height="44" rx="8" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1.2"/>
          {/* Chest panel */}
          <rect x="44" y="80" width="32" height="18" rx="4" fill="#04080F" stroke="#48FFB0" strokeWidth=".8" opacity=".9"/>
          <text x="60" y="91" textAnchor="middle" fill="#48FFB0" fontSize="6" fontFamily="monospace" fontWeight="bold">HELLO!</text>
          {/* Belly dots */}
          {[48,56,64,72].map((x,i) => (
            <circle key={i} cx={x} cy="106" r="2.5"
              fill={i===1?"#48FFB0":i===2?"#F0CC88":"rgba(255,255,255,.15)"}
              filter={i<2?"url(#wglow)":undefined}/>
          ))}

          {/* LEFT arm — static */}
          <rect x="16" y="76" width="14" height="30" rx="6" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>
          <rect x="17" y="98" width="12" height="7" rx="3" fill="rgba(255,255,255,.07)"/>

          {/* RIGHT arm — waving! */}
          <g style={{ transformOrigin: "90px 82px", animation: "waveArm 1s ease-in-out infinite" }}>
            <rect x="90" y="76" width="14" height="30" rx="6" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>
            <rect x="91" y="98" width="12" height="7" rx="3" fill="rgba(255,255,255,.07)"/>
            {/* Hand fingers hint */}
            <rect x="90" y="104" width="5" height="9" rx="2.5" fill="#0E1624" stroke="url(#wchrome)" strokeWidth=".8"/>
            <rect x="97" y="103" width="5" height="9" rx="2.5" fill="#0E1624" stroke="url(#wchrome)" strokeWidth=".8"/>
          </g>

          {/* Legs */}
          <rect x="40" y="114" width="14" height="20" rx="5" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>
          <rect x="66" y="114" width="14" height="20" rx="5" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>
          {/* Feet */}
          <rect x="36" y="126" width="22" height="7" rx="3.5" fill="rgba(255,255,255,.07)"/>
          <rect x="62" y="126" width="22" height="7" rx="3.5" fill="rgba(255,255,255,.07)"/>

          {/* Head */}
          <rect x="36" y="30" width="48" height="46" rx="10" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1.2"/>

          {/* Antenna */}
          <line x1="60" y1="30" x2="60" y2="16" stroke="url(#wchrome)" strokeWidth="2"/>
          <circle cx="60" cy="12" r="5" fill="#48FFB0" filter="url(#wglow)"/>
          <circle cx="60" cy="12" r="2.5" fill="white" opacity=".9"/>

          {/* Ears */}
          <rect x="28" y="40" width="8" height="14" rx="3" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>
          <rect x="84" y="40" width="8" height="14" rx="3" fill="#0E1624" stroke="url(#wchrome)" strokeWidth="1"/>

          {/* Eyes — happy/squint */}
          <rect x="42" y="38" width="14" height="11" rx="5" fill="#04080F" stroke="#48FFB0" strokeWidth="1"/>
          <rect x="64" y="38" width="14" height="11" rx="5" fill="#04080F" stroke="#48FFB0" strokeWidth="1"/>
          {/* Happy curved eyes */}
          <path d="M44 46 Q49 40 56 46" fill="none" stroke="#48FFB0" strokeWidth="2" strokeLinecap="round" filter="url(#wglow)"/>
          <path d="M66 46 Q71 40 78 46" fill="none" stroke="#48FFB0" strokeWidth="2" strokeLinecap="round" filter="url(#wglow)"/>

          {/* Smile */}
          <rect x="46" y="58" width="28" height="8" rx="3" fill="#04080F" stroke="rgba(255,255,255,.1)" strokeWidth=".8"/>
          <path d="M49 62 Q60 68 71 62" fill="none" stroke="#48FFB0" strokeWidth="1.8" strokeLinecap="round" filter="url(#wglow)"/>

          {/* Head bolts */}
          <circle cx="42" cy="34" r="2.5" fill="rgba(255,255,255,.1)" stroke="url(#wchrome)" strokeWidth=".8"/>
          <circle cx="78" cy="34" r="2.5" fill="rgba(255,255,255,.1)" stroke="url(#wchrome)" strokeWidth=".8"/>
        </svg>
      </div>

      {/* Speech bubble — below the robot, pointing up */}
      <div style={{
        background: "var(--panel)",
        border: "1px solid rgba(72,255,176,.35)",
        borderRadius: "4px 14px 14px 14px",
        padding: "10px 16px",
        fontSize: 13,
        color: "var(--text)",
        fontFamily: "var(--mono)",
        whiteSpace: "nowrap",
        boxShadow: "0 8px 32px rgba(0,0,0,.5), 0 0 20px rgba(72,255,176,.1)",
        animation: "bubblePop .4s .35s cubic-bezier(.34,1.56,.64,1) both",
        opacity: 0,
      }}>
        OPWallet connected! <span style={{ color: "var(--mint)" }}>✓</span>
      </div>
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────────────── */
const TOTAL = 100;
const MINT_PRICE = 0.00042; // BTC

export default function App() {
  const [minted, setMinted] = useState(37);
  const [connected, setConnected] = useState(false);
  const [wallet, setWallet] = useState(null);
  const [minting, setMinting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [burst, setBurst] = useState(false);
  const [showWave, setShowWave] = useState(false);
  const [dancePhase, setDancePhase] = useState(null); // null | 'in' | 'out'
  const [quantity, setQuantity] = useState(1);
  const [previewId, setPreviewId] = useState(38);
  const progressRef = useRef(null);

  const pct = Math.round((minted / TOTAL) * 100);
  const remaining = TOTAL - minted;

  // Animate progress bar fill
  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.setProperty("--target-w", `${pct}%`);
    }
  }, [pct]);

  // Rotate preview card every 3s
  useEffect(() => {
    const iv = setInterval(() => setPreviewId(id => (id % TOTAL) + 1), 3000);
    return () => clearInterval(iv);
  }, []);

  const connectWallet = async () => {
    // Production: const opWallet = window.opnet?.wallet; await opWallet.connect();
    await new Promise(r => setTimeout(r, 800));
    setWallet("bc1q" + Math.random().toString(36).slice(2, 8) + "…op");
    setConnected(true);
    setShowWave(true);
    setTimeout(() => setShowWave(false), 5500);
  };

  const handleMint = async () => {
    if (!connected) { await connectWallet(); return; }
    if (minting || remaining < quantity) return;
    setMinting(true);

    // Show dancing robot immediately
    setDancePhase("in");

    // Production OP_NET call:
    // const provider = new JSONRpcProvider("https://regtest.opnet.org");
    // const signer = Wallet.fromPhrase(mnemonic, provider);
    // const contract = getContract(ROBOBUBA_CONTRACT_ADDR, ORC721_ABI, provider, signer);
    // for (let i = 0; i < quantity; i++) {
    //   const tx = await contract.mint({ value: BigInt(Math.round(MINT_PRICE * 1e8)) });
    //   await provider.waitForTransaction(tx.txid, 1);
    // }

    // Simulate mint tx time
    await new Promise(r => setTimeout(r, 2200));
    const newId = minted + 1;
    setMinted(m => m + quantity);
    setMinting(false);
    setBurst(true);
    setTimeout(() => setBurst(false), 200);

    // Dance for 5 seconds total (already 2.2s elapsed), then fade out and show success
    const remaining5s = Math.max(5000 - 2200, 0);
    await new Promise(r => setTimeout(r, remaining5s));

    // Fade out dance
    setDancePhase("out");
    await new Promise(r => setTimeout(r, 500));
    setDancePhase(null);

    // Show success card
    setSuccess(newId);
  };

  const rarityFor = (id) => {
    const r = id % 20;
    if (r === 0) return { label: "LEGENDARY", color: "#F0CC88" };
    if (r < 3)  return { label: "EPIC",       color: "#C084FC" };
    if (r < 7)  return { label: "RARE",       color: "#60A5FA" };
    if (r < 12) return { label: "UNCOMMON",   color: "#48FFB0" };
    return           { label: "COMMON",      color: "var(--muted)" };
  };

  return (
    <>
      <style>{CSS}</style>
      <ParticleBurst active={burst} />
      <WavingRobobuba visible={showWave} />
      <DancingRobobuba phase={dancePhase} />

      {/* Deep space background */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 20% 30%, rgba(72,255,176,.04) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 70%, rgba(212,175,114,.04) 0%, transparent 60%)",
        }}/>
        {/* Subtle noise grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}/>
        {/* Stars */}
        {Array.from({ length: 60 }, (_, i) => (
          <div key={i} style={{
            position: "absolute",
            left: `${(i * 1637) % 100}%`,
            top: `${(i * 1193) % 100}%`,
            width: i % 7 === 0 ? 2 : 1,
            height: i % 7 === 0 ? 2 : 1,
            background: "white",
            borderRadius: "50%",
            opacity: .1 + (i % 5) * .08,
            animation: `pulse ${2 + (i % 4)}s ${(i % 3) * .7}s ease-in-out infinite`,
          }}/>
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>

        {/* ── NAV ── */}
        <nav style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "22px 40px",
          borderBottom: "1px solid var(--border)",
          backdropFilter: "blur(12px)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, overflow: "hidden",
              border: "1px solid rgba(72,255,176,.25)",
            }}>
              <RobobubaPreview tokenId={1} />
            </div>
            <span style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 300, letterSpacing: ".06em", fontStyle: "italic" }}>
              Robobuba
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {["Collection", "Traits", "Roadmap"].map(l => (
              <a key={l} href="#" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".12em", textDecoration: "none", textTransform: "uppercase", transition: "color .2s" }}
                onMouseEnter={e => e.target.style.color = "var(--text)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}>{l}</a>
            ))}
            <button className="wallet-btn" onClick={connectWallet}>
              {connected ? wallet : "Connect OPWallet"}
            </button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 40px 100px" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80,
            alignItems: "center",
          }}>

            {/* LEFT — NFT Card */}
            <div style={{ animation: "fadeUp .7s ease both" }}>
              {/* Label */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "6px 14px", marginBottom: 32,
                border: "1px solid rgba(72,255,176,.25)",
                borderRadius: 3, background: "rgba(72,255,176,.05)",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--mint)", display: "inline-block", animation: "pulse 1.4s ease-in-out infinite" }}/>
                <span style={{ fontSize: 10, color: "var(--mint)", letterSpacing: ".2em" }}>LIVE MINT · BITCOIN LAYER 1</span>
              </div>

              {/* NFT Preview Card */}
              <div style={{
                position: "relative",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,.08)",
                overflow: "hidden",
                background: "var(--panel)",
                boxShadow: "0 40px 120px rgba(0,0,0,.6), 0 0 60px rgba(72,255,176,.06)",
                animation: "drift 6s ease-in-out infinite",
              }}>
                {/* Card image */}
                <div style={{ aspectRatio: "1", width: "100%" }}>
                  <RobobubaPreview tokenId={previewId} animated />
                </div>

                {/* Card footer */}
                <div style={{
                  padding: "20px 24px",
                  background: "linear-gradient(to top, rgba(4,6,12,.98) 0%, rgba(8,12,22,.9) 100%)",
                  borderTop: "1px solid var(--border)",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 300, fontStyle: "italic", letterSpacing: ".04em" }}>
                        Robobuba #{String(previewId).padStart(3, "0")}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 3, letterSpacing: ".08em" }}>
                        ORC-721 · OP_NET
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{
                        fontSize: 11, letterSpacing: ".1em",
                        color: rarityFor(previewId).color,
                        padding: "3px 10px",
                        border: `1px solid ${rarityFor(previewId).color}44`,
                        borderRadius: 3,
                        background: `${rarityFor(previewId).color}10`,
                      }}>
                        {rarityFor(previewId).label}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Edition badge */}
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  background: "rgba(4,6,12,.85)", backdropFilter: "blur(8px)",
                  border: "1px solid var(--border)",
                  borderRadius: 6, padding: "5px 10px",
                  fontSize: 10, color: "var(--muted)", letterSpacing: ".1em",
                }}>
                  {previewId} / {TOTAL}
                </div>
              </div>

              {/* Thumbnails row */}
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                {[2, 7, 14, 21, 28].map(id => (
                  <div key={id} onClick={() => setPreviewId(id)} style={{
                    width: 52, height: 52, borderRadius: 8, overflow: "hidden",
                    border: `1.5px solid ${previewId === id ? "var(--mint)" : "rgba(255,255,255,.06)"}`,
                    cursor: "pointer", transition: "border-color .2s, transform .2s",
                    transform: previewId === id ? "scale(1.08)" : "scale(1)",
                  }}>
                    <RobobubaPreview tokenId={id} />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Mint Panel */}
            <div style={{ animation: "fadeUp .7s .15s ease both", opacity: 0 }}>

              {/* Collection name */}
              <div style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 11, letterSpacing: ".3em", color: "var(--mint)", marginBottom: 14, textTransform: "uppercase" }}>
                  ✦ Exclusive Drop ✦
                </div>
                <h1 style={{
                  fontFamily: "var(--serif)", fontWeight: 300, fontStyle: "italic",
                  fontSize: "clamp(52px, 6vw, 76px)", lineHeight: .9, letterSpacing: "-.01em",
                  color: "var(--text)",
                }}>
                  Robobuba
                </h1>
                <div style={{
                  height: 1, background: "linear-gradient(90deg, var(--mint), transparent)",
                  marginTop: 14, marginBottom: 20,
                  transform: "scaleX(0)", transformOrigin: "left",
                  animation: "revealLine .8s .4s ease forwards",
                }}/>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8, maxWidth: 400 }}>
                  100 unique generative robots minted directly on Bitcoin via OP_NET smart contracts.
                  Each Robobuba is a 1-of-1 with unique traits, stored immutably on-chain.
                </p>
              </div>

              {/* Stats row */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
                gap: 1, margin: "32px 0",
                border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden",
              }}>
                {[
                  { k: "TOTAL SUPPLY", v: TOTAL },
                  { k: "REMAINING", v: remaining },
                  { k: "MINT PRICE", v: `${MINT_PRICE} BTC` },
                ].map(({ k, v }) => (
                  <div key={k} style={{
                    padding: "20px 18px", background: "var(--panel)",
                    borderRight: "1px solid var(--border)",
                  }}>
                    <div style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--dim)", marginBottom: 8 }}>{k}</div>
                    <div style={{
                      fontFamily: "var(--serif)", fontSize: 26, fontWeight: 300, fontStyle: "italic",
                      color: k === "REMAINING" && remaining < 20 ? "#F87171" : "var(--text)",
                    }}>{v}</div>
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div style={{ marginBottom: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".12em" }}>MINTED</span>
                  <span style={{ fontSize: 11, color: "var(--text)", fontWeight: 500 }}>
                    <span style={{ color: "var(--mint)" }}>{minted}</span> / {TOTAL}
                  </span>
                </div>
                {/* Track */}
                <div style={{
                  height: 5, background: "rgba(255,255,255,.06)",
                  borderRadius: 99, overflow: "hidden",
                }}>
                  <div ref={progressRef} style={{
                    height: "100%", borderRadius: 99,
                    background: `linear-gradient(90deg, var(--mint2), var(--mint))`,
                    boxShadow: "0 0 12px rgba(72,255,176,.5)",
                    width: `${pct}%`,
                    transition: "width 1s cubic-bezier(.34,1.56,.64,1)",
                  }}/>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <span style={{ fontSize: 10, color: "var(--dim)" }}>{pct}% minted</span>
                  {remaining < 20 && (
                    <span style={{ fontSize: 10, color: "#F87171", letterSpacing: ".08em", animation: "pulse 1.2s ease-in-out infinite" }}>
                      ⚠ ALMOST SOLD OUT
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity selector */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 10, letterSpacing: ".2em", color: "var(--dim)", marginBottom: 12 }}>QUANTITY</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {[1, 2, 3, 5].map(q => (
                    <button key={q} onClick={() => setQuantity(q)} style={{
                      width: 48, height: 40, cursor: "pointer", borderRadius: 5,
                      border: `1px solid ${quantity === q ? "var(--mint)" : "var(--border)"}`,
                      background: quantity === q ? "rgba(72,255,176,.1)" : "var(--panel)",
                      color: quantity === q ? "var(--mint)" : "var(--muted)",
                      fontFamily: "var(--mono)", fontSize: 13, fontWeight: quantity === q ? 700 : 400,
                      transition: "all .15s",
                    }}>{q}</button>
                  ))}
                  <div style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end",
                    fontSize: 12, color: "var(--muted)",
                  }}>
                    Total: <span style={{ color: "var(--gold2)", marginLeft: 6, fontWeight: 600 }}>
                      {(MINT_PRICE * quantity).toFixed(5)} BTC
                    </span>
                  </div>
                </div>
              </div>

              {/* MINT BUTTON */}
              <button
                className="mint-btn"
                style={{ width: "100%", marginBottom: 18 }}
                disabled={minting || remaining === 0}
                onClick={handleMint}
              >
                {minting
                  ? <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                      <span style={{ width: 16, height: 16, border: "2px solid var(--ink)", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin .7s linear infinite" }}/>
                      MINTING ON BITCOIN…
                    </span>
                  : remaining === 0 ? "SOLD OUT"
                  : !connected ? "CONNECT OPWALLET & MINT"
                  : `MINT ${quantity > 1 ? `${quantity} ` : ""}ROBOBUBA${quantity > 1 ? "S" : ""} NOW`
                }
              </button>

              {/* Wallet note */}
              {!connected && (
                <p style={{ fontSize: 11, color: "var(--dim)", textAlign: "center", lineHeight: 1.7 }}>
                  Requires OPWallet · Bitcoin Layer 1 · OP_NET protocol
                </p>
              )}
              {connected && (
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                  fontSize: 11, color: "var(--mint)",
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--mint)", boxShadow: "0 0 6px var(--mint)", display: "inline-block" }}/>
                  {wallet} · OPWallet Connected
                </div>
              )}

              {/* Trust badges */}
              <div style={{
                display: "flex", gap: 20, marginTop: 28, paddingTop: 24,
                borderTop: "1px solid var(--border)",
                justifyContent: "center",
              }}>
                {["ORC-721 Standard", "On-chain Metadata", "OP_NET Verified"].map(b => (
                  <div key={b} style={{
                    fontSize: 9, color: "var(--dim)", letterSpacing: ".08em", textAlign: "center",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
                  }}>
                    <span style={{ fontSize: 16 }}>✓</span>
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── TRAITS SECTION ── */}
          <div style={{ marginTop: 100 }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontSize: 10, letterSpacing: ".3em", color: "var(--mint)", marginBottom: 12 }}>GENERATIVE TRAITS</div>
              <h2 style={{ fontFamily: "var(--serif)", fontWeight: 300, fontStyle: "italic", fontSize: 42, color: "var(--text)" }}>
                What makes each one unique
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
              {[
                { trait: "Body Color", count: 12, icon: "🎨" },
                { trait: "Eye Style", count: 8, icon: "👁" },
                { trait: "Antenna", count: 10, icon: "📡" },
                { trait: "Chest Panel", count: 15, icon: "⚡" },
                { trait: "Rarity", count: 5, icon: "💎" },
              ].map(({ trait, count, icon }) => (
                <div key={trait} style={{
                  padding: "24px 20px", textAlign: "center",
                  border: "1px solid var(--border)", borderRadius: 10,
                  background: "var(--panel)",
                  transition: "border-color .2s, transform .2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(72,255,176,.25)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 16, fontStyle: "italic", marginBottom: 6 }}>{trait}</div>
                  <div style={{ fontSize: 11, color: "var(--mint)" }}>{count} variants</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── OP_NET FOOTER NOTE ── */}
          <div style={{
            marginTop: 80, padding: "24px 28px",
            border: "1px dashed rgba(72,255,176,.1)", borderRadius: 8,
            fontSize: 11, color: "var(--dim)", lineHeight: 2,
          }}>
            <span style={{ color: "var(--mint)", letterSpacing: ".1em" }}>OP_NET INTEGRATION: </span>
            Deploy via <code style={{ color: "var(--gold)", background: "rgba(212,175,114,.08)", padding: "1px 6px", borderRadius: 3 }}>@btc-vision/opnet</code> SDK ·
            MCP server: <code style={{ color: "var(--mint)", background: "rgba(72,255,176,.05)", padding: "1px 6px", borderRadius: 3 }}>claude mcp add opnet-bob --transport http https://ai.opnet.org/mcp</code> ·
            Contract standard: <code style={{ color: "var(--gold)" }}>ORC-721</code>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {success && (
        <>
          <ParticleBurst active />
          <SuccessModal tokenId={success} onClose={() => setSuccess(null)} />
        </>
      )}
    </>
  );
}
