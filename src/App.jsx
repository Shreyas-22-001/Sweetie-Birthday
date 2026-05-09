import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";

// ============================================================
// 💕 CUSTOMIZE HERE
// ============================================================
const HER_NAME = "Jeevitha Sweetie";
const SONG_TITLE = "Our Song 🎵";
const AUDIO_URL = "https://www.bgmringtones.com/wp-content/uploads/2025/08/Dude-Metro-Proposal-BGM.mp3"; // 👈 REPLACE with your own romantic MP3 URL!
// ============================================================

const NightCtx = createContext(false);
const useNight = () => useContext(NightCtx);

// ── Data ──────────────────────────────────────────────────────
const LOVE_REASONS = [
  "Your smile could light up the darkest room", "The way your eyes sparkle when you're excited",
  "How you laugh at your own jokes before finishing them", "Your incredible strength when life gets hard",
  "The warmth you give everyone around you", "How you make ordinary moments feel magical",
  "Your passion for everything you love", "The way you hold my hand a little tighter",
  "Your kindness to strangers and little animals", "How you dance when you think no one's watching",
  "The sound of your voice saying my name", "Your infectious, unstoppable laughter",
  "How you always know exactly what to say", "Your beautiful, creative mind",
  "The way you scrunch your nose when you're thinking", "How you make every place feel like home",
  "Your courage to be unapologetically yourself", "The deep way you care for others",
  "How you find beauty in small, quiet things", "Your dreams and the fire with which you chase them",
  "The way you smell like everything I love", "How you still make my heart race",
  "Your patience with me on my worst days", "The way you light up talking about your passions",
  "How your hugs feel like the safest place on earth", "Your ability to make any day better",
  "The way you look at me like I'm your whole world", "How you remember the little things that matter",
  "Your honesty, even when it's hard", "The way you make silence feel comfortable",
  "How you inspire me to be a better person", "Your love for little adventures",
  "The way you hum softly when you're happy", "How you handle everything with grace",
  "Your heart — so big, so beautiful, so pure", "The way you say goodnight",
  "How you make ordinary Tuesdays feel special", "Your resilience through every storm",
  "The way your face lights up with surprise", "How you love with your whole heart",
  "Your creativity and unique way of seeing the world", "The way you always root for the underdog",
  "How you always keep your promises", "Your gentle, generous spirit",
  "The way you make me feel so understood", "How you turn my bad days into good ones",
  "Your unwavering belief in us", "The way every adventure is better with you",
  "How you've changed me for the better", "Simply because you are you — and that is everything",
];

const MEMORIES = [
  { id: 1, side: "left", date: "The Beginning", emoji: "✨", img: import.meta.env.BASE_URL + "img1.jpeg", title: "When you took my shirt", desc: "Est chanag ithu u were asking give me your shirt i wanna take home so i gave my pu shirt 😂, and ur friends said who will give pu one still u were defending shut up he gave me his shirt." },
  { id: 2, side: "right", date: "Ice Cream Date?", emoji: "🌸", img: import.meta.env.BASE_URL + "img2.jpeg", title: "Butterflies & Laughter", desc: "We have went so many places like so many but truffles day ill cherish all the time, it was so perfect spending time with you that dayy ummaahhhhh" },
  { id: 3, side: "left", date: "Good Dayyyy", emoji: "🗺️", img: import.meta.env.BASE_URL + "img3.jpeg", title: "Actual last day of our college", desc: "Previous day i fought so much i almost lost my voice, next day the last exam day , u were with meeee only with meeee, we ate we did the actual talking that day in ur pg road, then again we went for ur polar bear its cute isnt it." },
  { id: 4, side: "right", date: "The Temple Run", emoji: "☕", img: import.meta.env.BASE_URL + "img4.jpeg", title: "Annoying ending", desc: "That day the start was very good and we watched our movie at orion mall and bob heheehe u bought me burgers but after the temple ur drama started so fuuu(ummaahhhhh)" },
  { id: 5, side: "left", date: "Getting Through It", emoji: "💪", img: import.meta.env.BASE_URL + "img5.jpeg", title: "Supercalifragilisticexpialidocious", desc: "No Paragraphs  I LIKEEEE THIS PICTURE aste" },
  { id: 6, side: "right", date: "Today", emoji: "🎂", img: import.meta.env.BASE_URL + "img6.jpeg", title: "Your Special Day", desc: "Every year with you is my favourite yet. Happy Birthday, my love. Here's to forever with you." },
];

const TRIVIA = [
  {
    id: 1, q: "What's our favourite thing to do when we are home alone?",
    opts: ["Binge watch movies 🎬", "Cook together 🍳", "Kissingggg💋", "Nap until noon 😴"],
    correct: 2, fact: "We are just babies who love kissing each other😘 and your nap comes second😂"
  },
  {
    id: 2, q: "What's the first meal we ever cooked together?",
    opts: ["Paneer gravy with rotiss 🍝", "Pancake Sunday 🥞", "Stir-fry chaos 🥢", "Burnt grilled cheese 🧀"],
    correct: 0, fact: "You said  i cook goood and u r so proud of it hehheehehe 😄"
  },
  {
    id: 3, q: "What's the first thing I notice when I wake up next to you?",
    opts: ["Need coffee ☕", "She's so beautiful 😍", "Don't wake her up 🤫", "All of the above 💕"],
    correct: 3, fact: "Trick question — it truly is all three, every single morning without fail 💗"
  },
  {
    id: 4, q: "What do u like in me most?",
    opts: ["Shreyas 😇", "MEeee 😜", "Again MEEEEEEEEEEE 😂", "Shreyas PART 2☀️🌙"],
    correct: [0, 1, 2, 3], fact: "I'm genuinely the best version of myself because of you. You're my biggest upgrade 🌟"
  },
];

const COUPONS = [

  { icon: "🍽️", title: "Your Favourite Dinner", desc: "I'm cooking your absolute favourite meal, candles included. Wine? Obviously. Dessert? Always. 🕯️" },
  { icon: "🎬", title: "Cinema Night In", desc: "Full movie marathon, your picks only, with all your favourite snacks. No complaints from me! 🍿" },
];

function makeConfetti(n = 130) {
  const c = ["#FFB6C1", "#C9748F", "#E8D5F5", "#FFDAB9", "#FFD700", "#FF69B4", "#DDA0DD", "#FFB347", "#98FB98"];
  return Array.from({ length: n }, (_, i) => ({
    id: i, left: Math.random() * 100, color: c[i % c.length],
    w: 5 + Math.random() * 9, h: 8 + Math.random() * 12,
    delay: Math.random() * 2.8, dur: 2.4 + Math.random() * 3,
    circle: Math.random() > .5, rot: Math.random() * 360,
  }));
}

