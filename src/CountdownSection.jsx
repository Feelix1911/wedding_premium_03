import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Palette ──────────────────────────────────────────────────────────────────
const BURGUNDY      = "#6D1F34";
const BURGUNDY_DEEP = "#4A1523";
const BURGUNDY_MID  = "rgba(109,31,52,0.55)";
const BURGUNDY_SOFT = "rgba(109,31,52,0.12)";
const BURGUNDY_FAINT= "rgba(109,31,52,0.06)";
const ROSE          = "#8C2B45";
const BLUSH         = "#D49A89";
const BLUSH_SOFT    = "rgba(212,154,137,0.18)";
const CHAMPAGNE     = "#C9976A";
const CHAMPAGNE_MID = "rgba(201,151,106,0.4)";
const CHAMPAGNE_SOFT= "rgba(201,151,106,0.12)";
const GOLD_DEEP     = "#A0724A";
const PARCHMENT     = "#F9EFEA";
const IVORY         = "#FDF8F5";
const TEXT_DARK     = "#2E121B";
const TEXT_BODY     = "#43212C";
const TEXT_SUB      = "#845362";

const F_DISPLAY = `'Cinzel', 'Cormorant Garamond', serif`;
const F_SERIF   = `'Cormorant Garamond', 'Georgia', serif`;
const F_SCRIPT  = `'Great Vibes', cursive`;
const F_SANS    = `'Montserrat', system-ui, sans-serif`;
const EASE = [0.22, 1, 0.36, 1];

// ─── Event data ───────────────────────────────────────────────────────────────
const EVENT = {
  title: "Nikah Ceremony – The Glass Garden Conservatory, Singapore",
  location: "The Glass Garden Conservatory, Singapore",
  description: "You are warmly invited to celebrate our Nikah. Bismillah.",
  startDate: "20260912T160000",
  startDateISO: "2026-09-12T16:00:00",
  endDate: "20260912T230000",
  endDateISO: "2026-09-12T23:00:00",
};
function toGoogleUrl() {
  return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(EVENT.title)}&dates=${EVENT.startDate}/${EVENT.endDate}` +
    `&details=${encodeURIComponent(EVENT.description)}&location=${encodeURIComponent(EVENT.location)}`;
}
function toOutlookUrl() {
  return "https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent" +
    `&startdt=${encodeURIComponent(EVENT.startDateISO)}&enddt=${encodeURIComponent(EVENT.endDateISO)}` +
    `&subject=${encodeURIComponent(EVENT.title)}&location=${encodeURIComponent(EVENT.location)}` +
    `&body=${encodeURIComponent(EVENT.description)}`;
}
function toICSBlob() {
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Nikah//EN","BEGIN:VEVENT",
    `DTSTART:${EVENT.startDate}`,`DTEND:${EVENT.endDate}`,`SUMMARY:${EVENT.title}`,
    `DESCRIPTION:${EVENT.description}`,`LOCATION:${EVENT.location}`,"STATUS:CONFIRMED",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  return new Blob([ics], { type:"text/calendar;charset=utf-8" });
}

// ─── Countdown ────────────────────────────────────────────────────────────────
function useCountdown(targetDate) {
  const [time, setTime] = useState({ days:0, hours:0, minutes:0, seconds:0, done:false });
  useEffect(() => {
    function calc() {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) { setTime({ days:0,hours:0,minutes:0,seconds:0,done:true }); return; }
      setTime({ days:Math.floor(diff/86400000), hours:Math.floor((diff%86400000)/3600000),
        minutes:Math.floor((diff%3600000)/60000), seconds:Math.floor((diff%60000)/1000), done:false });
    }
    calc(); const id=setInterval(calc,1000); return ()=>clearInterval(id);
  },[targetDate]);
  return time;
}

// ─── Heart path ───────────────────────────────────────────────────────────────
const HEART_W = 200;
const HEART_H = 178;
function heartPathD(w,h) {
  const p=(x,y)=>`${(x*w).toFixed(2)},${(y*h).toFixed(2)}`;
  return [`M ${p(0.5,1)}`,`C ${p(0.18,0.74)} ${p(0,0.54)} ${p(0,0.34)}`,
    `C ${p(0,0.14)} ${p(0.2,0.02)} ${p(0.35,0.09)}`,
    `C ${p(0.44,0.15)} ${p(0.5,0.24)} ${p(0.5,0.31)}`,
    `C ${p(0.5,0.24)} ${p(0.56,0.15)} ${p(0.65,0.09)}`,
    `C ${p(0.8,0.02)} ${p(1,0.14)} ${p(1,0.34)}`,
    `C ${p(1,0.54)} ${p(0.82,0.74)} ${p(0.5,1)}`,"Z"].join(" ");
}
const HEART_CLIP = `path('${heartPathD(HEART_W,HEART_H)}')`;

// ─── Ornate frame corner ──────────────────────────────────────────────────────
function CornerFlourish({ flip=false, flipY=false, size=72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72"
      style={{ transform:`${flip?"scaleX(-1)":""} ${flipY?"scaleY(-1)":""}`, display:"block" }} aria-hidden>
      <defs>
        <linearGradient id={`cfG${flip}${flipY}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={CHAMPAGNE} stopOpacity="0.85"/>
          <stop offset="100%" stopColor={GOLD_DEEP} stopOpacity="0.4"/>
        </linearGradient>
      </defs>
      <path d="M6 6 Q 6 38 38 38" stroke={`url(#cfG${flip}${flipY})`} strokeWidth="1" fill="none"/>
      <path d="M6 6 Q 32 6 42 22" stroke={CHAMPAGNE_MID} strokeWidth="0.8" fill="none"/>
      <path d="M42 22 Q 50 18 56 28" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
      <path d="M6 6 Q 6 30 22 40" stroke={CHAMPAGNE_MID} strokeWidth="0.8" fill="none"/>
      <path d="M22 40 Q 18 50 28 56" stroke={CHAMPAGNE_MID} strokeWidth="0.65" fill="none"/>
      <ellipse cx="30" cy="14" rx="5.5" ry="3" transform="rotate(-32 30 14)" fill={CHAMPAGNE} opacity="0.32"/>
      <ellipse cx="46" cy="26" rx="4.5" ry="2.5" transform="rotate(-14 46 26)" fill={CHAMPAGNE} opacity="0.26"/>
      <ellipse cx="14" cy="30" rx="5.5" ry="3" transform="rotate(58 14 30)" fill={CHAMPAGNE} opacity="0.32"/>
      <ellipse cx="26" cy="46" rx="4.5" ry="2.5" transform="rotate(74 26 46)" fill={CHAMPAGNE} opacity="0.26"/>
      <circle cx="58" cy="22" r="2" fill={CHAMPAGNE} opacity="0.45"/>
      <circle cx="22" cy="58" r="2" fill={CHAMPAGNE} opacity="0.45"/>
      <circle cx="6"  cy="6"  r="2.8" fill={CHAMPAGNE} opacity="0.9"/>
      <circle cx="6"  cy="6"  r="5.5" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
    </svg>
  );
}

