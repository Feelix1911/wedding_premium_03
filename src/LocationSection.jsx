import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import venueImg from "./assets/venue_illustration.png";

// ─── Palette ──────────────────────────────────────────────────────────────────
const BURGUNDY      = "#6D1F34";
const BURGUNDY_DEEP = "#4A1523";
const BURGUNDY_MID  = "rgba(109,31,52,0.5)";
const BURGUNDY_SOFT = "rgba(109,31,52,0.12)";
const ROSE          = "#8C2B45";
const BLUSH         = "#D49A89";
const BLUSH_SOFT    = "rgba(212,154,137,0.22)";
const CHAMPAGNE     = "#C9976A";
const CHAMPAGNE_MID = "rgba(201,151,106,0.4)";
const CHAMPAGNE_SOFT= "rgba(201,151,106,0.12)";
const GOLD_DEEP     = "#A0724A";
const PARCHMENT     = "#F9EFEA";
const IVORY         = "#FDF8F5";
const TEXT_DARK     = "#2E121B";
const TEXT_SUB      = "#845362";

const F_DISPLAY = `'Cinzel', 'Cormorant Garamond', serif`;
const F_SERIF   = `'Cormorant Garamond', 'Georgia', serif`;
const F_SCRIPT  = `'Great Vibes', cursive`;

// ─── Permanent Section Corner Flourish ───────────────────────────────────────
function SectionCorner({ pos }) {
  const isTop  = pos.includes("t");
  const isLeft = pos.includes("l");
  return (
    <div style={{
      position:"absolute",
      top:    isTop  ? 0 : "auto",
      bottom: isTop  ? "auto" : 0,
      left:   isLeft ? 0 : "auto",
      right:  isLeft ? "auto" : 0,
      width:110, height:110,
      pointerEvents:"none",
      zIndex:2,
      transform:`${!isLeft?"scaleX(-1)":""} ${!isTop?"scaleY(-1)":""}`,
    }} aria-hidden>
      <svg width="110" height="110" viewBox="0 0 110 110">
        <defs>
          <linearGradient id={`scG-${pos}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={CHAMPAGNE} stopOpacity="0.9"/>
            <stop offset="100%" stopColor={GOLD_DEEP} stopOpacity="0.3"/>
          </linearGradient>
        </defs>
        {/* Main branch */}
        <path d="M6 6 Q 6 55 55 55" stroke={`url(#scG-${pos})`} strokeWidth="1.1" fill="none"/>
        {/* Horizontal branch */}
        <path d="M6 6 Q 40 6 48 28" stroke={CHAMPAGNE_MID} strokeWidth="0.9" fill="none"/>
        <path d="M48 28 Q 58 20 66 32" stroke={CHAMPAGNE_MID} strokeWidth="0.7" fill="none"/>
        {/* Vertical branch */}
        <path d="M6 6 Q 6 38 28 48" stroke={CHAMPAGNE_MID} strokeWidth="0.9" fill="none"/>
        <path d="M28 48 Q 20 58 32 66" stroke={CHAMPAGNE_MID} strokeWidth="0.7" fill="none"/>
        {/* Leaves */}
        <ellipse cx="36" cy="18" rx="7" ry="4" transform="rotate(-35 36 18)" fill={CHAMPAGNE} opacity="0.35"/>
        <ellipse cx="52" cy="30" rx="6" ry="3.5" transform="rotate(-18 52 30)" fill={CHAMPAGNE} opacity="0.3"/>
        <ellipse cx="72" cy="34" rx="5" ry="3" transform="rotate(-5 72 34)" fill={CHAMPAGNE} opacity="0.25"/>
        <ellipse cx="18" cy="36" rx="7" ry="4" transform="rotate(55 18 36)" fill={CHAMPAGNE} opacity="0.35"/>
        <ellipse cx="30" cy="52" rx="6" ry="3.5" transform="rotate(72 30 52)" fill={CHAMPAGNE} opacity="0.3"/>
        <ellipse cx="34" cy="72" rx="5" ry="3" transform="rotate(85 34 72)" fill={CHAMPAGNE} opacity="0.25"/>
        {/* Berries/dots */}
        <circle cx="68" cy="26" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
        <circle cx="26" cy="68" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
        <circle cx="58" cy="40" r="1.5" fill={CHAMPAGNE} opacity="0.4"/>
        <circle cx="40" cy="58" r="1.5" fill={CHAMPAGNE} opacity="0.4"/>
        {/* Corner medallion */}
        <circle cx="6" cy="6" r="3.5" fill={CHAMPAGNE} opacity="0.85"/>
        <circle cx="6" cy="6" r="7" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.8"/>
        <circle cx="6" cy="6" r="11" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.5" strokeDasharray="2 3"/>
      </svg>
    </div>
  );
}

// ─── Ornamental divider ───────────────────────────────────────────────────────
function RoseDivider() {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, margin:"14px auto", justifyContent:"center" }}>
      <span style={{ width:50, height:1, background:`linear-gradient(to right, transparent, ${CHAMPAGNE_MID})` }}/>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
        {/* Rose shape */}
        <g transform="translate(16 16)">
          {[0,60,120,180,240,300].map(d => (
            <ellipse key={d} cx="0" cy="-7" rx="3.5" ry="5.5" transform={`rotate(${d})`} fill={BLUSH} opacity="0.6"/>
          ))}
          <circle r="4" fill={BURGUNDY} opacity="0.8"/>
          <circle r="2" fill={CHAMPAGNE} opacity="0.9"/>
        </g>
      </svg>
      <span style={{ width:50, height:1, background:`linear-gradient(to left, transparent, ${CHAMPAGNE_MID})` }}/>
    </div>
  );
}

