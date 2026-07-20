import React from "react";
import { motion } from "framer-motion";

// ─── Palette ──────────────────────────────────────────────────────────────────
const BURGUNDY      = "#6D1F34";
const BURGUNDY_DEEP = "#4A1523";
const BURGUNDY_MID  = "rgba(109,31,52,0.4)";
const ROSE          = "#8C2B45";
const BLUSH         = "#D49A89";
const BLUSH_SOFT    = "rgba(212,154,137,0.18)";
const CHAMPAGNE     = "#C9976A";
const CHAMPAGNE_MID = "rgba(201,151,106,0.38)";
const CHAMPAGNE_SOFT= "rgba(201,151,106,0.1)";
const GOLD_DEEP     = "#A0724A";
const PARCHMENT     = "#F9EFEA";
const IVORY         = "#FDF8F5";
const TEXT_DARK     = "#2E121B";
const TEXT_SUB      = "#845362";

const F_DISPLAY = `'Cinzel', 'Cormorant Garamond', serif`;
const F_SERIF   = `'Cormorant Garamond', 'Georgia', serif`;
const F_SCRIPT  = `'Great Vibes', cursive`;
const F_SANS    = `'Montserrat', system-ui, sans-serif`;

// ─── Botanical corner (subtle, static float) ──────────────────────────────────
function BotanicalCorner({ pos }) {
  const isTop  = pos.includes("t");
  const isLeft = pos.includes("l");
  return (
    <div style={{
      position:"absolute",
      top:    isTop  ? 0 : "auto", bottom: isTop  ? "auto" : 0,
      left:   isLeft ? 0 : "auto", right:  isLeft ? "auto" : 0,
      width:120, height:150, pointerEvents:"none", zIndex:1, opacity:0.22,
      transform:`${!isLeft?"scaleX(-1)":""} ${!isTop?"scaleY(-1)":""}`,
    }} aria-hidden>
      <svg width="120" height="150" viewBox="0 0 120 150" fill="none">
        <path d="M10 140 C 20 110 38 75 48 42 C 52 28 56 14 58 6" stroke={CHAMPAGNE} strokeWidth="0.9"/>
        <path d="M22 120 C 28 112 42 110 50 116 C 42 122 28 126 22 120 Z" fill={CHAMPAGNE}/>
        <path d="M36 96 C 42 88 56 86 64 92 C 56 98 42 102 36 96 Z"  fill={CHAMPAGNE}/>
        <path d="M44 70 C 50 62 64 60 72 66 C 64 72 50 76 44 70 Z"  fill={CHAMPAGNE}/>
        <path d="M52 46 C 56 40 68 38 74 44 C 68 50 56 54 52 46 Z"  fill={CHAMPAGNE}/>
        <path d="M16 126 C 8 120 6 108 10 104 C 14 108 16 120 16 126 Z" fill={CHAMPAGNE}/>
        <path d="M28 102 C 20 96 18 84 22 80 C 26 84 30 96 28 102 Z"  fill={CHAMPAGNE}/>
        <path d="M38 78 C 30 72 28 60 32 56 C 36 60 40 72 38 78 Z"   fill={CHAMPAGNE}/>
        <circle cx="50" cy="116" r="2.5" fill={BLUSH}/>
        <circle cx="64" cy="92"  r="2"   fill={BLUSH}/>
        <circle cx="72" cy="66"  r="1.8" fill={CHAMPAGNE}/>
      </svg>
    </div>
  );
}

// ─── Gold Rule divider ─────────────────────────────────────────────────────────
function GoldRule({ width=280 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, margin:"22px auto", justifyContent:"center" }}>
      <span style={{ flex:1, maxWidth:width/2-30, height:"0.5px", background:`linear-gradient(to right, transparent, ${CHAMPAGNE_MID})` }}/>
      {/* Rosette */}
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <g transform="translate(17 17)">
          {[0,60,120,180,240,300].map(d=>(
            <ellipse key={d} cx="0" cy="-8.5" rx="3.5" ry="5.8" transform={`rotate(${d})`} fill={BLUSH} opacity="0.55"/>
          ))}
          {[30,90,150,210,270,330].map(d=>(
            <ellipse key={d} cx="0" cy="-5.5" rx="2.2" ry="3.8" transform={`rotate(${d})`} fill={CHAMPAGNE} opacity="0.4"/>
          ))}
          <circle r="4.5" fill={BURGUNDY} opacity="0.85"/>
          <circle r="2"   fill={CHAMPAGNE} opacity="0.9"/>
        </g>
      </svg>
      <span style={{ flex:1, maxWidth:width/2-30, height:"0.5px", background:`linear-gradient(to left, transparent, ${CHAMPAGNE_MID})` }}/>
    </div>
  );
}