// ─── Ornate frame ─────────────────────────────────────────────────────────────
function OrnateFrame({ children }) {
  return (
    <div style={{ position:"relative", maxWidth:520, margin:"0 auto", width:"100%", background:IVORY,
      boxShadow:`0 24px 70px -20px ${BURGUNDY_SOFT}, 0 4px 20px rgba(109,31,52,0.06)` }}>
      <div style={{ position:"absolute", inset:10, border:`1px solid ${CHAMPAGNE_MID}`, pointerEvents:"none", zIndex:1 }}/>
      <div style={{ position:"absolute", inset:18, border:`0.5px solid ${BLUSH_SOFT}`, pointerEvents:"none", zIndex:1 }}/>
      <div style={{ position:"absolute", top:0, left:0, zIndex:2, pointerEvents:"none" }}><CornerFlourish/></div>
      <div style={{ position:"absolute", top:0, right:0, zIndex:2, pointerEvents:"none" }}><CornerFlourish flip/></div>
      <div style={{ position:"absolute", bottom:0, left:0, zIndex:2, pointerEvents:"none" }}><CornerFlourish flipY/></div>
      <div style={{ position:"absolute", bottom:0, right:0, zIndex:2, pointerEvents:"none" }}><CornerFlourish flip flipY/></div>
      <div style={{ position:"absolute", top:2, left:"50%", transform:"translateX(-50%)", zIndex:3, pointerEvents:"none" }}>
        <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden>
          <line x1="0" y1="10" x2="18" y2="10" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <line x1="38" y1="10" x2="56" y2="10" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <ellipse cx="28" cy="10" rx="7" ry="3.5" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <circle cx="28" cy="10" r="1.8" fill={CHAMPAGNE} opacity="0.7"/>
        </svg>
      </div>
      <div style={{ position:"absolute", bottom:2, left:"50%", transform:"translateX(-50%)", zIndex:3, pointerEvents:"none" }}>
        <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden>
          <line x1="0" y1="10" x2="18" y2="10" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <line x1="38" y1="10" x2="56" y2="10" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <ellipse cx="28" cy="10" rx="7" ry="3.5" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
          <circle cx="28" cy="10" r="1.8" fill={CHAMPAGNE} opacity="0.7"/>
        </svg>
      </div>
      <div style={{ position:"relative", zIndex:1, padding:"52px 44px 48px" }} className="ornate-inner-p03">
        {children}
      </div>
    </div>
  );
}