// ── Global styles injector ────────────────────────────────────
function GlobalStyles({ night }) {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
    if (window.matchMedia('(pointer: fine)').matches) document.body.style.cursor = "none";
    document.body.style.overflowX = "hidden";

    const style = document.createElement("style");
    style.id = "bday-styles";
    style.textContent = `
      *{box-sizing:border-box;margin:0;padding:0;}
      @media (pointer: fine) {
        body, a, button, input { cursor:none!important; }
      }

      @keyframes floatUp{0%{transform:translateY(100vh) scale(.5);opacity:0}10%{opacity:.7}90%{opacity:.5}100%{transform:translateY(-120px) scale(1);opacity:0}}
      @keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
      @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
      @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-18px) rotate(8deg)}}
      @keyframes shimmer{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:1;transform:scale(1.35);filter:drop-shadow(0 0 10px gold)}}
      @keyframes heartbeat{0%,100%{transform:scale(1)}14%{transform:scale(1.35)}28%{transform:scale(1)}42%{transform:scale(1.25)}70%{transform:scale(1)}}
      @keyframes confettiFall{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}
      @keyframes waveform{0%,100%{height:4px}50%{height:22px}}
      @keyframes glow{0%,100%{box-shadow:0 0 12px rgba(201,116,143,.25)}50%{box-shadow:0 0 28px rgba(201,116,143,.55),0 0 50px rgba(201,116,143,.2)}}
      @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
      @keyframes revealLetter{from{opacity:0;transform:translateY(60px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes unlockBounce{0%{transform:scale(1)}20%{transform:scale(1.22) rotate(-10deg)}40%{transform:scale(1.22) rotate(10deg)}60%{transform:scale(1.1) rotate(-5deg)}80%{transform:scale(1.06) rotate(3deg)}100%{transform:scale(1)}}
      @keyframes shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-9px)}30%{transform:translateX(8px)}45%{transform:translateX(-7px)}60%{transform:translateX(6px)}75%{transform:translateX(-4px)}90%{transform:translateX(3px)}}
      @keyframes popIn{0%{transform:scale(0.5);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
      @keyframes twinkle{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1.3)}}
      @keyframes shootingStar{0%{transform:translate(0,0) rotate(-35deg);opacity:1;width:0}30%{opacity:1;width:120px}100%{transform:translate(350px,200px) rotate(-35deg);opacity:0;width:60px}}
      @keyframes moonFloat{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-12px) rotate(5deg)}}
      @keyframes orbPulse{0%,100%{transform:scale(1) translate(0,0);opacity:.38}50%{transform:scale(1.18) translate(10px,-8px);opacity:.55}}
      @keyframes petalBloom{0%{transform:scale(0) rotate(-30deg);opacity:0}60%{transform:scale(1.15) rotate(5deg);opacity:1}100%{transform:scale(1) rotate(0deg);opacity:1}}
      @keyframes stemGrow{from{transform:scaleY(0);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}
      @keyframes leafAppear{0%{transform:scale(0) rotate(-45deg);opacity:0}100%{transform:scale(1) rotate(0deg);opacity:1}}
      @keyframes scratchShimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
      @keyframes nightTransition{from{opacity:0}to{opacity:1}}
      @keyframes teddyFloat{0%,100%{transform:translateY(0) rotate(-3deg)}25%{transform:translateY(-15px) rotate(3deg)}50%{transform:translateY(-8px) rotate(-2deg)}75%{transform:translateY(-20px) rotate(4deg)}}
      @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
      @keyframes wiggle{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
      @keyframes hugPulse{0%,100%{transform:scale(1)}30%{transform:scale(1.25)}60%{transform:scale(0.95)}}
      @keyframes promiseSlide{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
      @keyframes bearWave{0%,100%{transform:rotate(0deg)}10%{transform:rotate(14deg)}20%{transform:rotate(-8deg)}30%{transform:rotate(14deg)}40%{transform:rotate(-4deg)}50%{transform:rotate(10deg)}60%{transform:rotate(0deg)}}
      @keyframes sparkleRotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      @keyframes cuteSlideIn{from{opacity:0;transform:translateY(30px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
      @keyframes squeezeBounce{0%{transform:scale(1)}25%{transform:scale(1.15,0.88)}50%{transform:scale(0.92,1.08)}75%{transform:scale(1.05,0.97)}100%{transform:scale(1)}}

      .flip-card{perspective:1000px;cursor:none}
      .flip-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.4,0,.2,1)}
      .flip-card.flipped .flip-inner{transform:rotateY(180deg)}
      .flip-front,.flip-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;display:flex;align-items:center;justify-content:center;padding:10px;text-align:center}
      .flip-back{transform:rotateY(180deg)}

      .polaroid{will-change:transform;}
      .tl-left{opacity:0;transform:translateX(-80px) rotate(-2.5deg);transition:opacity .85s ease,transform .85s cubic-bezier(.34,1.56,.64,1)}
      .tl-right{opacity:0;transform:translateX(80px) rotate(2deg);transition:opacity .85s ease,transform .85s cubic-bezier(.34,1.56,.64,1)}
      .tl-left.vis{opacity:1;transform:translateX(0) rotate(-1deg)}
      .tl-right.vis{opacity:1;transform:translateX(0) rotate(1deg)}

      .glass{background:rgba(255,255,255,.28);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.45)}
      .glassrose{background:rgba(255,240,245,.65);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(201,116,143,.22)}
      .glassnight{background:rgba(30,5,70,.55);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(180,100,240,.25)}

      .btnpulse:hover{transform:translateY(-3px);box-shadow:0 10px 30px rgba(201,116,143,.45)!important}
      .btnpulse:active{transform:scale(.95)}
      .tapbtn{transition:transform .2s ease}
      .tapbtn:active{transform:scale(.84)}
      .shake-anim{animation:shake .45s ease both!important}
      .pop-anim{animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both}

      ::-webkit-scrollbar{width:5px}
      ::-webkit-scrollbar-track{background:${night ? "#0a0118" : "#FFF0F5"}}
      ::-webkit-scrollbar-thumb{background:linear-gradient(${night ? "#9333ea,#6b21a8" : "#FFB6C1,#C9748F"});border-radius:9px}
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(link);
      document.body.style.cursor = "";
      const s = document.getElementById("bday-styles");
      if (s) document.head.removeChild(s);
    };
  }, []);
  return null;
}

// ── Custom Cursor with sparkle trail ─────────────────────────
function CustomCursor({ night }) {
  const cvs = useRef(null);
  const pts = useRef([]);
  const pos = useRef({ x: -200, y: -200 });
  const raf = useRef(null);

  useEffect(() => {
    const canvas = cvs.current;
    const ctx = canvas.getContext("2d");
    if (window.matchMedia('(pointer: coarse)').matches) {
      canvas.style.display = "none";
      return;
    }
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const SPARKLES = ["✦", "✧", "⋆", "·", "♡", "*"];
    const DAY_COLS = ["#FFB6C1", "#FFD700", "#FF69B4", "#DDA0DD", "#FFB347", "#fff"];
    const NIGHT_COLS = ["#c084f5", "#818cf8", "#f0abfc", "#e879f9", "#a855f7", "#fff"];

    const onMove = e => {
      pos.current = { x: e.clientX, y: e.clientY };
      for (let i = 0; i < 3; i++) {
        const cols = night ? NIGHT_COLS : DAY_COLS;
        pts.current.push({
          x: e.clientX + (Math.random() - .5) * 16,
          y: e.clientY + (Math.random() - .5) * 16,
          vx: (Math.random() - .5) * 2.2,
          vy: -Math.random() * 2.4 - .3,
          life: 1, size: 8 + Math.random() * 10,
          char: SPARKLES[Math.floor(Math.random() * SPARKLES.length)],
          col: cols[Math.floor(Math.random() * cols.length)],
          rot: Math.random() * 360,
        });
      }
    };
    window.addEventListener("mousemove", onMove);

    const accentDay = "rgba(201,116,143,0.9)";
    const accentNight = "rgba(192,132,252,0.9)";
    const ringDay = "rgba(201,116,143,0.3)";
    const ringNight = "rgba(192,132,252,0.35)";

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x, y } = pos.current;

      // Outer ring
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.strokeStyle = night ? ringNight : ringDay;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Inner dot
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = night ? accentNight : accentDay;
      ctx.fill();

      // Sparkle particles
      pts.current = pts.current.filter(p => p.life > .04);
      pts.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life -= 0.032;
        p.rot += 3;
        ctx.save();
        ctx.globalAlpha = p.life * .95;
        ctx.fillStyle = p.col;
        ctx.font = `${p.size}px serif`;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillText(p.char, -p.size / 2, p.size / 2);
        ctx.restore();
      });

      raf.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [night]);

  return <canvas ref={cvs} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 99999 }} />;
}

// ── Day / Night Toggle ────────────────────────────────────────
function DayNightToggle({ night, onToggle }) {
  return (
    <button onClick={onToggle} title={night ? "Switch to Day Mode" : "Switch to Night Mode"}
      style={{ position: "fixed", top: 20, right: 20, zIndex: 1000, border: "none", background: "none", cursor: "none", padding: 0 }}>
      <div style={{
        width: 68, height: 34, borderRadius: 17, position: "relative", transition: "background .5s ease",
        background: night ? "linear-gradient(135deg,#1e0547,#2d1060)" : "linear-gradient(135deg,#87CEEB,#FDB97D)",
        boxShadow: night ? "0 0 18px rgba(147,51,234,.5),inset 0 1px rgba(255,255,255,.1)" : "0 4px 14px rgba(0,0,0,.15)",
        border: night ? "1px solid rgba(192,132,252,.35)" : "1px solid rgba(255,255,255,.6)",
      }}>
        {/* Stars in night mode */}
        {night && [12, 28, 18].map((l, i) => (
          <div key={i} style={{
            position: "absolute", left: l, top: [8, 20, 14][i], width: [3, 2, 2][i], height: [3, 2, 2][i],
            borderRadius: "50%", background: "white", opacity: .8, animation: `twinkle ${1.5 + i * .4}s ${i * .3}s ease-in-out infinite`
          }} />
        ))}
        {/* Sun/Moon knob */}
        <div style={{
          position: "absolute", top: 3, left: night ? 36 : 3, width: 28, height: 28, borderRadius: "50%",
          transition: "left .4s cubic-bezier(.34,1.56,.64,1), background .4s ease",
          background: night ? "linear-gradient(135deg,#f0e68c,#fffacd)" : "linear-gradient(135deg,#FFD700,#FFA500)",
          boxShadow: night ? "0 0 10px rgba(240,230,140,.7),0 2px 6px rgba(0,0,0,.3)" : "0 0 10px rgba(255,200,0,.7),0 2px 6px rgba(0,0,0,.15)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
        }}>
          {night ? "🌙" : "☀️"}
        </div>
      </div>
    </button>
  );
}

// ── Star Field (night only) ────────────────────────────────────
function StarField() {
  const stars = useRef(Array.from({ length: 160 }, (_, i) => ({
    id: i, left: Math.random() * 100, top: Math.random() * 100,
    sz: 0.6 + Math.random() * 2, op: 0.3 + Math.random() * .7,
    dur: 1.8 + Math.random() * 3, delay: Math.random() * 4,
  }))).current;

  const [shootIdx, setShootIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setShootIdx(i => i + 1), 4500);
    return () => clearInterval(t);
  }, []);

  const shootPos = [
    { top: "12%", left: "70%" },
    { top: "22%", left: "15%" },
    { top: "8%", left: "45%" },
    { top: "30%", left: "80%" },
  ];
  const shoot = shootPos[shootIdx % shootPos.length];

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", animation: "nightTransition .8s ease" }}>
      {/* Moon */}
      <div style={{
        position: "absolute", top: 65, right: 75, fontSize: 42,
        filter: "drop-shadow(0 0 22px rgba(255,255,200,.7))",
        animation: "moonFloat 7s ease-in-out infinite", userSelect: "none"
      }}>🌙</div>
      {/* Stars */}
      {stars.map(s => (
        <div key={s.id} style={{
          position: "absolute", left: `${s.left}%`, top: `${s.top}%`,
          width: s.sz, height: s.sz, borderRadius: "50%", background: "white",
          opacity: s.op, animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`
        }} />
      ))}
      {/* Shooting star */}
      <div key={shootIdx} style={{
        position: "absolute", ...shoot, height: 2, background: "linear-gradient(to right,transparent,white,rgba(255,255,255,0))",
        borderRadius: 2, animation: "shootingStar 1.2s ease-out forwards", opacity: 0
      }} />
    </div>
  );
}

