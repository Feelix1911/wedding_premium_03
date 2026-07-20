import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── Palette — matches all other sections ─────────────────────────────────────
const BURGUNDY      = "#6D1F34";
const BURGUNDY_DEEP = "#4A1523";
const BURGUNDY_MID  = "rgba(109,31,52,0.45)";
const BURGUNDY_SOFT = "rgba(109,31,52,0.1)";
const ROSE          = "#8C2B45";
const BLUSH         = "#D49A89";
const CHAMPAGNE     = "#C9976A";
const CHAMPAGNE_MID = "rgba(201,151,106,0.38)";
const CHAMPAGNE_SOFT= "rgba(201,151,106,0.1)";
const GOLD_DEEP     = "#A0724A";
const PARCHMENT     = "#F9EFEA";
const IVORY         = "#FDF8F5";
const TEXT_DARK     = "#2E121B";
const TEXT_BODY     = "#43212C";
const TEXT_SUB      = "#845362";

const F_DISPLAY = `'Cinzel', 'Cormorant Garamond', serif`;
const F_SERIF   = `'Cormorant Garamond', 'Georgia', serif`;
const F_SCRIPT  = `'Great Vibes', cursive`;
const EASE = [0.22, 1, 0.36, 1];

// ─── Permanent corner bracket (for cards) ────────────────────────────────────
function CardCorner({ flip=false, flipY=false }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36"
      style={{ position:"absolute",
        top:    flipY?"auto":4, bottom: flipY?4:"auto",
        left:   flip?"auto":4, right:  flip?4:"auto",
        transform:`${flip?"scaleX(-1)":""} ${flipY?"scaleY(-1)":""}`,
        pointerEvents:"none", zIndex:2,
      }} aria-hidden>
      {/* L-bracket */}
      <path d="M3 3 L20 3" stroke={CHAMPAGNE} strokeWidth="1.1" fill="none" opacity="0.85"/>
      <path d="M3 3 L3 20" stroke={CHAMPAGNE} strokeWidth="1.1" fill="none" opacity="0.85"/>
      {/* Inner */}
      <path d="M6 6 L15 6" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
      <path d="M6 6 L6 15" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
      {/* Corner dot */}
      <circle cx="3" cy="3" r="2" fill={CHAMPAGNE} opacity="0.9"/>
      {/* Tips */}
      <circle cx="15" cy="6" r="1" fill={CHAMPAGNE} opacity="0.45"/>
      <circle cx="6" cy="15" r="1" fill={CHAMPAGNE} opacity="0.45"/>
    </svg>
  );
}