// ─── Ornamental Divider ───────────────────────────────────────────────────────
function Divider() {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, margin:"18px auto" }}>
      <span style={{ flex:1, height:"0.5px", background:`linear-gradient(to right, transparent, ${CHAMPAGNE_MID})` }}/>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <g transform="translate(12 12)">
          {[0,45,90,135,180,225,270,315].map((d,i)=>(
            <ellipse key={d} cx="0" cy={i%2===0?"-5.5":"-4"} rx={i%2===0?"1.6":"1.1"}
              ry={i%2===0?"3.2":"2.2"} transform={`rotate(${d})`} fill={CHAMPAGNE} opacity={i%2===0?"0.7":"0.4"}/>
          ))}
          <circle r="2" fill={BURGUNDY_DEEP}/>
          <circle r="3.2" fill="none" stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>
        </g>
      </svg>
      <span style={{ flex:1, height:"0.5px", background:`linear-gradient(to left, transparent, ${CHAMPAGNE_MID})` }}/>
    </div>
  );
}

// ─── Celebration burst ────────────────────────────────────────────────────────
const PETAL_COLORS = [BURGUNDY, ROSE, BLUSH, CHAMPAGNE, "#E8B4A0", "#C47B8A"];
function CelebrationBurst({ onDone }) {
  const particles = useMemo(()=>Array.from({length:32},(_,i)=>({
    id:i, angle:(i/32)*360+Math.random()*10,
    distance:50+Math.random()*85,
    color:PETAL_COLORS[i%PETAL_COLORS.length],
    size:4+Math.random()*7,
    shape:i%3===0?"heart":i%3===1?"circle":"rect",
    delay:Math.random()*0.16, duration:0.9+Math.random()*0.6,
  })),[]);
  useEffect(()=>{ const t=setTimeout(onDone,2000); return ()=>clearTimeout(t); },[onDone]);
  return (
    <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"visible",zIndex:30}}>
      {particles.map(p=>{
        const rad=(p.angle*Math.PI)/180;
        return <motion.div key={p.id}
          initial={{x:0,y:0,opacity:0,scale:0.3,rotate:0}}
          animate={{x:Math.cos(rad)*p.distance,y:Math.sin(rad)*p.distance,opacity:[0,1,0],scale:[0.3,1.1,0.5],rotate:360}}
          transition={{delay:p.delay,duration:p.duration,ease:"easeOut"}}
          style={{position:"absolute",left:"50%",top:"50%",width:p.size,height:p.size,background:p.color,
            borderRadius:p.shape==="circle"?"50%":p.shape==="heart"?"50% 50% 50% 50% / 60% 60% 40% 40%":"2px"}}/>;
      })}
    </div>
  );
}