// ── Flower Bloom Loader ────────────────────────────────────────
function Loader({ progress }) {
  const bloomed = progress >= 100;
  // Petal configs: [cx,cy,rotation for each petal]
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "linear-gradient(135deg,#FFF0F5,#FFE4EC,#F5E6FF)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
    }}>

      <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 10, letterSpacing: 5, color: "#C9748F", marginBottom: 32, opacity: .7 }}>
        BLOOMING WITH LOVE
      </p>

      {/* Animated flower */}
      <div style={{ position: "relative", width: 160, height: 180, marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg viewBox="-80 -90 160 180" width="160" height="180" style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="petalG" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#FFD9E8" /><stop offset="100%" stopColor="#C9748F" />
            </radialGradient>
            <radialGradient id="centerG" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#FFD700" /><stop offset="100%" stopColor="#FFA500" />
            </radialGradient>
          </defs>

          {/* Stem */}
          {progress > 5 && (
            <line x1="0" y1="20" x2="0" y2="80" stroke="#7CB97E" strokeWidth="4" strokeLinecap="round"
              style={{ transformOrigin: "0 80px", animation: "stemGrow .8s cubic-bezier(.34,1.56,.64,1) .2s both" }} />
          )}
          {/* Leaves */}
          {progress > 15 && (
            <>
              <ellipse cx="-18" cy="50" rx="18" ry="9" fill="#7CB97E" transform="rotate(-30,-18,50)"
                style={{ transformOrigin: "-18px 50px", animation: "leafAppear .6s cubic-bezier(.34,1.56,.64,1) .8s both", opacity: 0 }} />
              <ellipse cx="18" cy="60" rx="18" ry="9" fill="#7CB97E" transform="rotate(25,18,60)"
                style={{ transformOrigin: "18px 60px", animation: "leafAppear .6s cubic-bezier(.34,1.56,.64,1) 1s both", opacity: 0 }} />
            </>
          )}
          {/* Petals */}
          {petals.map((angle, i) => {
            const threshold = 20 + i * 10;
            if (progress < threshold) return null;
            const rad = angle * Math.PI / 180;
            const px = Math.sin(rad) * 24, py = -Math.cos(rad) * 24;
            return (
              <ellipse key={i} cx={px} cy={py} rx="16" ry="26" fill="url(#petalG)"
                transform={`rotate(${angle},${px},${py})`} opacity=".92"
                style={{
                  transformOrigin: `${px}px ${py}px`,
                  animation: `petalBloom .7s cubic-bezier(.34,1.56,.64,1) ${.2 + i * .08}s both`,
                  filter: bloomed ? "drop-shadow(0 0 6px rgba(201,116,143,.5))" : "none"
                }} />
            );
          })}
          {/* Center */}
          {progress > 60 && (
            <circle cx="0" cy="0" r="14" fill="url(#centerG)"
              style={{
                animation: "petalBloom .5s cubic-bezier(.34,1.56,.64,1) 1.2s both",
                filter: bloomed ? "drop-shadow(0 0 10px rgba(255,200,0,.7))" : "none"
              }} />
          )}
          {bloomed && <text x="0" y="4" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">✨</text>}
        </svg>
      </div>

      {/* Progress bar */}
      <div style={{ width: 200, height: 4, background: "rgba(201,116,143,.15)", borderRadius: 99, overflow: "hidden", marginBottom: 18 }}>
        <div style={{
          height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#FFB6C1,#C9748F,#DDA0DD)",
          borderRadius: 99, transition: "width .1s ease"
        }} />
      </div>
      <p style={{ fontFamily: "Dancing Script,cursive", fontSize: 22, color: "#C9748F" }}>
        {progress < 35 ? "A flower blooms just for you…" : progress < 75 ? "Almost ready, my love…" : "Here we go! 🌸"}
      </p>
    </div>
  );
}

// ── Floating particles ─────────────────────────────────────────
function Particles({ night }) {
  const day = ["💗", "🌸", "✨", "💫", "🌺", "💕", "⭐", "🌷"];
  const nite = ["💜", "⭐", "✨", "🌟", "💫", "🌙", "✦", "⋆"];
  const items = useRef(Array.from({ length: 22 }, (_, i) => ({
    id: i, em: (night ? nite : day)[i % 8],
    left: (i * 4.7) % 100, sz: 14 + (i % 4) * 4, dur: 6 + (i % 5) * 2, delay: -(i % 9) * 1.3
  }))).current;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {items.map(p => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.left}%`, bottom: -50,
          fontSize: p.sz, animation: `floatUp ${p.dur}s ${p.delay}s linear infinite`,
          opacity: .5, userSelect: "none", filter: night ? "drop-shadow(0 0 4px rgba(192,132,252,.4))" : "none"
        }}>
          {night ? (["⭐", "✨", "💜", "🌟", "💫", "🌙", "✦", "⋆"][p.id % 8]) : p.em}
        </div>
      ))}
    </div>
  );
}

// ── Hidden golden heart ────────────────────────────────────────
function GoldenHeart({ index, found, onFind, top, side, offset }) {
  if (found) return null;
  const pos = {
    position: "fixed", top, zIndex: 50, cursor: "none", fontSize: 26,
    animation: "shimmer 2.8s ease-in-out infinite", userSelect: "none",
    filter: "drop-shadow(0 0 6px gold)"
  };
  if (side === "right") pos.right = offset; else pos.left = offset;
  return <div style={pos} onClick={() => onFind(index)} title="You found a hidden heart! 💛">💛</div>;
}

// ── Music player ───────────────────────────────────────────────
function MusicPlayer({ playing, onToggle, night }) {
  const bg = night ? "rgba(40,8,80,.65)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";
  const ac = night ? "#c084f5" : "#C9748F";
  const dk = night ? "#9333ea" : "#8B3252";
  return (
    <div onClick={onToggle} className="tapbtn btnpulse"
      style={{
        display: "inline-flex", alignItems: "center", gap: 14, padding: "11px 22px", borderRadius: 50,
        cursor: "none", background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        border: `1px solid ${br}`, boxShadow: "0 8px 28px rgba(201,116,143,.18)",
        animation: "glow 3s ease infinite", transition: "all .3s ease"
      }}>
      <div style={{
        width: 38, height: 38, borderRadius: "50%",
        background: night ? "linear-gradient(135deg,#7e22ce,#9333ea)" : "linear-gradient(135deg,#C9748F,#8B3252)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "white",
        boxShadow: `0 4px 14px ${night ? "rgba(147,51,234,.5)" : "rgba(201,116,143,.4)"}`, flexShrink: 0
      }}>
        {playing ? "⏸" : "▶"}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 3, height: 26 }}>
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} style={{
            width: 3, borderRadius: 2, background: `linear-gradient(to top,${ac},${ac}88)`,
            ...(playing ? { animation: `waveform ${.35 + (i % 4) * .14}s ${i * .07}s ease-in-out infinite alternate` } : { height: 4 })
          }} />
        ))}
      </div>
      <div style={{ fontFamily: "Poppins,sans-serif", lineHeight: 1.25 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: dk }}>{SONG_TITLE}</div>
        <div style={{ fontSize: 10, color: ac, opacity: .7 }}>{playing ? "Now playing…" : "Tap to play"}</div>
      </div>
    </div>
  );
}

// ── Gradient Orbs (hero background) ───────────────────────────
function HeroOrbs({ playing, night }) {
  const orbs = [
    { w: 380, h: 380, top: "-10%", left: "-8%", c1: night ? "rgba(120,60,200,.35)" : "rgba(255,182,193,.42)", c2: night ? "rgba(60,20,140,.2)" : "rgba(255,218,185,.3)", dur: 8 },
    { w: 300, h: 300, top: "20%", right: "-5%", c1: night ? "rgba(80,40,200,.3)" : "rgba(221,160,221,.38)", c2: night ? "rgba(30,10,100,.2)" : "rgba(255,182,193,.25)", dur: 11 },
    { w: 250, h: 250, bottom: "5%", left: "15%", c1: night ? "rgba(150,80,220,.28)" : "rgba(255,218,185,.35)", c2: night ? "rgba(50,20,130,.18)" : "rgba(255,160,200,.2)", dur: 9 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {orbs.map((o, i) => (
        <div key={i} style={{
          position: "absolute", ...(o.left ? { left: o.left } : {}),
          ...(o.right ? { right: o.right } : {}),
          ...(o.top ? { top: o.top } : {}),
          ...(o.bottom ? { bottom: o.bottom } : {}),
          width: o.w, height: o.h, borderRadius: "50%",
          background: `radial-gradient(circle,${o.c1},${o.c2})`,
          filter: "blur(55px)",
          animation: `orbPulse ${o.dur}s ${i * .7}s ease-in-out infinite${playing ? " alternate" : ""}`
        }} />
      ))}
    </div>
  );
}

// ── Hero section ───────────────────────────────────────────────
function Hero({ playing, onToggle, night }) {
  const full = `Happy Birthday, ${HER_NAME}! 🎂`;
  const [idx, setIdx] = useState(0);
  useEffect(() => { if (idx < full.length) { const t = setTimeout(() => setIdx(i => i + 1), 72); return () => clearTimeout(t); } }, [idx]);
  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", textAlign: "center", padding: "48px 24px", position: "relative", zIndex: 1
    }}>
      <HeroOrbs playing={playing} night={night} />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ animation: "fadeInUp 1s ease .2s both" }}>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 11, letterSpacing: 4, color: sub, marginBottom: 20, opacity: .8 }}>
            ✨ A LOVE NOTE JUST FOR YOU ✨
          </p>
        </div>
        <h1 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(34px,9vw,66px)",
          background: night
            ? "linear-gradient(135deg,#e879f9,#c084f5,#818cf8,#e879f9)"
            : "linear-gradient(135deg,#8B3252 0%,#C9748F 45%,#FFB6C1 70%,#DDA0DD 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          lineHeight: 1.2, marginBottom: 10, maxWidth: 660, minHeight: "1.3em"
        }}>
          {full.slice(0, idx)}
          {idx < full.length && <span style={{ animation: "blink .7s infinite", WebkitTextFillColor: sub }}>|</span>}
        </h1>
        <div style={{ animation: "fadeInUp 1s ease .9s both" }}>
          <p style={{
            fontFamily: "Playfair Display,serif", fontStyle: "italic",
            fontSize: "clamp(15px,3.5vw,21px)", color: tc, marginBottom: 44, maxWidth: 520, lineHeight: 1.75, opacity: .85
          }}>
            "Every day with you is a gift — but today, the world celebrates the best gift of all: <em>you.</em>"
          </p>
        </div>
        <div style={{ animation: "fadeInUp 1s ease 1.3s both", marginBottom: 44 }}>
          <MusicPlayer playing={playing} onToggle={onToggle} night={night} />
        </div>
        <div style={{ animation: "fadeInUp 1s ease 1.8s both" }}>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 12, color: sub, opacity: .55, animation: "pulse 2.2s ease infinite" }}>
            ↓ scroll to explore our love story ↓
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Magnetic 3D Polaroid ───────────────────────────────────────
function TLCard({ m, delay, night }) {
  const ref = useRef(null);
  const card = useRef(null);
  const [vis, setVis] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .2 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const onMouseMove = useCallback(e => {
    if (!card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 18, ry: x * 18, gx: 50 + x * 30, gy: 50 + y * 30 });
  }, []);
  const onMouseLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const isL = m.side === "left";
  const bg = night ? "rgba(25,8,55,.88)" : "white";
  const tc = night ? "#f0d0ff" : "#8B3252";
  const sc = night ? "#c084f5" : "#C9748F";
  const dc = night ? "#d4a8f0" : "#6B4A5C";
  const tapePink = night ? "rgba(180,100,240,.4)" : "rgba(255,182,193,.48)";

  return (
    <div ref={ref} className={`tl-${m.side} ${vis ? "vis" : ""}`}
      style={{ width: "min(270px,88%)", alignSelf: isL ? "flex-start" : "flex-end", transitionDelay: `${delay}s` }}>
      <div ref={card} className="polaroid"
        onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
        style={{
          transition: "box-shadow .35s ease",
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${isL ? "rotate(-1deg)" : "rotate(1deg)"}`,
          boxShadow: tilt.rx || tilt.ry
            ? `0 28px 70px rgba(201,116,143,.35),0 0 0 1px rgba(255,182,193,.2)`
            : night ? "0 12px 40px rgba(100,0,200,.3)" : "0 10px 40px rgba(201,116,143,.18)",
        }}>
        <div style={{
          background: bg, borderRadius: 8, padding: "20px 20px 38px",
          border: night ? "1px solid rgba(180,100,240,.2)" : "none",
          position: "relative",
          backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%,${night ? "rgba(180,100,240,.08)" : "rgba(255,182,193,.12)"} 0%,transparent 65%)`
        }}>
          <div style={{
            height: 220, borderRadius: 4,
            background: night
              ? "linear-gradient(135deg,#1a0538,#2d1060,#1a0538)"
              : "linear-gradient(135deg,#FFF0F5,#FFE4EC,#F5E6FF)",
            display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, fontSize: 58, position: "relative", overflow: "hidden"
          }}>
            {m.img ? <img src={m.img} alt={m.title} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : m.emoji}
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%,rgba(255,255,255,.12),transparent 60%)`, pointerEvents: "none" }} />
          </div>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 9, letterSpacing: 2, color: sc, marginBottom: 4, opacity: .7 }}>{m.date}</p>
          <p style={{ fontFamily: "Playfair Display,serif", fontWeight: 700, fontSize: 15, color: tc, marginBottom: 7 }}>{m.title}</p>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 12, color: dc, lineHeight: 1.65, opacity: .85 }}>{m.desc}</p>
          {/* Tape */}
          <div style={{
            position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", width: 52, height: 20,
            background: tapePink, borderRadius: 4, backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,.5)"
          }} />
        </div>
      </div>
    </div>
  );
}