// ─── Section corner flourish ──────────────────────────────────────────────────
function SectionCorner({ pos }) {
  const isTop  = pos.includes("t");
  const isLeft = pos.includes("l");
  return (
    <div style={{
      position:"absolute",
      top:    isTop  ? 0 : "auto", bottom: isTop  ? "auto" : 0,
      left:   isLeft ? 0 : "auto", right:  isLeft ? "auto" : 0,
      width:100, height:100, pointerEvents:"none", zIndex:2,
      transform:`${!isLeft?"scaleX(-1)":""} ${!isTop?"scaleY(-1)":""}`,
    }} aria-hidden>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`scG-${pos}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={CHAMPAGNE} stopOpacity="0.7"/>
            <stop offset="100%" stopColor={GOLD_DEEP} stopOpacity="0.2"/>
          </linearGradient>
        </defs>
        <path d="M6 6 Q 6 50 50 50" stroke={`url(#scG-${pos})`} strokeWidth="1" fill="none"/>
        <path d="M6 6 Q 36 6 44 24" stroke={CHAMPAGNE_MID} strokeWidth="0.8" fill="none"/>
        <path d="M44 24 Q 52 18 60 30" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
        <path d="M6 6 Q 6 36 24 44" stroke={CHAMPAGNE_MID} strokeWidth="0.8" fill="none"/>
        <path d="M24 44 Q 18 52 30 60" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
        <ellipse cx="30" cy="14" rx="5.5" ry="3" transform="rotate(-34 30 14)" fill={CHAMPAGNE} opacity="0.28"/>
        <ellipse cx="48" cy="26" rx="4.5" ry="2.5" transform="rotate(-15 48 26)" fill={CHAMPAGNE} opacity="0.22"/>
        <ellipse cx="14" cy="30" rx="5.5" ry="3" transform="rotate(56 14 30)" fill={CHAMPAGNE} opacity="0.28"/>
        <ellipse cx="26" cy="48" rx="4.5" ry="2.5" transform="rotate(75 26 48)" fill={CHAMPAGNE} opacity="0.22"/>
        <circle cx="62" cy="24" r="2" fill={CHAMPAGNE} opacity="0.38"/>
        <circle cx="24" cy="62" r="2" fill={CHAMPAGNE} opacity="0.38"/>
        <circle cx="6"  cy="6"  r="2.8" fill={CHAMPAGNE} opacity="0.8"/>
        <circle cx="6"  cy="6"  r="6"   fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
      </svg>
    </div>
  );
}

// ─── 8-pt Star ───────────────────────────────────────────────────────────────
function Star({ size=14, color=CHAMPAGNE, opacity=0.8 }) {
  const c=size/2, r=size*0.45;
  const pts=Array.from({length:16},(_,i)=>{
    const a=(i*Math.PI)/8, rr=i%2===0?r:r*0.42;
    return `${c+rr*Math.cos(a)},${c+rr*Math.sin(a)}`;
  }).join(" ");
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{opacity}}>
    <polygon points={pts} fill={color}/>
  </svg>;
}