// ─── Heart Date Reveal ────────────────────────────────────────────────────────
function HeartDateReveal() {
  return (
    <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{duration:0.7,ease:EASE}}
      style={{textAlign:"center",lineHeight:1,transform:"translateY(18px)",width:"100%",padding:"0 16px",boxSizing:"border-box"}}>
      <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.1,duration:0.5,ease:EASE}}
        style={{fontFamily:F_SCRIPT,fontSize:"0.85rem",color:TEXT_SUB,whiteSpace:"nowrap"}}>
        on the
      </motion.div>
      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:0.55,ease:EASE}}
        style={{fontFamily:F_DISPLAY,fontWeight:600,fontSize:"clamp(1.7rem,7vw,2.6rem)",color:TEXT_DARK,letterSpacing:"-0.02em",lineHeight:1}}>
        12
      </motion.div>
      <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.55,ease:EASE}}
        style={{fontFamily:F_DISPLAY,fontSize:"clamp(0.55rem,2vw,0.78rem)",color:BURGUNDY,letterSpacing:"0.18em",textTransform:"uppercase",marginTop:2,whiteSpace:"nowrap"}}>
        September
      </motion.div>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4,duration:0.5}}
        style={{width:24,height:"0.5px",background:CHAMPAGNE_MID,margin:"5px auto"}}/>
      <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.45,duration:0.5,ease:EASE}}
        style={{fontFamily:F_DISPLAY,fontSize:"clamp(0.55rem,1.8vw,0.72rem)",color:TEXT_BODY,letterSpacing:"0.18em",whiteSpace:"nowrap"}}>
        2026
      </motion.div>
    </motion.div>
  );
}

// ─── Heart Scratch Card ───────────────────────────────────────────────────────
function HeartScratchCard({ onRevealed }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef(null);
  const revealedRef = useRef(false);
  const checkThrottleRef = useRef(0);
  const BRUSH_R = 16;
  const THRESHOLD = 0.44;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createLinearGradient(0,0,HEART_W,HEART_H);
    grad.addColorStop(0, BURGUNDY_DEEP);
    grad.addColorStop(0.35, BURGUNDY);
    grad.addColorStop(0.65, ROSE);
    grad.addColorStop(1, BURGUNDY_DEEP);
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,HEART_W,HEART_H);
    for(let i=0;i<50;i++){
      ctx.fillStyle=`rgba(255,255,255,${0.04+Math.random()*0.08})`;
      ctx.beginPath();
      ctx.arc(Math.random()*HEART_W,Math.random()*HEART_H,Math.random()*1.2,0,Math.PI*2);
      ctx.fill();
    }
    ctx.fillStyle = "#FDF8F5";
    ctx.font = `500 9.5px ${F_SANS}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦  SCRATCH TO REVEAL  ✦", HEART_W/2, HEART_H*0.44);
    ctx.fillStyle = "rgba(253,248,245,0.7)";
    ctx.font = `400 8px ${F_SANS}`;
    ctx.fillText("our special date", HEART_W/2, HEART_H*0.44+14);
  },[]);

  const getPos = useCallback((e,canvas)=>{
    const rect=canvas.getBoundingClientRect();
    const sx=HEART_W/rect.width, sy=HEART_H/rect.height;
    if(e.touches) return {x:(e.touches[0].clientX-rect.left)*sx,y:(e.touches[0].clientY-rect.top)*sy};
    return {x:(e.clientX-rect.left)*sx,y:(e.clientY-rect.top)*sy};
  },[]);

  const checkProgress=useCallback(ctx=>{
    if(revealedRef.current) return;
    const data=ctx.getImageData(0,0,HEART_W,HEART_H).data;
    let t=0;
    for(let i=3;i<data.length;i+=16) if(data[i]<128) t++;
    if(t/(data.length/16)>=THRESHOLD){
      revealedRef.current=true;
      const c=canvasRef.current;
      if(c){c.style.transition="opacity 0.6s ease";c.style.opacity="0";setTimeout(()=>{if(c)c.style.display="none";onRevealed();},600);}
    }
  },[onRevealed]);

  const scratch=useCallback((x,y)=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const ctx=canvas.getContext("2d");
    ctx.globalCompositeOperation="destination-out";
    ctx.beginPath();
    if(lastPos.current){ctx.moveTo(lastPos.current.x,lastPos.current.y);ctx.lineTo(x,y);ctx.lineWidth=BRUSH_R*2;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();}
    ctx.arc(x,y,BRUSH_R,0,Math.PI*2);ctx.fill();
    ctx.globalCompositeOperation="source-over";
    lastPos.current={x,y};
    const now=Date.now();
    if(now-checkThrottleRef.current>140){checkThrottleRef.current=now;checkProgress(ctx);}
  },[checkProgress]);

  const onStart=useCallback(e=>{e.preventDefault();isDrawing.current=true;lastPos.current=null;const pos=getPos(e,canvasRef.current);scratch(pos.x,pos.y);},[getPos,scratch]);
  const onMove=useCallback(e=>{e.preventDefault();if(!isDrawing.current)return;const pos=getPos(e,canvasRef.current);scratch(pos.x,pos.y);},[getPos,scratch]);
  const onEnd=useCallback(()=>{isDrawing.current=false;lastPos.current=null;},[]);

  return (
    <div style={{position:"relative",width:HEART_W,height:HEART_H,margin:"0 auto"}}>
      <div style={{position:"absolute",inset:0,clipPath:HEART_CLIP,WebkitClipPath:HEART_CLIP,
        background:`linear-gradient(160deg, ${IVORY}, ${PARCHMENT})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <HeartDateReveal/>
      </div>
      <canvas ref={canvasRef} width={HEART_W} height={HEART_H}
        onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
        onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
        style={{position:"absolute",inset:0,width:HEART_W,height:HEART_H,clipPath:HEART_CLIP,WebkitClipPath:HEART_CLIP,cursor:"grab",touchAction:"none"}}/>
      <svg width={HEART_W} height={HEART_H} style={{position:"absolute",inset:0,pointerEvents:"none"}} aria-hidden>
        <path d={heartPathD(HEART_W,HEART_H)} fill="none" stroke={BURGUNDY} strokeWidth="1.4"/>
        <path d={heartPathD(HEART_W-12,HEART_H-12)} transform="translate(6 6)" fill="none" stroke={BLUSH_SOFT} strokeWidth="0.8"/>
      </svg>
    </div>
  );
}