// ── Timeline ───────────────────────────────────────────────────
function Timeline({ night }) {
  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const line = night ? "linear-gradient(to bottom,transparent,#9333ea,#c084f5,#9333ea,transparent)"
    : "linear-gradient(to bottom,transparent,#FFB6C1,#C9748F,#FFB6C1,transparent)";
  return (
    <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(32px,7vw,52px)",
          background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
        }}>
          Our Journey Together
        </h2>
        <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 14, color: sub, opacity: .7, fontStyle: "italic" }}>
          Every chapter sweeter than the last…
        </p>
      </div>
      <div style={{ maxWidth: 600, margin: "0 auto", display: "flex", flexDirection: "column", gap: 52, position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, transform: "translateX(-50%)", background: line }} />
        {MEMORIES.map((m, i) => <TLCard key={m.id} m={m} delay={i * .1} night={night} />)}
      </div>
    </section>
  );
}

// ── Trivia Game ────────────────────────────────────────────────
function TriviaGame({ night, onConfetti }) {
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [shake, setShake] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [done, setDone] = useState(false);
  const [fact, setFact] = useState("");
  const [vis, setVis] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const q = TRIVIA[qIdx];
  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const bg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";
  const btnBg = night ? "rgba(40,10,90,.7)" : "rgba(255,255,255,.75)";
  const btnBr = night ? "rgba(180,100,240,.35)" : "rgba(201,116,143,.28)";

  const choose = (i) => {
    if (correct !== null) return;
    if (Array.isArray(q.correct) ? q.correct.includes(i) : i === q.correct) {
      setCorrect(i);
      setFact(q.fact);
      setScore(s => s + 1);
      onConfetti();
      setTimeout(() => {
        setCorrect(null); setFact("");
        if (qIdx < TRIVIA.length - 1) setQIdx(n => n + 1);
        else setDone(true);
      }, 3200);
    } else {
      setShake(i);
      setTimeout(() => setShake(null), 500);
    }
  };

  return (
    <section ref={ref} style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
      <div style={{
        maxWidth: 560, margin: "0 auto",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)", transition: "opacity .8s ease,transform .8s ease"
      }}>
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <h2 style={{
            fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,6vw,46px)",
            background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F,#DDA0DD)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
          }}>
            How Well Do You Know Us?
          </h2>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .8 }}>A little quiz just for you 💕</p>
        </div>

        <div style={{
          background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 28, padding: "clamp(20px,5vw,38px) clamp(16px,4vw,32px)", border: `1px solid ${br}`,
          boxShadow: night ? "0 20px 60px rgba(100,0,200,.25)" : "0 20px 60px rgba(201,116,143,.18)"
        }}>

          {!done ? (
            <>
              {/* Progress */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  {TRIVIA.map((_, i) => (
                    <div key={i} style={{
                      width: 32, height: 5, borderRadius: 99, transition: "background .4s ease",
                      background: i < qIdx ? (night ? "#9333ea" : "#C9748F") : i === qIdx ? (night ? "linear-gradient(90deg,#9333ea,#c084f5)" : "linear-gradient(90deg,#C9748F,#FFB6C1)") : (night ? "rgba(180,100,240,.2)" : "rgba(201,116,143,.15)")
                    }} />
                  ))}
                </div>
                <span style={{ fontFamily: "Poppins,sans-serif", fontSize: 11, color: sub, opacity: .7 }}>
                  Q{qIdx + 1}/{TRIVIA.length}
                </span>
              </div>

              {/* Question */}
              <p style={{
                fontFamily: "Playfair Display,serif", fontStyle: "italic",
                fontSize: "clamp(16px,3.5vw,20px)", color: tc, lineHeight: 1.65, marginBottom: 30, textAlign: "center"
              }}>
                {q.q}
              </p>

              {/* Options */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {q.opts.map((opt, i) => {
                  const isCorrect = correct === i;
                  const isWrong = shake === i;
                  return (
                    <button key={i} onClick={() => choose(i)}
                      className={isWrong ? "shake-anim" : isCorrect ? "pop-anim" : ""}
                      style={{
                        padding: "14px 20px", borderRadius: 16, border: `1.5px solid ${isCorrect ? (night ? "#22c55e" : "#16a34a") : isWrong ? (night ? "#f87171" : "#dc2626") : btnBr}`,
                        background: isCorrect ? (night ? "rgba(34,197,94,.2)" : "rgba(22,163,74,.12)") : isWrong ? (night ? "rgba(248,113,113,.15)" : "rgba(220,38,38,.08)") : btnBg,
                        backdropFilter: "blur(10px)", cursor: "none",
                        fontFamily: "Poppins,sans-serif", fontSize: "clamp(13px,3vw,15px)", color:
                          isCorrect ? (night ? "#86efac" : "#15803d") : isWrong ? (night ? "#fca5a5" : "#b91c1c") : tc,
                        textAlign: "left", transition: "all .25s ease",
                        boxShadow: isCorrect ? "0 0 22px rgba(34,197,94,.35)" : isWrong ? "0 0 18px rgba(220,38,38,.25)" : "none"
                      }}>
                      {isCorrect ? "✅ " : isWrong ? "❌ " : ""}{opt}
                    </button>
                  );
                })}
              </div>

              {/* Fun fact on correct */}
              {fact && (
                <div className="pop-anim" style={{
                  marginTop: 22, padding: "16px 20px", borderRadius: 16,
                  background: night ? "rgba(34,197,94,.15)" : "rgba(22,163,74,.08)",
                  border: `1px solid ${night ? "rgba(34,197,94,.3)" : "rgba(22,163,74,.2)"}`
                }}>
                  <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: night ? "#86efac" : "#15803d", lineHeight: 1.6 }}>
                    🎉 {fact}
                  </p>
                </div>
              )}
            </>
          ) : (
            /* Results */
            <div style={{ textAlign: "center", animation: "fadeInUp .8s ease both" }}>
              <div style={{ fontSize: 56, marginBottom: 16, animation: "heartbeat 1.2s ease infinite" }}>
                {score === 4 ? "🏆" : score >= 2 ? "🥰" : "💕"}
              </div>
              <h3 style={{ fontFamily: "Dancing Script,cursive", fontSize: "clamp(24px,5vw,34px)", color: tc, marginBottom: 12 }}>
                {score === 4 ? "Perfect Score! 🎉" : score >= 2 ? "You know us well! 💗" : "Room to learn! 😄"}
              </h3>
              <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 14, color: sub, opacity: .85, lineHeight: 1.7, marginBottom: 24 }}>
                You got <strong style={{ color: tc }}>{score}/{TRIVIA.length}</strong> right!{" "}
                {score === 4 ? "You know everything about us — you're my person, completely." : "Either way, I love you and that's all that matters! 💕"}
              </p>
              <button onClick={() => { setQIdx(0); setScore(0); setDone(false); }}
                className="btnpulse tapbtn"
                style={{
                  padding: "12px 28px", borderRadius: 50, border: "none", cursor: "none",
                  background: night ? "linear-gradient(135deg,#7e22ce,#9333ea)" : "linear-gradient(135deg,#C9748F,#8B3252)",
                  color: "white", fontFamily: "Poppins,sans-serif", fontSize: 14, fontWeight: 500,
                  boxShadow: night ? "0 8px 24px rgba(147,51,234,.4)" : "0 8px 24px rgba(201,116,143,.35)"
                }}>
                Play Again 🔄
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Scratch-off Gift Card ──────────────────────────────────────
function ScratchCard({ night }) {
  const cvs = useRef(null);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [pct, setPct] = useState(0);
  const [coupon] = useState(() => COUPONS[Math.floor(Math.random() * COUPONS.length)]);
  const [vis, setVis] = useState(false);
  const secRef = useRef(null);
  const W = 300, H = 190;

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (secRef.current) ob.observe(secRef.current);
    return () => ob.disconnect();
  }, []);

  // Draw foil when canvas mounts
  useEffect(() => {
    if (!cvs.current) return;
    const canvas = cvs.current;
    const ctx = canvas.getContext("2d");
    canvas.width = W;
    canvas.height = H;
    // Metallic gradient
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#e8e8e8");
    g.addColorStop(0.2, "#f5c842");
    g.addColorStop(0.4, "#c0c0c0");
    g.addColorStop(0.6, "#f5d060");
    g.addColorStop(0.8, "#c8c8c8");
    g.addColorStop(1, "#f5c842");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // Shimmer lines
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 18); ctx.lineTo(W, i * 18 + 10);
      ctx.strokeStyle = "rgba(255,255,255,.22)";
      ctx.lineWidth = 8;
      ctx.stroke();
    }
    // Text on foil
    ctx.fillStyle = "rgba(100,60,0,.5)";
    ctx.font = "bold 15px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨  SCRATCH TO REVEAL  ✨", W / 2, H / 2 - 8);
    ctx.font = "13px Poppins, sans-serif";
    ctx.fillText("Use your finger or mouse", W / 2, H / 2 + 14);
  }, []);

  const getPos = (e, rect) => {
    if (e.touches) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const scratch = useCallback(e => {
    if (!scratching || revealed) return;
    const canvas = cvs.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const raw = getPos(e, rect);
    const x = raw.x * scaleX, y = raw.y * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    // Multi-layer brush for smooth feel
    const r = 28;
    const grd = ctx.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, "rgba(0,0,0,1)");
    grd.addColorStop(0.6, "rgba(0,0,0,.9)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

    // Sample % scratched
    const d = ctx.getImageData(0, 0, W, H).data;
    let t = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 128) t++;
    const p = Math.round(t / (W * H) * 100);
    setPct(p);
    if (p > 58) setRevealed(true);
  }, [scratching, revealed]);

  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const cbg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const cbr = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";

  return (
    <section ref={secRef} style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
      <div style={{
        maxWidth: 480, margin: "0 auto", textAlign: "center",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)", transition: "opacity .8s ease,transform .8s ease"
      }}>
        <div style={{ marginBottom: 42 }}>
          <h2 style={{
            fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,6vw,46px)",
            background: night ? "linear-gradient(135deg,#f5c842,#f0d070)" : "linear-gradient(135deg,#B8860B,#DAA520,#FFD700)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
          }}>
            Your Secret Gift 🎁
          </h2>
          <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .8 }}>
            Scratch the card to reveal your surprise! ✨
          </p>
        </div>

        <div style={{
          background: cbg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 28, padding: "clamp(20px,5vw,36px) clamp(16px,4vw,28px)", border: `1px solid ${cbr}`,
          boxShadow: night ? "0 20px 60px rgba(100,0,200,.25)" : "0 20px 60px rgba(201,116,143,.18)"
        }}>

          {/* Card container */}
          <div style={{
            position: "relative", width: 300, height: H, margin: "0 auto", borderRadius: 18, overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0,0,0,.25)", userSelect: "none", touchAction: "none"
          }}>
            {/* Reveal layer underneath */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: 18, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 10,
              background: night
                ? "linear-gradient(135deg,#1a0538,#2d1060,#1a0538)"
                : "linear-gradient(135deg,#FFF0F5,#FFE4EC,#F5E6FF)"
            }}>
              <div style={{ fontSize: 48, animation: "heartbeat 1.6s ease infinite" }}>{coupon.icon}</div>
              <p style={{ fontFamily: "Dancing Script,cursive", fontSize: 22, color: tc, fontWeight: 700, textAlign: "center", padding: "0 20px" }}>
                {coupon.title}
              </p>
              <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 11, color: sub, opacity: .8, textAlign: "center", padding: "0 22px", lineHeight: 1.6 }}>
                {coupon.desc}
              </p>
            </div>
            {/* Scratch canvas */}
            {!revealed && (
              <canvas ref={cvs} width={W} height={H}
                style={{
                  position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "none",
                  borderRadius: 18, touchAction: "none", display: "block"
                }}
                onMouseDown={() => setScratching(true)}
                onMouseUp={() => setScratching(false)}
                onMouseLeave={() => setScratching(false)}
                onMouseMove={scratch}
                onTouchStart={e => { e.preventDefault(); setScratching(true); }}
                onTouchEnd={() => setScratching(false)}
                onTouchMove={e => { e.preventDefault(); scratch(e); }}
              />
            )}
          </div>

          {/* Progress bar */}
          {!revealed && pct > 2 && (
            <div style={{ marginTop: 20 }}>
              <div style={{ width: "100%", height: 4, background: "rgba(201,116,143,.15)", borderRadius: 99, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${Math.min(pct * 1.5, 100)}%`, borderRadius: 99, transition: "width .2s ease",
                  background: night ? "linear-gradient(90deg,#9333ea,#c084f5)" : "linear-gradient(90deg,#C9748F,#FFB6C1)"
                }} />
              </div>
              <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 11, color: sub, opacity: .65, marginTop: 8 }}>
                {pct < 30 ? "Keep scratching…" : pct < 55 ? "Almost there… 👀" : "So close! 🎉"}
              </p>
            </div>
          )}
          {revealed && (
            <div className="pop-anim" style={{ marginTop: 20 }}>
              <p style={{
                fontFamily: "Dancing Script,cursive", fontSize: 22, color: night ? "#f5c842" : "#C9748F",
                animation: "pulse 1.8s ease infinite"
              }}>
                🎉 Enjoy your gift, my love! 💗
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Flip card ──────────────────────────────────────────────────
const PALETTES_DAY = [{ bg: "#FFF0F5", ac: "#C9748F" }, { bg: "#F5E6FF", ac: "#9B59B6" }, { bg: "#FFF5E6", ac: "#E8834A" }, { bg: "#FFE4EC", ac: "#D4537E" }];
const PALETTES_NIGHT = [{ bg: "rgba(80,20,100,.5)", ac: "#e879f9" }, { bg: "rgba(50,20,120,.5)", ac: "#818cf8" }, { bg: "rgba(100,30,60,.5)", ac: "#f472b6" }, { bg: "rgba(60,20,110,.5)", ac: "#c084f5" }];

function FlipCard({ reason, index, flipped, onFlip, night }) {
  const p = (night ? PALETTES_NIGHT : PALETTES_DAY)[index % 4];
  return (
    <div className={`flip-card${flipped ? " flipped" : ""}`} onClick={onFlip} style={{ height: 118 }}>
      <div className="flip-inner">
        <div className="flip-front" style={{
          background: p.bg, border: `1px solid ${p.ac}30`,
          flexDirection: "column", gap: 5,
          backdropFilter: night ? "blur(10px)" : "none", WebkitBackdropFilter: night ? "blur(10px)" : "none"
        }}>
          <span style={{ fontSize: 18 }}>💗</span>
          <span style={{ fontFamily: "Poppins,sans-serif", fontSize: 10, color: p.ac, fontWeight: 600, letterSpacing: 1 }}>#{index + 1}</span>
          <span style={{ fontFamily: "Poppins,sans-serif", fontSize: 9, color: p.ac, opacity: .55 }}>tap to reveal</span>
        </div>
        <div className="flip-back" style={{
          background: `linear-gradient(135deg,${p.ac}18,${p.ac}2e)`, border: `1.5px solid ${p.ac}40`,
          backdropFilter: night ? "blur(10px)" : "none", WebkitBackdropFilter: night ? "blur(10px)" : "none"
        }}>
          <p style={{ fontFamily: "Playfair Display,serif", fontStyle: "italic", fontSize: "clamp(10.5px,2.2vw,12.5px)", color: p.ac, lineHeight: 1.55 }}>{reason}</p>
        </div>
      </div>
    </div>
  );
}

function Reasons({ flipped, onFlip, night }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .07 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  return (
    <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }} ref={ref}>
      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <h2 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(30px,7vw,50px)",
          background: night ? "linear-gradient(135deg,#e879f9,#c084f5,#818cf8)" : "linear-gradient(135deg,#8B3252,#C9748F,#DDA0DD)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
        }}>
          50 Reasons I Love You
        </h2>
        <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .7 }}>Tap each heart to reveal a reason 💗</p>
      </div>
      <div style={{
        maxWidth: 720, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(110px, 45%),1fr))", gap: 10,
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)", transition: "opacity .8s ease,transform .8s ease"
      }}>
        {LOVE_REASONS.map((r, i) => <FlipCard key={i} reason={r} index={i} flipped={!!flipped[i]} onFlip={() => onFlip(i)} night={night} />)}
      </div>
    </section>
  );
}

// ── Candle ─────────────────────────────────────────────────────
function Candle({ lit, onBlow, night }) {
  return (
    <div onClick={onBlow} className="tapbtn" style={{ cursor: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 0, userSelect: "none" }}>
      <div style={{ fontSize: 18, height: 28, display: "flex", alignItems: "center", justifyContent: "center", animation: lit ? "float .9s ease-in-out infinite" : "none" }}>
        {lit ? "🔥" : "💨"}
      </div>
      <div style={{
        width: 13, height: 44,
        background: lit
          ? "linear-gradient(to bottom,#FFE4B5,#FFD700,#FFA500)"
          : (night ? "linear-gradient(to bottom,#3b0764,#6b21a8)" : "linear-gradient(to bottom,#E8D5F5,#DDA0DD)"),
        borderRadius: "7px 7px 5px 5px",
        boxShadow: lit ? (night ? "0 0 16px rgba(255,150,0,.7)" : "0 0 12px rgba(255,165,0,.5)") : "none",
        transition: "all .4s ease", opacity: lit ? 1 : .5
      }} />
    </div>
  );
}

// ── Vault ──────────────────────────────────────────────────────
function Vault({ unlocked, foundCount, night }) {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const allOut = candles.every(c => !c);
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  const blow = i => setCandles(p => { const n = [...p]; n[i] = false; return n; });

  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const bg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";
  const sh = night ? "0 20px 60px rgba(100,0,200,.3)" : "0 20px 60px rgba(201,116,143,.22)";

  return (
    <section ref={ref} style={{ padding: "80px 24px 130px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>

        {!unlocked && (
          <div style={{
            background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            borderRadius: 26, padding: "clamp(24px,6vw,52px) clamp(16px,4vw,32px)", boxShadow: sh, border: `1px solid ${br}`,
            opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)", transition: "opacity .8s ease,transform .8s ease"
          }}>
            <div style={{ fontSize: 48, marginBottom: 16, animation: "float 2s ease-in-out infinite" }}>🔒</div>
            <h2 style={{ fontFamily: "Dancing Script,cursive", fontSize: "clamp(26px,6vw,38px)", color: tc, marginBottom: 14 }}>The Secret Vault</h2>
            <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 14, color: tc, opacity: .75, lineHeight: 1.75, marginBottom: 36 }}>
              A secret message awaits. Find all <strong>3 hidden golden hearts 💛</strong> to unlock it.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 24 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: i < foundCount ? "linear-gradient(135deg,#FFD700,#FFA500)" : "rgba(201,116,143,.12)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  boxShadow: i < foundCount ? "0 0 14px rgba(255,215,0,.6)" : "none", transition: "all .45s ease"
                }}>
                  {i < foundCount ? "💛" : "🤍"}
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 12, color: sub, opacity: .65 }}>{foundCount}/3 hearts found</p>
          </div>
        )}

        {unlocked && !allOut && (
          <div style={{
            background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            borderRadius: 26, padding: "52px 32px", boxShadow: sh, border: `1px solid ${br}`,
            opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)", transition: "opacity .8s ease,transform .8s ease",
            animation: "unlockBounce .8s ease"
          }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>🎂</div>
            <h2 style={{ fontFamily: "Dancing Script,cursive", fontSize: "clamp(26px,6vw,38px)", color: tc, marginBottom: 14 }}>Make a Wish!</h2>
            <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 14, color: tc, opacity: .75, marginBottom: 38 }}>
              Blow out all the candles to reveal your secret message!
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 22, marginBottom: 32 }}>
              {candles.map((lit, i) => <Candle key={i} lit={lit} onBlow={() => blow(i)} night={night} />)}
            </div>
            <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 12, color: sub, opacity: .65 }}>
              {candles.filter(Boolean).length} candle{candles.filter(Boolean).length !== 1 ? "s" : ""} left — tap to blow out!
            </p>
          </div>
        )}

        {unlocked && allOut && (
          <div style={{ animation: "revealLetter 1s cubic-bezier(.34,1.56,.64,1) both" }}>
            <div style={{
              background: night
                ? "linear-gradient(135deg,rgba(20,4,50,.96),rgba(30,8,70,.98))"
                : "linear-gradient(135deg,rgba(255,255,255,.94),rgba(255,240,245,.96))",
              backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderRadius: 28, padding: "52px 36px",
              boxShadow: night
                ? "0 30px 80px rgba(100,0,200,.35),0 0 60px rgba(192,132,252,.12)"
                : "0 30px 80px rgba(201,116,143,.28),0 0 60px rgba(255,182,193,.18)",
              border: night ? "1px solid rgba(180,100,240,.35)" : "1px solid rgba(255,182,193,.38)",
              position: "relative", overflow: "hidden"
            }}>
              {["🌸", "🌸", "💕", "💕"].map((e, i) => (
                <div key={i} style={{
                  position: "absolute",
                  ...(i < 2 ? { top: 18 } : { bottom: 18 }),
                  ...(i % 2 === 0 ? { left: 22 } : { right: 22 }),
                  fontSize: 22, opacity: .28
                }}>{e}</div>
              ))}
              <div style={{ fontSize: 44, marginBottom: 10, animation: "heartbeat 1.6s ease infinite" }}>💌</div>
              <h2 style={{
                fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,7vw,46px)",
                background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 36
              }}>
                A Letter From My Heart
              </h2>
              <div style={{
                textAlign: "left", fontFamily: "Playfair Display,serif", fontSize: "clamp(14px,3vw,17px)",
                color: night ? "#e0c0f8" : "#6B4A5C", lineHeight: 1.95
              }}>
                <p style={{ marginBottom: 22 }}>My dearest <em style={{ color: sub, fontWeight: 700 }}>{HER_NAME}</em>,</p>
                <p style={{ marginBottom: 22 }}>Happy Birthday, my love. Today, the world is a little brighter because you are in it. Every single year, I fall more in love with who you are — your heart, your laugh, your warmth, the way you see the world.</p>
                <p style={{ marginBottom: 22 }}>You have this magic about you. You walk into a room and everything feels lighter. You laugh and I forget every worry. You hold my hand and I feel like nothing in the world can go wrong.</p>
                <p style={{ marginBottom: 22 }}>Thank you for being my adventure partner, my best friend, my favourite person. Thank you for loving me the way you do — with patience, with joy, with your whole beautiful heart.</p>
                <p style={{ marginBottom: 22 }}>On this birthday, I want you to know: every day with you is my favourite day. And I hope with everything I have that I get to give you a thousand more birthdays — each one more wonderful than the last.</p>
                <p style={{ marginBottom: 22 }}>Ummmaaahhhhhhhhhhhhhhhh! Once again, Happy Birthday Sweetie, and I hope you like it (not like Bella Vita at least) 😄</p>

                <p style={{ fontFamily: "Dancing Script,cursive", fontSize: "clamp(22px,5vw,30px)", color: sub, animation: "pulse 2s ease infinite" }}>
                  I love you, always and forever. 💗
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Confetti ───────────────────────────────────────────────────
function Confetti({ pieces }) {
  return <>
    {pieces.map(p => (
      <div key={p.id} style={{
        position: "fixed", left: `${p.left}vw`, top: -20,
        width: p.w, height: p.h, background: p.color,
        borderRadius: p.circle ? "50%" : "3px", transform: `rotate(${p.rot}deg)`,
        animation: `confettiFall ${p.dur}s ${p.delay}s linear forwards`,
        zIndex: 9998, pointerEvents: "none"
      }} />
    ))}
  </>;
}

// ── Floating Teddy Bears ───────────────────────────────────────
function FloatingTeddies({ night }) {
  const teddies = useRef(Array.from({ length: 8 }, (_, i) => ({
    id: i,
    emoji: ["🧸", "🐻", "🐰", "🦊", "🐣", "🐻‍❄️", "🐱", "🐼"][i],
    left: (i * 13.5) % 100,
    size: 20 + (i % 3) * 8,
    dur: 12 + (i % 4) * 4,
    delay: -(i % 6) * 2.5,
  }))).current;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {teddies.map(t => (
        <div key={t.id} style={{
          position: "absolute", left: `${t.left}%`, bottom: -60,
          fontSize: t.size, animation: `floatUp ${t.dur}s ${t.delay}s linear infinite`,
          opacity: 0.35, userSelect: "none",
          filter: night ? "drop-shadow(0 0 6px rgba(192,132,252,.5))" : "drop-shadow(0 0 4px rgba(255,182,193,.6))"
        }}>
          {t.emoji}
        </div>
      ))}
    </div>
  );
}

// ── Cute Section Divider ───────────────────────────────────────
function CuteDivider({ emoji = "🧸", night }) {
  const tc = night ? "#c084f5" : "#C9748F";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 14, padding: "20px 0", userSelect: "none"
    }}>
      <div style={{
        height: 1, width: 80,
        background: night
          ? "linear-gradient(to right,transparent,rgba(192,132,252,.4),transparent)"
          : "linear-gradient(to right,transparent,rgba(201,116,143,.3),transparent)"
      }} />
      <span style={{
        fontSize: 28, animation: "bounce 2s ease-in-out infinite",
        filter: night ? "drop-shadow(0 0 8px rgba(192,132,252,.5))" : "drop-shadow(0 0 6px rgba(255,182,193,.5))"
      }}>{emoji}</span>
      <span style={{
        fontSize: 14, animation: "wiggle 2.5s ease-in-out infinite",
        filter: night ? "drop-shadow(0 0 6px rgba(192,132,252,.4))" : "none"
      }}>✨</span>
      <span style={{
        fontSize: 28, animation: "bounce 2s ease-in-out infinite .3s",
        filter: night ? "drop-shadow(0 0 8px rgba(192,132,252,.5))" : "drop-shadow(0 0 6px rgba(255,182,193,.5))"
      }}>{emoji}</span>
      <div style={{
        height: 1, width: 80,
        background: night
          ? "linear-gradient(to left,transparent,rgba(192,132,252,.4),transparent)"
          : "linear-gradient(to left,transparent,rgba(201,116,143,.3),transparent)"
      }} />
    </div>
  );
}

// ── Love Counter ───────────────────────────────────────────────
function LoveCounter({ night }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [count, setCount] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  // Count since a special date — customize this!
  useEffect(() => {
    const start = new Date("2024-01-01"); // 👈 Change to your anniversary/start date!
    const tick = () => {
      const now = new Date();
      const diff = now - start;
      setCount({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const bg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";
  const units = [
    { label: "Days", val: count.days, icon: "💗" },
    { label: "Hours", val: count.hours, icon: "🕐" },
    { label: "Mins", val: count.mins, icon: "⏳" },
    { label: "Secs", val: count.secs, icon: "💫" },
  ];

  return (
    <section ref={ref} style={{ padding: "60px 24px", position: "relative", zIndex: 1 }}>
      <div style={{
        maxWidth: 560, margin: "0 auto", textAlign: "center",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: "opacity .8s ease,transform .8s ease"
      }}>
        <div style={{ fontSize: 52, marginBottom: 10, animation: "bounce 2.5s ease-in-out infinite" }}>🧸</div>
        <h2 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,6vw,46px)",
          background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F,#FFB6C1)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
        }}>
          Loving You Since Forever
        </h2>
        <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .7, marginBottom: 32 }}>
          Every second with you is a treasure 🧸💕
        </p>
        <div style={{
          display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px 24px",
          background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 24, padding: "28px 16px", border: `1px solid ${br}`,
          boxShadow: night ? "0 20px 60px rgba(100,0,200,.25)" : "0 20px 60px rgba(201,116,143,.18)"
        }}>
          {units.map((u, i) => (
            <div key={i} style={{ animation: `cuteSlideIn .6s ease ${i * .12}s both` }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{u.icon}</div>
              <div style={{
                fontFamily: "Dancing Script,cursive",
                fontSize: "clamp(28px,6vw,42px)", fontWeight: 700, color: tc,
                lineHeight: 1.1, marginBottom: 4,
                textShadow: night ? "0 0 18px rgba(192,132,252,.4)" : "none"
              }}>
                {u.val}
              </div>
              <div style={{ fontFamily: "Poppins,sans-serif", fontSize: 10, color: sub, opacity: .7, letterSpacing: 1 }}>
                {u.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
        <p style={{
          fontFamily: "Playfair Display,serif", fontStyle: "italic",
          fontSize: 14, color: tc, opacity: .65, marginTop: 20, lineHeight: 1.6
        }}>
          …and every single one of them has been magical ✨
        </p>
      </div>
    </section>
  );
}

// ── Virtual Hug ────────────────────────────────────────────────
function VirtualHug({ night }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [hugging, setHugging] = useState(false);
  const [hugCount, setHugCount] = useState(0);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const doHug = () => {
    setHugging(true);
    setHugCount(c => c + 1);
    // Spawn floating hearts
    const newHearts = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: 50 + (Math.random() - 0.5) * 60,
      emoji: ["💕", "💗", "💖", "💝", "🤗", "🥰", "😘", "💞"][i],
      delay: i * 0.08,
    }));
    setHearts(prev => [...prev, ...newHearts]);
    setTimeout(() => setHugging(false), 800);
    setTimeout(() => setHearts(prev => prev.filter(h => !newHearts.find(n => n.id === h.id))), 2500);
  };

  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const bg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";

  const messages = [
    "Tap the teddy for a hug! 🤗",
    "Aww, that was warm! 🥰",
    "Can't stop hugging you! 💕",
    "You're the cutest! 🧸",
    "Infinite hugs for you! 💗",
    "Bear hugs forever! 🐻💖",
  ];

  return (
    <section ref={ref} style={{ padding: "60px 24px", position: "relative", zIndex: 1 }}>
      <div style={{
        maxWidth: 480, margin: "0 auto", textAlign: "center",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: "opacity .8s ease,transform .8s ease"
      }}>
        <h2 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,6vw,46px)",
          background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F,#FFB6C1)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
        }}>
          Virtual Hugs Corner
        </h2>
        <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .7, marginBottom: 28 }}>
          Because you deserve all the hugs in the world 🤗
        </p>

        <div style={{
          background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 28, padding: "40px 28px", border: `1px solid ${br}`,
          boxShadow: night ? "0 20px 60px rgba(100,0,200,.25)" : "0 20px 60px rgba(201,116,143,.18)",
          position: "relative", overflow: "hidden"
        }}>
          {/* Floating hearts from hugs */}
          {hearts.map(h => (
            <div key={h.id} style={{
              position: "absolute", left: `${h.x}%`, bottom: "40%",
              fontSize: 20, animation: `floatUp 2.5s ${h.delay}s ease-out forwards`,
              pointerEvents: "none", zIndex: 2
            }}>
              {h.emoji}
            </div>
          ))}

          {/* Big teddy */}
          <div
            onClick={doHug}
            className="tapbtn"
            style={{
              fontSize: 88, cursor: "none", userSelect: "none", marginBottom: 18,
              display: "inline-block",
              animation: hugging ? "hugPulse .8s ease" : "bounce 3s ease-in-out infinite",
              filter: night
                ? "drop-shadow(0 0 20px rgba(192,132,252,.5))"
                : "drop-shadow(0 0 16px rgba(255,182,193,.5))",
              transition: "filter .3s ease"
            }}
          >
            🧸
          </div>

          {/* Message */}
          <p style={{
            fontFamily: "Dancing Script,cursive", fontSize: "clamp(18px,4vw,24px)",
            color: tc, marginBottom: 12, minHeight: 32
          }}>
            {messages[Math.min(hugCount, messages.length - 1)]}
          </p>

          {/* Hug counter */}
          {hugCount > 0 && (
            <div className="pop-anim" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "8px 18px", borderRadius: 50,
              background: night ? "rgba(147,51,234,.2)" : "rgba(255,182,193,.25)",
              border: `1px solid ${night ? "rgba(192,132,252,.3)" : "rgba(255,182,193,.4)"}`,
            }}>
              <span style={{ fontSize: 16 }}>🤗</span>
              <span style={{ fontFamily: "Poppins,sans-serif", fontSize: 12, color: sub, fontWeight: 600 }}>
                {hugCount} hug{hugCount !== 1 ? "s" : ""} sent with love!
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Promise Cards ──────────────────────────────────────────────
const PROMISES = [
  { icon: "🌙", title: "I promise…", text: "to always be your safe place, no matter how crazy the world gets." },
  { icon: "☀️", title: "I promise…", text: "to make you laugh every single day, even with my worst jokes." },
  { icon: "🧸", title: "I promise…", text: "to give you the biggest, warmest hugs whenever you need one." },
  { icon: "🌈", title: "I promise…", text: "to always choose you, in every lifetime, in every universe." },
  { icon: "💫", title: "I promise…", text: "to grow old with you and still look at you like it's the first time." },
  { icon: "🍰", title: "I promise…", text: "to celebrate every birthday of yours like it's the most important day ever." },
  { icon: "🌸", title: "I promise…", text: "to hold your hand through every storm and dance with you in the rain." },
  { icon: "🐻", title: "I promise…", text: "to be your teddy bear — always soft, always warm, always here." },
];

function PromiseCards({ night }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: .1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  const tc = night ? "#f0d0ff" : "#8B3252";
  const sub = night ? "#c084f5" : "#C9748F";
  const bg = night ? "rgba(30,5,70,.55)" : "rgba(255,240,245,.65)";
  const br = night ? "rgba(180,100,240,.25)" : "rgba(201,116,143,.22)";
  const cardBg = night ? "rgba(40,10,90,.6)" : "rgba(255,255,255,.7)";
  const cardBr = night ? "rgba(180,100,240,.3)" : "rgba(201,116,143,.2)";

  const p = PROMISES[active];

  return (
    <section ref={ref} style={{ padding: "60px 24px", position: "relative", zIndex: 1 }}>
      <div style={{
        maxWidth: 500, margin: "0 auto", textAlign: "center",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: "opacity .8s ease,transform .8s ease"
      }}>
        <div style={{ fontSize: 36, marginBottom: 8, animation: "wiggle 3s ease-in-out infinite" }}>🐰</div>
        <h2 style={{
          fontFamily: "Dancing Script,cursive", fontSize: "clamp(28px,6vw,46px)",
          background: night ? "linear-gradient(135deg,#e879f9,#c084f5)" : "linear-gradient(135deg,#8B3252,#C9748F,#FFB6C1)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10
        }}>
          My Promises To You
        </h2>
        <p style={{ fontFamily: "Poppins,sans-serif", fontSize: 13, color: sub, opacity: .7, marginBottom: 32 }}>
          Little pinky promises from my heart to yours 🤙💕
        </p>

        <div style={{
          background: bg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 28, padding: "clamp(20px,5vw,36px) clamp(16px,4vw,28px)", border: `1px solid ${br}`,
          boxShadow: night ? "0 20px 60px rgba(100,0,200,.25)" : "0 20px 60px rgba(201,116,143,.18)"
        }}>
          {/* Card */}
          <div key={active} style={{
            background: cardBg, backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
            borderRadius: 22, padding: "32px 24px", border: `1px solid ${cardBr}`,
            animation: "cuteSlideIn .5s ease both", marginBottom: 24
          }}>
            <div style={{ fontSize: 48, marginBottom: 14, animation: "bounce 2s ease-in-out infinite" }}>
              {p.icon}
            </div>
            <p style={{
              fontFamily: "Dancing Script,cursive", fontSize: "clamp(20px,5vw,28px)",
              color: sub, marginBottom: 12, fontWeight: 700
            }}>
              {p.title}
            </p>
            <p style={{
              fontFamily: "Playfair Display,serif", fontStyle: "italic",
              fontSize: "clamp(14px,3.2vw,17px)", color: tc, lineHeight: 1.75, opacity: .9
            }}>
              "{p.text}"
            </p>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 18 }}>
            {PROMISES.map((_, i) => (
              <div key={i} onClick={() => setActive(i)} className="tapbtn" style={{
                width: i === active ? 24 : 8, height: 8, borderRadius: 99, cursor: "none",
                background: i === active
                  ? (night ? "linear-gradient(90deg,#9333ea,#c084f5)" : "linear-gradient(90deg,#C9748F,#FFB6C1)")
                  : (night ? "rgba(180,100,240,.2)" : "rgba(201,116,143,.15)"),
                transition: "all .35s ease"
              }} />
            ))}
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
            <button onClick={() => setActive(a => (a - 1 + PROMISES.length) % PROMISES.length)}
              className="tapbtn" style={{
                width: 40, height: 40, borderRadius: "50%", border: `1px solid ${cardBr}`,
                background: cardBg, cursor: "none", fontSize: 16, color: tc,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>←</button>
            <button onClick={() => setActive(a => (a + 1) % PROMISES.length)}
              className="tapbtn" style={{
                width: 40, height: 40, borderRadius: "50%", border: `1px solid ${cardBr}`,
                background: cardBg, cursor: "none", fontSize: 16, color: tc,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Cute Greeting Bear ─────────────────────────────────────────
function GreetingBear({ night }) {
  const [waving, setWaving] = useState(true);
  useEffect(() => {
    const t = setInterval(() => { setWaving(true); setTimeout(() => setWaving(false), 2000); }, 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      position: "fixed", bottom: 70, right: 18, zIndex: 90,
      fontSize: 34, userSelect: "none", cursor: "none",
      animation: waving ? "bearWave 1.5s ease" : "none",
      transformOrigin: "70% 70%",
      filter: night ? "drop-shadow(0 0 10px rgba(192,132,252,.5))" : "drop-shadow(0 0 8px rgba(255,182,193,.5))",
      transition: "filter .5s ease"
    }}
      onClick={() => setWaving(true)}
      title="Hi cutie! 🧸"
    >
      🧸
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────
export default function BirthdayApp() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");
  const [hearts, setHearts] = useState([false, false, false]);
  const [unlocked, setUnlocked] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [flipped, setFlipped] = useState({});
  const [playing, setPlaying] = useState(false);
  const [night, setNight] = useState(false);
  const audioRef = useRef(null);

  // Audio control
  useEffect(() => {
    if (audioRef.current) {
      if (playing) audioRef.current.play().catch(e => console.warn("Audio play blocked", e));
      else audioRef.current.pause();
    }
  }, [playing]);

  // Loader ticker
  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); setTimeout(() => setPhase("main"), 900); return 100; }
        return p + 1.3;
      });
    }, 28);
    return () => clearInterval(t);
  }, []);

  // Vault unlock
  useEffect(() => {
    if (hearts.every(Boolean) && !unlocked) {
      setUnlocked(true);
      triggerConfetti();
    }
  }, [hearts, unlocked]);

  const triggerConfetti = () => {
    setConfetti(makeConfetti());
    setTimeout(() => setConfetti([]), 5800);
  };

  const findHeart = i => setHearts(h => { const n = [...h]; n[i] = true; return n; });
  const flipCard = i => setFlipped(f => ({ ...f, [i]: !f[i] }));
  const found = hearts.filter(Boolean).length;

  const bg = night
    ? "linear-gradient(160deg,#0a0118 0%,#130527 20%,#0d1535 50%,#1a0a3a 75%,#0a0118 100%)"
    : "linear-gradient(160deg,#FFF0F5 0%,#FDE8F0 22%,#F8E8FF 52%,#FFF5E6 78%,#FFF0F5 100%)";

  if (phase === "loading") return <><GlobalStyles night={night} /><Loader progress={progress} /></>;

  return (
    <NightCtx.Provider value={night}>
      <GlobalStyles night={night} />
      <Confetti pieces={confetti} />
      <CustomCursor night={night} />
      <DayNightToggle night={night} onToggle={() => setNight(n => !n)} />

      {/* Hidden Audio Player */}
      <audio ref={audioRef} src={AUDIO_URL} loop />

      {/* Night: star field */}
      {night && <StarField />}

      {/* Day: floating particles */}
      <Particles night={night} />

      {/* Hidden hearts */}
      <GoldenHeart index={0} found={hearts[0]} onFind={findHeart} top="18%" side="right" offset="5%" />
      <GoldenHeart index={1} found={hearts[1]} onFind={findHeart} top="53%" side="left" offset="4%" />
      <GoldenHeart index={2} found={hearts[2]} onFind={findHeart} top="78%" side="right" offset="5%" />

      {/* Hunt pill */}
      {!unlocked && (
        <div style={{
          position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", zIndex: 100, whiteSpace: "nowrap",
          background: night ? "rgba(20,5,50,.92)" : "rgba(255,255,255,.92)",
          backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderRadius: 50, padding: "8px 20px",
          boxShadow: night ? "0 4px 20px rgba(147,51,234,.3)" : "0 4px 20px rgba(201,116,143,.22)",
          fontSize: 12, color: night ? "#c084f5" : "#C9748F", fontFamily: "Poppins,sans-serif",
          border: night ? "1px solid rgba(180,100,240,.3)" : "1px solid rgba(201,116,143,.2)",
          animation: "fadeIn 1.5s ease 2s both"
        }}>
          💛 Find the hidden golden hearts: {found}/3
        </div>
      )}

      <div style={{ background: bg, minHeight: "100vh", position: "relative", transition: "background 1s ease", overflowX: "hidden", width: "100%" }}>
        <Hero playing={playing} onToggle={() => setPlaying(p => !p)} night={night} />
        <CuteDivider emoji="🧸" night={night} />
        <LoveCounter night={night} />
        <CuteDivider emoji="🐰" night={night} />
        <Timeline night={night} />
        <CuteDivider emoji="🐻" night={night} />
        <TriviaGame night={night} onConfetti={triggerConfetti} />
        <CuteDivider emoji="🦊" night={night} />
        <Reasons flipped={flipped} onFlip={flipCard} night={night} />
        <CuteDivider emoji="🤗" night={night} />
        <VirtualHug night={night} />
        <CuteDivider emoji="🐣" night={night} />
        <PromiseCards night={night} />
        <CuteDivider emoji="💝" night={night} />
        <ScratchCard night={night} />
        <CuteDivider emoji="🧸" night={night} />
        <Vault unlocked={unlocked} foundCount={found} night={night} />
      </div>

      {/* Floating Teddy Bears */}
      <FloatingTeddies night={night} />

      {/* Cute greeting bear in corner */}
      <GreetingBear night={night} />
    </NightCtx.Provider>
  );
}