// ─── Animation variants ───────────────────────────────────────────────────────
const container = {
  hidden: { opacity:0 },
  show: { opacity:1, transition:{ staggerChildren:0.09, delayChildren:0.04 } },
};
const item = {
  hidden: { opacity:0, y:18 },
  show:   { opacity:1, y:0, transition:{ duration:0.75, ease:[0.16,1,0.3,1] } },
};

// ─── Main Footer ──────────────────────────────────────────────────────────────
export default function FooterSection() {
  const scrollToTop = () => window.scrollTo({ top:0, behavior:"smooth" });

  return (
    <footer style={{
      position:"relative",
      background:`linear-gradient(to bottom, ${PARCHMENT} 0%, ${IVORY} 55%, ${PARCHMENT} 100%)`,
      padding:"5.5rem 1.5rem 3.5rem",
      display:"flex", flexDirection:"column", alignItems:"center",
      overflow:"hidden",
      borderTop:`1px solid ${CHAMPAGNE_MID}`,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Cinzel:wght@400;500;600&family=Great+Vibes&family=Montserrat:wght@400;500&display=swap');

        @keyframes ftBranchDrift {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          50%      { transform: translate(-2px,-5px) rotate(1deg); }
        }
        @keyframes ftGoldShimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes ftQuotePulse {
          0%,100% { opacity:0.5; transform:scale(1); }
          50%     { opacity:1; transform:scale(1.12); }
        }

        .ft-branch-tl { animation: ftBranchDrift 7s ease-in-out infinite; }
        .ft-branch-tr { animation: ftBranchDrift 7.5s ease-in-out 1.2s infinite; }
        .ft-branch-bl { animation: ftBranchDrift 8s ease-in-out 0.6s infinite; }
        .ft-branch-br { animation: ftBranchDrift 8.5s ease-in-out 1.8s infinite; }

        .ft-names-shimmer {
          background: linear-gradient(90deg,
            ${TEXT_DARK} 0%, ${TEXT_DARK} 25%,
            ${CHAMPAGNE} 40%, ${GOLD_DEEP} 50%, ${CHAMPAGNE} 60%,
            ${TEXT_DARK} 75%, ${TEXT_DARK} 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: ftGoldShimmer 5s linear infinite;
        }

        .ft-quote-mark {
          display: inline-block;
          animation: ftQuotePulse 3.5s ease-in-out infinite;
        }

        .ft-back-btn {
          width: 46px; height: 46px; border-radius: 50%;
          border: 1px solid ${CHAMPAGNE_MID};
          background: ${IVORY}; color: ${BURGUNDY};
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.25s, box-shadow 0.25s, transform 0.15s;
          box-shadow: 0 4px 14px -4px ${BURGUNDY_MID};
        }
        .ft-back-btn:hover {
          background: ${BURGUNDY}; color: ${IVORY};
          box-shadow: 0 8px 24px -6px ${BURGUNDY_MID};
          transform: translateY(-2px);
        }
        .ft-back-btn:active { transform: translateY(0); }

        @media(prefers-reduced-motion:reduce){
          .ft-branch-tl,.ft-branch-tr,.ft-branch-bl,.ft-branch-br,
          .ft-names-shimmer,.ft-quote-mark { animation:none!important; }
        }
      `}</style>

      {/* ── Botanical corner branches ── */}
      <div className="ft-branch-tl"><BotanicalCorner pos="tl"/></div>
      <div className="ft-branch-tr"><BotanicalCorner pos="tr"/></div>
      <div className="ft-branch-bl"><BotanicalCorner pos="bl"/></div>
      <div className="ft-branch-br"><BotanicalCorner pos="br"/></div>

      {/* ── Main content ── */}
      <motion.div variants={container} initial="hidden" whileInView="show"
        viewport={{ once:true, margin:"-60px" }}
        style={{ position:"relative", zIndex:2, maxWidth:520, width:"100%",
          display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center" }}>

        {/* Central ornament — fixed rosette, NOT rotating */}
        <motion.div variants={item} style={{ marginBottom:18 }}>
          <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden>
            {/* Outer petal ring */}
            {[0,40,80,120,160,200,240,280,320].map(d=>(
              <g key={d} transform={`translate(35 35) rotate(${d})`}>
                <ellipse cx="0" cy="-24" rx="4.5" ry="8.5" fill={BLUSH_SOFT}/>
              </g>
            ))}
            {/* Middle petal ring */}
            {[20,60,100,140,180,220,260,300,340].map(d=>(
              <g key={d} transform={`translate(35 35) rotate(${d})`}>
                <ellipse cx="0" cy="-15" rx="3" ry="5.5" fill={CHAMPAGNE_SOFT}/>
              </g>
            ))}
            {/* Rings */}
            <circle cx="35" cy="35" r="30" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.6" strokeDasharray="3 4"/>
            <circle cx="35" cy="35" r="20" fill="none" stroke={BLUSH_SOFT} strokeWidth="0.8"/>
            {/* Heart center */}
            <path d="M35 46 C 35 46 23 36.5 23 30 C 23 25.5 27 23 30 24.5 C 31.5 25.5 34 27 35 28.5 C 36 27 38.5 25.5 40 24.5 C 43 23 47 25.5 47 30 C 47 36.5 35 46 35 46 Z"
              fill={BURGUNDY} opacity="0.8"/>
            <circle cx="35" cy="31" r="3" fill={CHAMPAGNE} opacity="0.7"/>
          </svg>
        </motion.div>

        {/* "Thank you" */}
        <motion.p variants={item} style={{ fontFamily:F_SCRIPT, fontSize:"clamp(2.5rem,8vw,3.6rem)", color:BURGUNDY, margin:0, lineHeight:1.1 }}>
          Thank you
        </motion.p>
        <motion.p variants={item} style={{ fontFamily:F_DISPLAY, fontSize:"0.68rem", letterSpacing:"0.32em", color:TEXT_SUB, textTransform:"uppercase", margin:"6px 0 0" }}>
          For Sharing In Our Story
        </motion.p>

        <motion.div variants={item}><GoldRule/></motion.div>

        {/* Quote block */}
        <motion.div variants={item} style={{ padding:"0 16px 10px", maxWidth:400, display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <span className="ft-quote-mark" style={{ fontFamily:F_SCRIPT, fontSize:"2.8rem", color:CHAMPAGNE, lineHeight:0.5, height:16 }}>"</span>
          <p style={{ fontFamily:F_SERIF, fontStyle:"italic", fontSize:"clamp(1rem,3vw,1.12rem)", color:TEXT_DARK, lineHeight:1.8, margin:0 }}>
            In all the world, there is no heart for me like yours.<br/>
            In all the world, there is no love for you like mine.
          </p>
          <span className="ft-quote-mark" style={{ fontFamily:F_SCRIPT, fontSize:"2.8rem", color:CHAMPAGNE, lineHeight:0.5, height:16 }}>"</span>
          <span style={{ fontFamily:F_DISPLAY, fontSize:"0.65rem", letterSpacing:"0.22em", color:TEXT_SUB, textTransform:"uppercase", marginTop:8 }}>
            — Maya Angelou
          </span>
        </motion.div>

        <motion.div variants={item}><GoldRule/></motion.div>

        {/* Couple names — big shimmer */}
        <motion.div variants={item} style={{ margin:"4px 0 8px" }}>
          <span className="ft-names-shimmer"
            style={{ fontFamily:F_SCRIPT, fontSize:"clamp(2.6rem,9vw,4.5rem)", display:"block", lineHeight:1.15 }}>
            Haidar & Kulsum
          </span>
        </motion.div>

        {/* Date */}
        <motion.div variants={item} style={{ fontFamily:F_DISPLAY, fontSize:"0.68rem", letterSpacing:"0.3em", color:CHAMPAGNE, textTransform:"uppercase", marginBottom:32 }}>
          12 · September · 2026
        </motion.div>

        {/* Back to top */}
        <motion.div variants={item}>
          <button className="ft-back-btn" onClick={scrollToTop} title="Back to top" aria-label="Scroll to top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ width:17, height:17 }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5"/>
            </svg>
          </button>
        </motion.div>

        {/* Subtle tag */}
        <motion.div variants={item} style={{ marginTop:28, fontFamily:F_SANS, fontSize:"0.58rem", letterSpacing:"0.26em", color:`${TEXT_SUB}70`, textTransform:"uppercase" }}>
          Wedding Invitation Premium
        </motion.div>

      </motion.div>
    </footer>
  );
}