// ─── Circular Countdown Dial ──────────────────────────────────────────────────
function CountDial({ value, label, max, index }) {
  const display = String(value).padStart(2,"0");
  const pct = value/max;
  const r = 32;
  const circ = 2*Math.PI*r;
  const dash = circ*(1-pct);
  return (
    <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}}
      transition={{delay:0.1+index*0.08,duration:0.6,ease:EASE}}
      style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7}}>
      <div className="p03-dial" style={{position:"relative"}}>
        <svg viewBox="0 0 80 80" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
          <defs>
            <linearGradient id={`dG${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={CHAMPAGNE}/>
              <stop offset="100%" stopColor={BURGUNDY}/>
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r={r} fill="none" stroke={CHAMPAGNE_SOFT} strokeWidth="3.2"/>
          <motion.circle cx="40" cy="40" r={r} fill="none" stroke={`url(#dG${label})`} strokeWidth="3.2"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
            style={{transformOrigin:"40px 40px",transform:"rotate(-90deg)"}}
            transition={{duration:0.6,ease:"easeOut"}}/>
          {Array.from({length:12}).map((_,i)=>{
            const a=(i/12)*Math.PI*2-Math.PI/2;
            return <line key={i} x1={40+38*Math.cos(a)} y1={40+38*Math.sin(a)}
              x2={40+35*Math.cos(a)} y2={40+35*Math.sin(a)}
              stroke={CHAMPAGNE_MID} strokeWidth="0.7"/>;
          })}
        </svg>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",
          background:`radial-gradient(circle at 35% 30%, ${IVORY}, ${PARCHMENT})`,
          borderRadius:"50%",
          boxShadow:`inset 0 1px 6px ${BURGUNDY_SOFT}, inset 0 -1px 2px rgba(255,255,255,0.7)`}}>
          <motion.span key={display} initial={{y:-3,opacity:0}} animate={{y:0,opacity:1}}
            transition={{duration:0.32,ease:EASE}}
            className="p03-dial-num">{display}</motion.span>
        </div>
      </div>
      <span className="p03-dial-lbl">{label}</span>
    </motion.div>
  );
}