// ─── Arabesque arch SVG wrapper ───────────────────────────────────────────────
function ArchFrame({ children }) {
  return (
    <div style={{ position:"relative", width:"100%", maxWidth:280, margin:"0 auto" }}>
      {/* Arch SVG overlay */}
      <svg
        viewBox="0 0 280 360"
        width="100%"
        style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:2 }}
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="archStrokeG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHAMPAGNE} stopOpacity="0.9"/>
            <stop offset="100%" stopColor={GOLD_DEEP} stopOpacity="0.4"/>
          </linearGradient>
        </defs>
        {/* Outer arch */}
        <path
          d="M 14 350 L 14 155 Q 14 18 140 14 Q 266 18 266 155 L 266 350 Z"
          fill="none" stroke="url(#archStrokeG)" strokeWidth="1.4"
        />
        {/* Inner arch */}
        <path
          d="M 26 350 L 26 158 Q 26 34 140 28 Q 254 34 254 158 L 254 350"
          fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.8"
        />
        {/* Keystone / apex ornament */}
        <g transform="translate(140 10)">
          <line x1="0" y1="0" x2="0" y2="16" stroke={CHAMPAGNE} strokeWidth="1.2"/>
          <circle cx="0" cy="-3" r="4" fill={CHAMPAGNE} opacity="0.85"/>
          <circle cx="0" cy="-3" r="8" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.8"/>
          {/* Side finials */}
          <circle cx="-16" cy="8" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
          <circle cx="16"  cy="8" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
        </g>
        {/* Base decorative band */}
        <line x1="14" y1="345" x2="266" y2="345" stroke={CHAMPAGNE_MID} strokeWidth="0.8"/>
        <line x1="24" y1="350" x2="256" y2="350" stroke={CHAMPAGNE_SOFT} strokeWidth="0.5"/>
        {/* Corner spandrel ornaments */}
        <path d="M 14 155 Q 30 120 60 110" stroke={CHAMPAGNE_MID} strokeWidth="0.7" fill="none"/>
        <circle cx="62" cy="108" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
        <path d="M 266 155 Q 250 120 220 110" stroke={CHAMPAGNE_MID} strokeWidth="0.7" fill="none"/>
        <circle cx="218" cy="108" r="2.5" fill={CHAMPAGNE} opacity="0.5"/>
      </svg>

      {/* Image */}
      <div style={{
        borderRadius:"140px 140px 12px 12px",
        overflow:"hidden",
        border:`1px solid ${CHAMPAGNE_MID}`,
        background:IVORY,
        boxShadow:`0 20px 55px ${BURGUNDY_SOFT}, 0 4px 15px rgba(109,31,52,0.08)`,
      }}>
        {children}
      </div>
    </div>
  );
}