// ─── Gold divider ─────────────────────────────────────────────────────────────
function GoldDivider({ width=260 }) {
  return (
    <svg width={width} height="22" viewBox={`0 0 ${width} 22`} style={{display:"block"}}>
      <line x1="0" y1="11" x2={width/2-18} y2="11" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
      <line x1={width/2+18} y1="11" x2={width} y2="11" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
      <g transform={`translate(${width/2-10},0)`}><Star size={20} color={CHAMPAGNE} opacity={0.8}/></g>
      <circle cx={width/2-28} cy="11" r="1.4" fill={CHAMPAGNE} opacity="0.5"/>
      <circle cx={width/2+28} cy="11" r="1.4" fill={CHAMPAGNE} opacity="0.5"/>
    </svg>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const GuestIcon  = ({c=CHAMPAGNE})=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const RingsIcon  = ({c=CHAMPAGNE})=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round"><circle cx="9" cy="14" r="4"/><circle cx="15" cy="14" r="4"/><path d="M11 7a3 3 0 0 1 5-2 3 3 0 1 0-4 4A3 3 0 0 1 11 7z" fill={c} stroke="none"/></svg>;
const DuaIcon    = ({c=CHAMPAGNE})=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round"><path d="M12 2v4M10 4h4"/><path d="M5.5 10c0-1.5 1-3 2.5-3s2.5 1.5 2.5 3v6.5c0 1.8-1.5 3-3.5 3"/><path d="M18.5 10c0-1.5-1-3-2.5-3s-2.5 1.5-2.5 3v6.5c0 1.8 1.5 3 3.5 3"/></svg>;
const WalimaIcon = ({c=CHAMPAGNE})=><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round"><path d="M3 18h18" strokeWidth="1.8"/><path d="M5 18c0 1.5 1 2 2 2h10c1 0 2-.5 2-2"/><path d="M5 15.5A7 7 0 0 1 19 15.5H5z" fill={`${c}18`}/><circle cx="12" cy="7" r="1.4" fill={c}/><path d="M9 4.5c.3-.5.7-.5 1 0M14 4.5c.3-.5.7-.5 1 0"/></svg>;

const EVENTS = [
  { time:"4:00 PM", title:"Guest Arrival & Qahwa",  desc:"Welcome guests with Arabic qahwa and dates in the outer courtyard.",        note:"Doors open 3:45 PM",  Icon:GuestIcon,  featured:false },
  { time:"5:00 PM", title:"Nikah Ceremony",          desc:"Solemnization of the Nikah. Ijab-o-Qubool before the Wali and witnesses.", note:"Seated by 4:45 PM",  Icon:RingsIcon,  featured:true  },
  { time:"6:00 PM", title:"Dua & Mubarak",           desc:"Imam leads a special Dua. Guests offer their blessings to the newlyweds.", note:"Group photo follows", Icon:DuaIcon,    featured:false },
  { time:"7:00 PM", title:"Walima & Dinner",         desc:"A blessed Walima feast with halal banquet and heartfelt celebrations.",     note:"Until 11:00 PM",     Icon:WalimaIcon, featured:false },
];

// ─── Event Card — LIGHT themed, NO duplicate icon ─────────────────────────────
function EventCard({ event, revealed }) {
  return (
    <motion.div
      initial={{ opacity:0, y:16 }}
      animate={revealed ? { opacity:1, y:0 } : { opacity:0, y:16 }}
      transition={{ delay:0.2, duration:0.65, ease:"easeOut" }}
      style={{
        position:"relative",
        background:`linear-gradient(145deg, ${IVORY} 0%, ${PARCHMENT} 100%)`,
        border:`1px solid rgba(109,31,52,0.11)`,
        borderRadius:14,
        padding:"1.3rem 1.2rem 1.1rem",
        width:"100%",
        boxSizing:"border-box",
        boxShadow: event.featured
          ? `0 18px 45px -18px rgba(201,151,106,0.22), 0 4px 14px rgba(109,31,52,0.06), inset 0 1px 0 rgba(255,255,255,0.9)`
          : `0 8px 26px -14px rgba(109,31,52,0.1), inset 0 1px 0 rgba(255,255,255,0.8)`,
      }}
    >
      {/* 4 corner bracket ornaments */}
      <CardCorner/><CardCorner flip/><CardCorner flipY/><CardCorner flip flipY/>

      {/* Nikah badge */}
      {event.featured && (
        <div style={{
          position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)",
          background:`linear-gradient(135deg, ${BURGUNDY_DEEP}, ${BURGUNDY})`,
          border:`1px solid ${CHAMPAGNE}`, color:CHAMPAGNE,
          fontFamily:F_DISPLAY, fontSize:"0.62rem", letterSpacing:"0.28em",
          padding:"0.26rem 0.9rem", borderRadius:999,
          boxShadow:`0 5px 16px rgba(201,151,106,0.22)`, whiteSpace:"nowrap",
        }}>✦ NIKAH ✦</div>
      )}

      {/* Time pill — star + time only, no duplicate icon */}
      <div style={{
        display:"inline-flex", alignItems:"center", gap:7,
        padding:"0.24rem 0.8rem", border:`1px solid ${CHAMPAGNE_MID}`,
        borderRadius:999, background:CHAMPAGNE_SOFT, marginBottom:"0.7rem",
      }}>
        <Star size={9} color={CHAMPAGNE} opacity={0.75}/>
        <span style={{ fontFamily:F_DISPLAY, color:BURGUNDY, fontSize:"0.82rem", letterSpacing:"0.16em" }}>
          {event.time}
        </span>
        <Star size={9} color={CHAMPAGNE} opacity={0.75}/>
      </div>

      <h3 style={{ fontFamily:F_DISPLAY, color:TEXT_DARK, fontSize:"1.05rem", margin:"0 0 0.35rem", letterSpacing:"0.03em" }}>
        {event.title}
      </h3>

      <div style={{ height:"0.5px", background:`linear-gradient(90deg, transparent, ${CHAMPAGNE_MID}, transparent)`, margin:"0.4rem 0 0.55rem" }}/>

      <p style={{ fontFamily:F_SERIF, color:TEXT_BODY, fontSize:"1rem", lineHeight:1.65, margin:0 }}>
        {event.desc}
      </p>

      <div style={{ marginTop:"0.55rem", fontFamily:F_SERIF, fontStyle:"italic", color:TEXT_SUB, fontSize:"0.86rem", letterSpacing:"0.02em" }}>
        ↳ {event.note}
      </div>
    </motion.div>
  );
}

// ─── Time badge (light) ───────────────────────────────────────────────────────
function TimeBadge({ time, align, revealed }) {
  return (
    <motion.div
      initial={{ opacity:0, x:align==="left"?-18:18 }}
      animate={revealed ? { opacity:1, x:0 } : {}}
      transition={{ delay:0.85, duration:0.65, ease:"easeOut" }}
      style={{
        display:"inline-flex", alignItems:"center", gap:"0.5rem",
        padding:"0.5rem 1rem", border:`1px solid ${CHAMPAGNE_MID}`, borderRadius:999,
        background:IVORY, fontFamily:F_DISPLAY, color:TEXT_DARK,
        letterSpacing:"0.2em", fontSize:"0.88rem",
        boxShadow:`0 4px 14px -6px rgba(109,31,52,0.1)`,
      }}
    >
      <Star size={11} color={CHAMPAGNE} opacity={0.85}/>
      {time}
      <Star size={11} color={CHAMPAGNE} opacity={0.85}/>
    </motion.div>
  );
}

// ─── Curtain reveal (parchment tones) ─────────────────────────────────────────
function CurtainReveal({ revealed }) {
  return (
    <div aria-hidden style={{ position:"absolute", inset:-8, pointerEvents:"none", zIndex:3, overflow:"hidden", borderRadius:18 }}>
      <motion.div
        initial={{ x:0, opacity:1 }} animate={revealed ? { x:"-115%", opacity:0 } : { x:0, opacity:1 }}
        transition={{ delay:0.4, duration:1.5, ease:[0.25,1,0.4,1] }}
        style={{ position:"absolute", top:0, left:0, width:"55%", height:"100%",
          background:`linear-gradient(to right, ${IVORY}, ${PARCHMENT})`, borderRadius:"0 55% 55% 0" }}/>
      <motion.div
        initial={{ x:0, opacity:1 }} animate={revealed ? { x:"115%", opacity:0 } : { x:0, opacity:1 }}
        transition={{ delay:0.4, duration:1.5, ease:[0.25,1,0.4,1] }}
        style={{ position:"absolute", top:0, right:0, width:"55%", height:"100%",
          background:`linear-gradient(to left, ${IVORY}, ${PARCHMENT})`, borderRadius:"55% 0 0 55%" }}/>
      {/* Gold reveal beam */}
      <motion.div
        initial={{ opacity:0, scaleY:0 }}
        animate={revealed ? { opacity:[0,1,0], scaleY:[0,1,0.5] } : {}}
        transition={{ delay:0.4, duration:1.3, times:[0,0.4,1] }}
        style={{ position:"absolute", top:"10%", bottom:"10%", left:"50%", width:1.5, marginLeft:-0.75,
          background:`linear-gradient(to bottom, transparent, ${CHAMPAGNE}, transparent)`,
          boxShadow:`0 0 14px ${CHAMPAGNE}`, transformOrigin:"center" }}/>
    </div>
  );
}

// ─── Timeline Row ─────────────────────────────────────────────────────────────
function TimelineRow({ event, idx }) {
  const isLeft = idx % 2 === 0;
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"0px 0px -26% 0px" });
  const { Icon } = event;

  return (
    <div className={`tl-row ${isLeft?"row-left":"row-right"}`} ref={ref}>

      {/* Left column */}
      <div className="tl-col tl-col-left">
        {isLeft ? (
          <div className="tl-card-wrap">
            <CurtainReveal revealed={inView}/>
            <EventCard event={event} revealed={inView}/>
          </div>
        ) : (
          <div className="tl-badge-wrap">
            <TimeBadge time={event.time} align="right" revealed={inView}/>
          </div>
        )}
      </div>

      {/* Spine dot — Icon lives ONLY here */}
      <div className="tl-spine-marker">
        <motion.div
          initial={{ scale:0, rotate:-180 }}
          animate={inView ? { scale:1, rotate:0 } : { scale:0, rotate:-180 }}
          transition={{ delay:0.4, type:"spring", stiffness:140, damping:14 }}
          style={{ position:"relative", width:50, height:50, display:"grid", placeItems:"center" }}
        >
          <motion.div
            animate={inView ? { scale:[1,1.55,1], opacity:[0.45,0,0.45] } : {}}
            transition={{ duration:2.6, repeat:Infinity, ease:"easeInOut" }}
            style={{ position:"absolute", inset:-5, borderRadius:"50%", border:`1px solid ${CHAMPAGNE_MID}` }}/>
          {/* Burgundy diamond with Icon */}
          <div style={{
            width:36, height:36, transform:"rotate(45deg)",
            background:`linear-gradient(135deg, ${BURGUNDY}, ${BURGUNDY_DEEP})`,
            borderRadius:6,
            boxShadow:`0 8px 20px ${BURGUNDY_MID}, inset 0 1px 0 rgba(255,255,255,0.12), 0 0 0 1px ${CHAMPAGNE_MID}`,
            display:"grid", placeItems:"center",
          }}>
            <div style={{ transform:"rotate(-45deg)", display:"grid", placeItems:"center" }}>
              <Icon c={CHAMPAGNE}/>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right column */}
      <div className="tl-col tl-col-right">
        {!isLeft ? (
          <div className="tl-card-wrap">
            <CurtainReveal revealed={inView}/>
            <EventCard event={event} revealed={inView}/>
          </div>
        ) : (
          <div className="tl-badge-wrap">
            <TimeBadge time={event.time} align="left" revealed={inView}/>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function TimelineSection() {
  return (
    <section style={{
      position:"relative",
      padding:"5.5rem 1.2rem 6rem",
      background:`
        radial-gradient(ellipse 900px 500px at 50% 0%, rgba(212,154,137,0.07), transparent 55%),
        radial-gradient(ellipse 700px 400px at 50% 100%, rgba(109,31,52,0.05), transparent 60%),
        linear-gradient(180deg, ${IVORY} 0%, ${PARCHMENT} 50%, ${IVORY} 100%)
      `,
      overflow:"hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Cinzel:wght@400;500;600&family=Great+Vibes&display=swap');

        @keyframes tlSpineGlow {
          0%   { top:0%;   opacity:0; }
          12%  { opacity:1; }
          88%  { opacity:1; }
          100% { top:100%; opacity:0; }
        }

        /* Desktop */
        .tl-row {
          display: grid;
          grid-template-columns: 1fr 58px 1fr;
          align-items: center;
          margin-bottom: 3.5rem;
          position: relative;
        }
        .tl-col-left  { padding-right: 1.1rem; display:flex; justify-content:flex-end; }
        .tl-col-right { padding-left:  1.1rem; display:flex; justify-content:flex-start; }
        .tl-card-wrap { position:relative; width:100%; max-width:360px; }
        .tl-badge-wrap { display:flex; width:100%; justify-content:inherit; align-items:center; }
        .tl-spine-marker { display:flex; justify-content:center; z-index:1; }

        /* Mobile */
        @media(max-width:767px){
          .tl-row { grid-template-columns:46px 1fr; align-items:flex-start; margin-bottom:2.8rem; gap:0; width:100%; }
          .tl-spine-marker { grid-column:1; grid-row:1; justify-content:center; margin-top:10px; }
          .row-left  .tl-col-left  { grid-column:2; grid-row:1; padding-left:10px; padding-right:0; justify-content:flex-start; }
          .row-right .tl-col-right { grid-column:2; grid-row:1; padding-left:10px; padding-right:0; justify-content:flex-start; }
          .row-left  .tl-col-right { display:none; }
          .row-right .tl-col-left  { display:none; }
          .tl-card-wrap { max-width:100%; }
          .tl-spine-line { left:23px !important; margin-left:-1px !important; }
          .tl-header-title { font-size:1.55rem !important; letter-spacing:0.12em !important; }
          .tl-bismillah { font-size:1.85rem !important; }
        }
        @media(prefers-reduced-motion:reduce){ *,*::before,*::after{animation:none!important;transition:none!important;} }
      `}</style>

      {/* 4 section corner flourishes */}
      <SectionCorner pos="tl"/>
      <SectionCorner pos="tr"/>
      <SectionCorner pos="bl"/>
      <SectionCorner pos="br"/>

      {/* ── Section header ── */}
      <div style={{ position:"relative", zIndex:3, textAlign:"center", marginBottom:"3.5rem" }}>
        <motion.div initial={{opacity:0,y:-10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          transition={{duration:0.8}} className="tl-bismillah"
          style={{fontFamily:F_SCRIPT,color:BURGUNDY,fontSize:"2.2rem",lineHeight:1,marginBottom:"0.35rem"}}>
          Bismillah ir-Rahman ir-Rahim
        </motion.div>
        <motion.h2 initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
          transition={{duration:0.8,delay:0.1}} className="tl-header-title"
          style={{fontFamily:F_DISPLAY,color:TEXT_DARK,fontSize:"clamp(1.8rem,4.5vw,2.5rem)",letterSpacing:"0.18em",textTransform:"uppercase",margin:"0.4rem 0 0.5rem"}}>
          The Nikah Celebration
        </motion.h2>
        <div style={{fontFamily:F_SERIF,fontStyle:"italic",color:TEXT_SUB,letterSpacing:"0.28em",fontSize:"0.88rem",textTransform:"uppercase",marginBottom:"1.2rem"}}>
          Order of Events
        </div>
        <div style={{display:"flex",justifyContent:"center"}}>
          <GoldDivider width={260}/>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div style={{ position:"relative", maxWidth:980, margin:"0 auto", zIndex:2 }}>
        {/* Spine line */}
        <div className="tl-spine-line" style={{
          position:"absolute", top:12, bottom:12, left:"50%", width:1.5, marginLeft:-1,
          background:`linear-gradient(to bottom, transparent, ${CHAMPAGNE_MID} 10%, ${CHAMPAGNE_MID} 90%, transparent)`,
          zIndex:0,
        }}>
          <div style={{
            position:"absolute", left:-3, width:7, height:7, borderRadius:"50%",
            background:CHAMPAGNE,
            boxShadow:`0 0 12px ${CHAMPAGNE}, 0 0 24px rgba(201,151,106,0.3)`,
            animation:"tlSpineGlow 6s ease-in-out infinite",
          }}/>
        </div>

        {EVENTS.map((ev,idx) => <TimelineRow key={idx} event={ev} idx={idx}/>)}

        {/* Terminal ornament */}
        <div style={{display:"flex",justifyContent:"center",marginTop:"0.5rem"}}>
          <motion.div initial={{opacity:0,scale:0.6}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}
            transition={{duration:0.7}}
            style={{width:44,height:44,display:"grid",placeItems:"center",borderRadius:"50%",
              border:`1px solid ${CHAMPAGNE_MID}`,background:IVORY,
              boxShadow:`0 8px 22px -10px rgba(109,31,52,0.12)`}}>
            <Star size={22} color={CHAMPAGNE} opacity={0.9}/>
          </motion.div>
        </div>
      </div>

      {/* Bottom divider */}
      <div style={{display:"flex",justifyContent:"center",marginTop:"2.8rem",position:"relative",zIndex:2}}>
        <GoldDivider width={220}/>
      </div>
    </section>
  );
}