// ─── Calendar Dropdown ────────────────────────────────────────────────────────
function CalendarDropdown({ onClose }) {
  const ref = useRef(null);
  useEffect(()=>{
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))onClose();};
    document.addEventListener("mousedown",h); return ()=>document.removeEventListener("mousedown",h);
  },[onClose]);
  function downloadICS(){const u=URL.createObjectURL(toICSBlob());const a=document.createElement("a");a.href=u;a.download="nikah-save-the-date.ics";a.click();URL.revokeObjectURL(u);onClose();}
  const opts=[
    {label:"Google Calendar",action:()=>{window.open(toGoogleUrl(),"_blank");onClose();}},
    {label:"Outlook / Office 365",action:()=>{window.open(toOutlookUrl(),"_blank");onClose();}},
    {label:"Apple Calendar (.ics)",action:downloadICS},
  ];
  return (
    <motion.div ref={ref} initial={{opacity:0,y:-8,scale:0.96}} animate={{opacity:1,y:0,scale:1}}
      exit={{opacity:0,y:-8,scale:0.96}} transition={{duration:0.2,ease:EASE}}
      style={{position:"absolute",top:"calc(100% + 10px)",left:"50%",transform:"translateX(-50%)",
        background:IVORY,border:`1px solid ${CHAMPAGNE_MID}`,borderRadius:12,
        boxShadow:`0 16px 40px -12px ${BURGUNDY_SOFT}`,minWidth:220,padding:6,zIndex:50}}>
      <div style={{fontFamily:F_SANS,fontSize:"0.6rem",letterSpacing:"0.22em",textTransform:"uppercase",color:TEXT_SUB,padding:"8px 12px 6px"}}>
        Choose calendar
      </div>
      {opts.map(opt=>(
        <button key={opt.label} onClick={opt.action}
          onMouseEnter={e=>e.currentTarget.style.background=CHAMPAGNE_SOFT}
          onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 12px",border:"none",
            background:"transparent",cursor:"pointer",textAlign:"left",borderRadius:8,
            fontFamily:F_SERIF,fontSize:"0.9rem",color:TEXT_DARK,transition:"background 0.15s"}}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={BURGUNDY} strokeWidth="1.6" strokeLinecap="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>
          </svg>
          <span>{opt.label}</span>
        </button>
      ))}
    </motion.div>
  );
}