// ─── Map pin SVG ─────────────────────────────────────────────────────────────
function MapPin() {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill={BURGUNDY} className="loc-pin" style={{ filter:`drop-shadow(0 2px 6px ${BURGUNDY_MID})` }}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
    </svg>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function LocationSection() {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8268311029277!2d103.86146057496515!3d1.2773413987103133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1904a29c3621%3A0xa19c1cb3815e1008!2sFlower%20Dome!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk";
  const directionUrl = "https://maps.app.goo.gl/YourDirectionLink";

  const prefersReducedMotion = useReducedMotion();
  const [mapLoaded, setMapLoaded] = useState(false);

  const fadeUp = {
    hidden: { opacity:0, y: prefersReducedMotion ? 0 : 22 },
    show: (i=0) => ({ opacity:1, y:0, transition:{ duration:0.85, delay:i*0.14, ease:[0.16,1,0.3,1] } }),
  };

  return (
    <section style={{
      position:"relative",
      minHeight:"100vh",
      padding:"5rem 1.5rem 4rem",
      background:`
        radial-gradient(ellipse 800px 500px at 50% 0%, rgba(109,31,52,0.07), transparent 55%),
        linear-gradient(to bottom, ${PARCHMENT} 0%, ${IVORY} 100%)
      `,
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      overflow:"hidden",
    }}>
      <style>{`
        @keyframes locFloat {
          0%,100% { transform: translateY(0px) rotate(-1deg); }
          50%      { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes locPulse {
          0%   { transform: scale(0.6); opacity:0.8; }
          100% { transform: scale(2.6); opacity:0; }
        }
        @keyframes locShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .loc-arch-wrap { animation: locFloat 9s ease-in-out infinite; }
        .loc-pulse-ring { animation: locPulse 2.4s ease-out infinite; }
        .loc-shimmer-name {
          background: linear-gradient(90deg, ${TEXT_DARK} 0%, ${TEXT_DARK} 35%, ${CHAMPAGNE} 50%, ${TEXT_DARK} 65%, ${TEXT_DARK} 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: locShimmer 5s linear infinite;
        }
        .loc-map-frame iframe {
          filter: sepia(0.25) saturate(0.85) hue-rotate(320deg) brightness(1.02);
          transition: filter 0.6s ease;
        }
        .loc-map-frame:hover iframe {
          filter: sepia(0) saturate(1) hue-rotate(0deg) brightness(1);
        }
        .loc-pin { animation: locFloat 3s ease-in-out infinite; }
        .loc-dir-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 32px;
          background: ${BURGUNDY};
          color: ${IVORY};
          border: 1px solid ${CHAMPAGNE_MID};
          border-radius: 0;
          font-family: ${F_DISPLAY};
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.25s, box-shadow 0.25s, transform 0.15s;
          position: relative;
          overflow: hidden;
        }
        .loc-dir-btn::before {
          content:'';
          position:absolute; inset:0;
          background: linear-gradient(90deg, transparent, rgba(201,151,106,0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        .loc-dir-btn:hover::before { transform: translateX(100%); }
        .loc-dir-btn:hover {
          background: ${ROSE};
          box-shadow: 0 12px 30px -8px rgba(109,31,52,0.45);
          transform: translateY(-1px);
        }
        .loc-dir-btn:active { transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          .loc-arch-wrap, .loc-pulse-ring, .loc-shimmer-name, .loc-pin { animation:none !important; }
        }
      `}</style>

      {/* ── 4 Permanent corner flourishes ── */}
      <SectionCorner pos="tl"/>
      <SectionCorner pos="tr"/>
      <SectionCorner pos="bl"/>
      <SectionCorner pos="br"/>

      {/* ── Background soft blobs ── */}
      <div aria-hidden style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
        <div style={{ position:"absolute", top:"-10%", left:"-15%", width:420, height:420, borderRadius:"50%", background:`radial-gradient(circle, rgba(212,154,137,0.07), transparent 70%)` }}/>
        <div style={{ position:"absolute", bottom:"-5%", right:"-10%", width:380, height:380, borderRadius:"50%", background:`radial-gradient(circle, rgba(109,31,52,0.07), transparent 70%)` }}/>
      </div>

      {/* ── Content container ── */}
      <div style={{ position:"relative", zIndex:3, width:"100%", maxWidth:480, display:"flex", flexDirection:"column", alignItems:"center", gap:"3.5rem" }}>

        {/* 1. Section title */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once:true, margin:"-60px" }}
          variants={fadeUp}
          style={{ textAlign:"center" }}
        >
          <div style={{ fontFamily:F_SCRIPT, fontSize:"1.4rem", color:BURGUNDY, marginBottom:6 }}>
            Join us at
          </div>
          <h2 style={{ fontFamily:F_DISPLAY, fontSize:"clamp(0.65rem,2.5vw,0.9rem)", letterSpacing:"0.45em", color:TEXT_SUB, textTransform:"uppercase", fontWeight:400, margin:"0 0 12px" }}>
            The Venue
          </h2>
          <div style={{ display:"flex", justifyContent:"center" }}>
            <RoseDivider/>
          </div>
        </motion.div>

        {/* 2. Arched illustration */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once:true, margin:"-60px" }}
          variants={fadeUp} custom={1}
          className="loc-arch-wrap"
          style={{ width:"100%", maxWidth:260, padding:"0 12px" }}
        >
          <ArchFrame>
            <img
              src={venueImg}
              alt="Venue Illustration"
              style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", display:"block" }}
            />
          </ArchFrame>
        </motion.div>

        {/* 3. Venue text */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once:true, margin:"-60px" }}
          variants={fadeUp} custom={2}
          style={{ textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}
        >
          <h3 style={{ fontFamily:F_SCRIPT, fontSize:"3rem", margin:0, lineHeight:1.1 }} className="loc-shimmer-name">
            Haidar & Kulsum
          </h3>
          <div style={{ width:56, height:1, background:CHAMPAGNE_MID, margin:"4px 0" }}/>

          <span style={{ fontFamily:F_DISPLAY, fontSize:"clamp(1.3rem,4vw,1.9rem)", color:TEXT_DARK, letterSpacing:"0.06em" }}>
            Staveley House
          </span>

          <span style={{ fontFamily:F_SERIF, fontSize:"0.85rem", color:TEXT_SUB, letterSpacing:"0.12em", textTransform:"uppercase", marginTop:4 }}>
            Pickup Street, Blackburn, BB1 1D
          </span>

          <RoseDivider/>

          {/* Attire & Parking */}
          <div style={{ display:"flex", gap:32, marginTop:4, flexWrap:"wrap", justifyContent:"center" }}>
            {[
              { title:"Attire",  val:"Formal / Garden Chic" },
              { title:"Parking", val:"Valet at main gate"   },
            ].map(d => (
              <div key={d.title} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, maxWidth:140 }}>
                <span style={{ fontFamily:F_DISPLAY, fontSize:"0.62rem", letterSpacing:"0.3em", color:CHAMPAGNE, textTransform:"uppercase" }}>
                  {d.title}
                </span>
                <span style={{ fontFamily:F_SERIF, fontSize:"0.88rem", color:TEXT_DARK, lineHeight:1.5, textAlign:"center" }}>
                  {d.val}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 4. Map */}
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once:true, margin:"-60px" }}
          variants={fadeUp} custom={3}
          style={{ width:"100%", maxWidth:400 }}
        >
          {/* Map frame with ornate border */}
          <div style={{
            padding:3,
            background:`linear-gradient(135deg, ${CHAMPAGNE_MID}, ${BLUSH_SOFT}, ${CHAMPAGNE_MID})`,
            borderRadius:6,
            boxShadow:`0 14px 40px ${BURGUNDY_SOFT}`,
          }}>
            <div style={{ padding:6, background:IVORY, borderRadius:4 }}>
              <div className="loc-map-frame" style={{
                position:"relative",
                width:"100%",
                aspectRatio:"1",
                borderRadius:2,
                overflow:"hidden",
                background:CHAMPAGNE_SOFT,
              }}>
                {!mapLoaded && (
                  <div style={{ position:"absolute", inset:0, display:"grid", placeItems:"center", background:IVORY, zIndex:10 }}>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
                      <div style={{ width:32, height:32, border:`2px solid ${CHAMPAGNE_MID}`, borderTopColor:BURGUNDY, borderRadius:"50%", animation:"spin 1s linear infinite" }}/>
                    </div>
                  </div>
                )}
                <iframe
                  src={mapUrl}
                  style={{ width:"100%", height:"100%", border:0, position:"absolute", inset:0 }}
                  allowFullScreen loading="lazy"
                  onLoad={() => setMapLoaded(true)}
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Venue Map"
                />
                {/* Animated pin overlay */}
                <div style={{ pointerEvents:"none", position:"absolute", top:"50%", left:"50%", transform:"translate(-50%, -100%)", zIndex:20 }}>
                  <div style={{ position:"relative" }}>
                    <div className="loc-pulse-ring" style={{
                      position:"absolute", left:"50%", top:"50%",
                      transform:"translate(-50%,-50%)",
                      width:28, height:28, borderRadius:"50%",
                      background:`${BURGUNDY}30`,
                    }}/>
                    <MapPin/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direction button */}
          <div style={{ display:"flex", justifyContent:"center", marginTop:20 }}>
            <div style={{ padding:1, background:`linear-gradient(135deg, ${CHAMPAGNE_MID}, ${BLUSH_SOFT}, ${CHAMPAGNE_MID})` }}>
              <a
                href={directionUrl} target="_blank" rel="noopener noreferrer"
                className="loc-dir-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width:16, height:16 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/>
                </svg>
                Open in Maps
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom spacer */}
      <div style={{ height:40 }}/>
    </section>
  );
}