// ─── Rose Petal ───────────────────────────────────────────────────────────────
function RosePetal({ size=14, color=BLUSH }) {
  return (
    <svg width={size} height={size*1.4} viewBox="0 0 14 20" aria-hidden>
      <path d="M7 2 C 4 6 2 11 7 18 C 12 11 10 6 7 2 Z" fill={color} opacity="0.65"/>
      <path d="M7 4 C 5.5 8 5.5 13 7 16" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" fill="none"/>
    </svg>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CountdownSection() {
  const time = useCountdown("2026-09-12T16:00:00");
  const [open, setOpen] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const handleRevealed = useCallback(()=>{setDateRevealed(true);setShowCelebration(true);},[]);
  const handleCelebrationDone = useCallback(()=>setShowCelebration(false),[]);
  const tiles = [
    {label:"Days",    value:time.days,    max:365},
    {label:"Hours",   value:time.hours,   max:24},
    {label:"Minutes", value:time.minutes, max:60},
    {label:"Seconds", value:time.seconds, max:60},
  ];

  return (
    <section style={{
      position:"relative",padding:"5rem 1.25rem 4rem",
      background:`radial-gradient(ellipse 800px 500px at 50% -5%, ${BURGUNDY_FAINT}, transparent 50%),
        linear-gradient(to bottom, ${IVORY} 0%, ${PARCHMENT} 100%)`,
      overflow:"hidden",minHeight:"100vh",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Cinzel:wght@400;500;600&family=Great+Vibes&family=Montserrat:wght@400;500;600&display=swap');

        @keyframes p03PetalDrift {
          0%   { transform: translate3d(0,-20px,0) rotate(0deg); opacity:0; }
          8%   { opacity:0.7; }
          50%  { transform: translate3d(20px,52vh,0) rotate(200deg); opacity:0.4; }
          92%  { opacity:0.2; }
          100% { transform: translate3d(-8px,104vh,0) rotate(380deg); opacity:0; }
        }
        @keyframes p03HeartGlow {
          0%,100% { filter: drop-shadow(0 0 6px rgba(140,43,69,0.18)); }
          50%     { filter: drop-shadow(0 0 18px rgba(140,43,69,0.42)); }
        }
        .p03-heart-glow { animation: p03HeartGlow 3.4s ease-in-out infinite; }

        .p03-dial {
          width: 80px; height: 80px; border-radius: 50%;
          box-shadow: 0 6px 18px -6px rgba(109,31,52,0.2), 0 2px 6px rgba(109,31,52,0.08), inset 0 1px 0 rgba(255,255,255,0.8);
          border: 1px solid ${CHAMPAGNE_SOFT};
        }
        .p03-dial-num { font-family: ${F_DISPLAY}; font-weight:600; color:${TEXT_DARK}; font-size:1.25rem; letter-spacing:-0.02em; }
        .p03-dial-lbl { font-family: ${F_SANS}; font-size:0.52rem; letter-spacing:0.22em; text-transform:uppercase; color:${TEXT_SUB}; font-weight:500; }
        @media(max-width:360px){
          .p03-dial{width:58px;height:58px;} .p03-dial-num{font-size:0.9rem;} .p03-dial-lbl{font-size:0.44rem;}
        }
        @media(min-width:361px) and (max-width:420px){
          .p03-dial{width:68px;height:68px;} .p03-dial-num{font-size:1.05rem;} .p03-dial-lbl{font-size:0.48rem;}
        }

        .p03-dials-row { display:flex; align-items:flex-start; justify-content:center; gap:16px; flex-wrap:nowrap; }
        @media(max-width:360px){ .p03-dials-row{gap:8px;} }
        @media(min-width:361px) and (max-width:480px){ .p03-dials-row{gap:10px;} }

        .ornate-inner-p03 { padding:52px 44px 48px; }
        @media(max-width:420px){ .ornate-inner-p03{padding:46px 18px 40px;} }

        .p03-cal-btn {
          display:inline-flex; align-items:center; gap:10px; padding:11px 26px;
          border-radius:999px; border:1px solid ${CHAMPAGNE_MID};
          background:transparent; color:${BURGUNDY}; font-family:${F_SANS};
          font-size:0.7rem; font-weight:500; letter-spacing:0.22em; text-transform:uppercase;
          cursor:pointer; transition:background 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .p03-cal-btn:hover { background:${CHAMPAGNE_SOFT}; transform:translateY(-1px); box-shadow:0 6px 18px -8px rgba(201,151,106,0.35); }

        @media(prefers-reduced-motion:reduce){ *,*::before,*::after{animation:none!important;transition:none!important;} }
      `}</style>

      {/* Falling rose petals */}
      <div aria-hidden style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
        {[{l:"6%",d:"0s",s:13,c:BLUSH},{l:"83%",d:"4s",s:10,c:ROSE},{l:"44%",d:"9s",s:9,c:CHAMPAGNE},
          {l:"64%",d:"15s",s:11,c:BLUSH},{l:"22%",d:"20s",s:12,c:ROSE},{l:"90%",d:"12s",s:8,c:BLUSH}
        ].map((p,i)=>(
          <div key={i} style={{position:"absolute",top:"-20px",left:p.l,
            animation:`p03PetalDrift ${20+i*3}s linear infinite`,animationDelay:p.d}}>
            <RosePetal size={p.s} color={p.c}/>
          </div>
        ))}
      </div>

      {/* Main ornate frame */}
      <OrnateFrame>
        <motion.div initial="hidden" animate="show"
          variants={{hidden:{},show:{transition:{staggerChildren:0.08,delayChildren:0.05}}}}>

          {/* Bismillah */}
          <motion.div variants={{hidden:{opacity:0,y:8},show:{opacity:1,y:0,transition:{duration:0.6,ease:EASE}}}}
            style={{textAlign:"center",fontFamily:F_SCRIPT,fontSize:"1.45rem",color:BURGUNDY,marginBottom:4}}>
            Bismillah ir-Rahman ir-Rahim
          </motion.div>

          {/* Title */}
          <motion.h2 variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0,transition:{duration:0.7,ease:EASE}}}}
            style={{textAlign:"center",fontFamily:F_DISPLAY,fontWeight:500,
              fontSize:"clamp(1.4rem,3.8vw,2rem)",letterSpacing:"0.3em",textTransform:"uppercase",color:TEXT_DARK,margin:"8px 0 0"}}>
            Save the Date
          </motion.h2>

          <motion.div variants={{hidden:{opacity:0},show:{opacity:1,transition:{duration:0.6}}}}><Divider/></motion.div>

          {/* Heart scratch section */}
          <motion.div variants={{hidden:{opacity:0,y:14},show:{opacity:1,y:0,transition:{duration:0.7,ease:EASE}}}}
            style={{textAlign:"center",margin:"8px 0 0"}}>
            <div style={{fontFamily:F_SCRIPT,fontSize:"1.2rem",color:BURGUNDY,marginBottom:18}}>
              A date close to our hearts
            </div>

            {/* Heart area — fixed container with explicit height */}
            <div style={{position:"relative",display:"inline-block"}}>
              <AnimatePresence>
                {showCelebration && <CelebrationBurst onDone={handleCelebrationDone}/>}
              </AnimatePresence>
              <AnimatePresence mode="wait">
                {!dateRevealed ? (
                  <motion.div key="card" exit={{opacity:0,scale:0.95}} transition={{duration:0.4}}>
                    <HeartScratchCard onRevealed={handleRevealed}/>
                  </motion.div>
                ) : (
                  <motion.div key="revealed" initial={{opacity:0,scale:0.92}} animate={{opacity:1,scale:1}}
                    transition={{duration:0.7,ease:EASE}} className="p03-heart-glow"
                    style={{position:"relative",width:HEART_W,height:HEART_H,margin:"0 auto"}}>
                    {/* Soft radial halo — does NOT bleed below */}
                    <div style={{position:"absolute",inset:"-14px -14px 0 -14px",borderRadius:"50% 50% 0 0",
                      background:`radial-gradient(ellipse at 50% 40%, ${BLUSH_SOFT}, transparent 70%)`,pointerEvents:"none"}}/>
                    <div style={{position:"absolute",inset:0,clipPath:HEART_CLIP,WebkitClipPath:HEART_CLIP,
                      background:`linear-gradient(160deg, ${IVORY}, ${PARCHMENT})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <HeartDateReveal/>
                    </div>
                    <svg width={HEART_W} height={HEART_H} style={{position:"absolute",inset:0,pointerEvents:"none"}} aria-hidden>
                      <path d={heartPathD(HEART_W,HEART_H)} fill="none" stroke={BURGUNDY} strokeWidth="1.4"/>
                      <path d={heartPathD(HEART_W-12,HEART_H-12)} transform="translate(6 6)" fill="none" stroke={BLUSH_SOFT} strokeWidth="0.8"/>
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* "Saturday" text — proper clearance from heart */}
            <AnimatePresence>
              {dateRevealed && (
                <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                  transition={{delay:0.6,duration:0.55,ease:EASE}}
                  style={{fontFamily:F_SCRIPT,fontSize:"1.15rem",color:TEXT_SUB,marginTop:28,display:"block"}}>
                  Saturday — mark it with love
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Venue */}
          <motion.div variants={{hidden:{opacity:0,y:10},show:{opacity:1,y:0,transition:{duration:0.6,ease:EASE}}}}
            style={{textAlign:"center",margin:"22px 0 4px",fontFamily:F_SERIF,color:TEXT_SUB,
              fontSize:"clamp(0.6rem,1.8vw,0.78rem)",letterSpacing:"0.14em",textTransform:"uppercase"}}>
            The Glass Garden Conservatory
          </motion.div>

          <motion.div variants={{hidden:{opacity:0},show:{opacity:1,transition:{duration:0.5}}}}><Divider/></motion.div>

          {/* Countdown dials */}
          {time.done ? (
            <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.7,ease:EASE}}
              style={{textAlign:"center",fontFamily:F_DISPLAY,fontSize:"1.3rem",color:BURGUNDY,
                letterSpacing:"0.18em",textTransform:"uppercase",padding:"18px 0"}}>
              Mabrook! The Nikah Day Has Arrived
            </motion.div>
          ) : (
            <motion.div variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0,transition:{duration:0.7,ease:EASE}}}}
              style={{padding:"8px 0 14px"}}>
              <div className="p03-dials-row">
                {tiles.map((t,i)=><CountDial key={t.label} value={t.value} label={t.label} max={t.max} index={i}/>)}
              </div>
            </motion.div>
          )}

          {/* Calendar button */}
          <motion.div variants={{hidden:{opacity:0,y:10},show:{opacity:1,y:0,transition:{duration:0.6,ease:EASE}}}}
            style={{position:"relative",display:"flex",justifyContent:"center",marginTop:18}}>
            <button className="p03-cal-btn" onClick={()=>setOpen(v=>!v)} aria-haspopup="true" aria-expanded={open}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={BURGUNDY} strokeWidth="1.8" strokeLinecap="round">
                <rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>
              </svg>
              Add to my calendar
              <motion.svg animate={{rotate:open?180:0}} transition={{duration:0.25}} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={BURGUNDY} strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 9l6 6 6-6"/>
              </motion.svg>
            </button>
            <AnimatePresence>{open&&<CalendarDropdown onClose={()=>setOpen(false)}/>}</AnimatePresence>
          </motion.div>

        </motion.div>
      </OrnateFrame>
    </section>
  );
}
