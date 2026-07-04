import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import founderImg from "./assets/founder.jpg";

/* ── THEME ── */
const LIGHT = {
  bg:      "#F0F6FF",
  bgDeep:  "#E6F0FF",
  white:   "#FFFFFF",
  blue:    "#1246A8",
  blueMid: "#1A5FCC",
  sky:     "#2E8FE8",
  green:   "#00B86B",
  greenL:  "#00D67C",
  dark:    "#0A1628",
  navy:    "#0D2045",
  text:    "#0A1628",
  muted:   "#5A7499",
  border:  "rgba(18,70,168,0.12)",
  card:    "#FFFFFF",
};

/* ── LANGUAGE STRINGS ── */
const LANGS = {
  en: {
    code: "EN", label: "English",
    hero_tag: "Import · Export · Global Connect",
    hero_h1_1: "Engineering Automation.",
    hero_h1_2: "Enabling",
    hero_h1_3: "Global Trade.",
    hero_subtitle: "Smart Industrial Solutions. Trusted Global Partnerships.",
    hero_sub: "BSK Global EXIM Ventures delivers comprehensive Factory Automation, Process Automation, Mechanical Components, BMS Electrification, Global Sourcing, Import-Export, Supply Chain & Logistics Solutions. Leveraging 28+ years of industrial expertise, we help manufacturers and process industries optimize operations, improve productivity, and expand into global markets with reliable engineering solutions.",
    hero_trust: "28+ Years of Industrial Experience  •  German MNC (Festo) Background  •  Serving North India & Global Markets",
    trust_1: "28+ Years of Industrial Experience",
    trust_2: "German MNC (Festo) Background",
    trust_3: "Customer-Focused Solutions Across North India",
    get_quote: "Request Free Quote →",
    see_global: "See Global Reach",
    download_profile: "📄 Download Company Profile",
    schedule_consult: "📅 Schedule a Consultation",
    stat_years: "Years Experience",
    stat_industries: "Industries Served",
    stat_network: "Global Export Network",
    stat_customer: "Customer-First Solutions",
    ai_btn: "🤖 AI Trade Assistant",
    quiz_btn: "📊 Export Readiness Quiz",
    calc_btn: "💰 Cost Calculator",
    nav_services: "Services",
    nav_solutions: "Solutions",
    nav_products: "Products",
    nav_industries: "Industries",
    nav_automation: "Mission",
    nav_global: "Global Reach",
    nav_why: "Why Us",
    nav_process: "Process",
    nav_contact: "Contact",
    nav_quote: "Get a Quote",
  },
  hi: {
    code: "HI", label: "हिंदी",
    hero_tag: "इंजीनियरिंग · ऑटोमेशन · वैश्विक व्यापार",
    hero_h1_1: "ऑटोमेशन की इंजीनियरिंग।",
    hero_h1_2: "सक्षम बनाते हुए",
    hero_h1_3: "वैश्विक व्यापार।",
    hero_sub: "औद्योगिक ऑटोमेशन | प्रोसेस ऑटोमेशन | आयात-निर्यात | ग्लोबल सोर्सिंग | सप्लाई चेन एवं लॉजिस्टिक्स समाधान — उत्तर भारत (पंजाब, हरियाणा एवं हिमाचल प्रदेश) और वैश्विक ग्राहकों की सेवा में।",
    hero_trust: "28+ वर्षों का औद्योगिक अनुभव  •  जर्मन MNC (Festo) पृष्ठभूमि  •  उत्तर भारत एवं वैश्विक बाज़ारों की सेवा",
    trust_1: "28+ वर्षों का औद्योगिक अनुभव",
    trust_2: "जर्मन MNC (Festo) पृष्ठभूमि",
    trust_3: "उत्तर भारत में ग्राहक-केंद्रित समाधान",
    get_quote: "निःशुल्क कोटेशन →",
    see_global: "वैश्विक पहुंच देखें",
    download_profile: "📄 कंपनी प्रोफ़ाइल डाउनलोड करें",
    schedule_consult: "📅 सलाह के लिए समय लें",
    stat_years: "वर्षों का अनुभव",
    stat_industries: "उद्योग सेवित",
    stat_network: "वैश्विक निर्यात नेटवर्क",
    stat_customer: "ग्राहक-प्रथम समाधान",
    ai_btn: "🤖 AI व्यापार सहायक",
    quiz_btn: "📊 निर्यात तत्परता",
    calc_btn: "💰 लागत कैलकुलेटर",
    nav_services: "सेवाएं",
    nav_solutions: "समाधान",
    nav_products: "उत्पाद",
    nav_industries: "उद्योग",
    nav_automation: "मिशन",
    nav_global: "वैश्विक पहुंच",
    nav_why: "हम क्यों",
    nav_process: "प्रक्रिया",
    nav_contact: "संपर्क",
    nav_quote: "कोटेशन पाएं",
  },
  pa: {
    code: "PA", label: "ਪੰਜਾਬੀ",
    hero_tag: "ਇੰਜੀਨੀਅਰਿੰਗ · ਆਟੋਮੇਸ਼ਨ · ਗਲੋਬਲ ਵਪਾਰ",
    hero_h1_1: "ਆਟੋਮੇਸ਼ਨ ਦੀ ਇੰਜੀਨੀਅਰਿੰਗ।",
    hero_h1_2: "ਸਮਰੱਥ ਬਣਾਉਂਦੇ ਹੋਏ",
    hero_h1_3: "ਗਲੋਬਲ ਵਪਾਰ।",
    hero_sub: "ਉਦਯੋਗਿਕ ਆਟੋਮੇਸ਼ਨ | ਪ੍ਰੋਸੈਸ ਆਟੋਮੇਸ਼ਨ | ਆਯਾਤ ਤੇ ਨਿਰਯਾਤ | ਗਲੋਬਲ ਸੋਰਸਿੰਗ | ਸਪਲਾਈ ਚੇਨ ਅਤੇ ਲੌਜਿਸਟਿਕਸ ਹੱਲ — ਉੱਤਰੀ ਭਾਰਤ (ਪੰਜਾਬ, ਹਰਿਆਣਾ ਅਤੇ ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼) ਅਤੇ ਵਿਸ਼ਵ ਭਰ ਦੇ ਗਾਹਕਾਂ ਦੀ ਸੇਵਾ ਵਿੱਚ।",
    hero_trust: "28+ ਸਾਲਾਂ ਦਾ ਉਦਯੋਗਿਕ ਤਜਰਬਾ  •  ਜਰਮਨ MNC (Festo) ਪਿਛੋਕੜ  •  ਉੱਤਰੀ ਭਾਰਤ ਅਤੇ ਗਲੋਬਲ ਮਾਰਕੀਟਾਂ ਦੀ ਸੇਵਾ",
    trust_1: "28+ ਸਾਲਾਂ ਦਾ ਉਦਯੋਗਿਕ ਤਜਰਬਾ",
    trust_2: "ਜਰਮਨ MNC (Festo) ਪਿਛੋਕੜ",
    trust_3: "ਉੱਤਰੀ ਭਾਰਤ ਵਿੱਚ ਗਾਹਕ-ਕੇਂਦਰਿਤ ਹੱਲ",
    get_quote: "ਮੁਫ਼ਤ ਕੋਟੇਸ਼ਨ →",
    see_global: "ਗਲੋਬਲ ਪਹੁੰਚ ਦੇਖੋ",
    download_profile: "📄 ਕੰਪਨੀ ਪ੍ਰੋਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਕਰੋ",
    schedule_consult: "📅 ਸਲਾਹ ਲਈ ਸਮਾਂ ਲਓ",
    stat_years: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ",
    stat_industries: "ਉਦਯੋਗ ਸੇਵਿਤ",
    stat_network: "ਗਲੋਬਲ ਨਿਰਯਾਤ ਨੈੱਟਵਰਕ",
    stat_customer: "ਗਾਹਕ-ਪਹਿਲਾਂ ਹੱਲ",
    ai_btn: "🤖 AI ਵਪਾਰ ਸਹਾਇਕ",
    quiz_btn: "📊 ਨਿਰਯਾਤ ਤਿਆਰੀ",
    calc_btn: "💰 ਲਾਗਤ ਕੈਲਕੁਲੇਟਰ",
    nav_services: "ਸੇਵਾਵਾਂ",
    nav_solutions: "ਹੱਲ",
    nav_products: "ਉਤਪਾਦ",
    nav_industries: "ਉਦਯੋਗ",
    nav_automation: "ਮਿਸ਼ਨ",
    nav_global: "ਗਲੋਬਲ ਪਹੁੰਚ",
    nav_why: "ਅਸੀਂ ਕਿਉਂ",
    nav_process: "ਪ੍ਰਕਿਰਿਆ",
    nav_contact: "ਸੰਪਰਕ",
    nav_quote: "ਕੋਟੇਸ਼ਨ ਪ੍ਰਾਪਤ ਕਰੋ",
  },
  ar: {
    code: "AR", label: "العربية",
    hero_tag: "الهندسة · الأتمتة · التجارة العالمية",
    hero_h1_1: "نُهندس الأتمتة.",
    hero_h1_2: "ونمكّن",
    hero_h1_3: "التجارة العالمية.",
    hero_sub: "الأتمتة الصناعية | أتمتة العمليات | الاستيراد والتصدير | التوريد العالمي | حلول سلسلة التوريد والخدمات اللوجستية — نخدم شمال الهند (بنجاب وهاريانا وهيماشال براديش) وعملاء حول العالم.",
    hero_trust: "+28 عامًا من الخبرة الصناعية  •  خلفية مع شركة ألمانية متعددة الجنسيات (Festo)  •  نخدم شمال الهند والأسواق العالمية",
    trust_1: "+28 عامًا من الخبرة الصناعية",
    trust_2: "خلفية مع شركة ألمانية متعددة الجنسيات (Festo)",
    trust_3: "حلول تركز على العميل في شمال الهند",
    get_quote: "طلب عرض مجاني →",
    see_global: "انظر النطاق العالمي",
    download_profile: "📄 تحميل ملف الشركة",
    schedule_consult: "📅 حجز موعد استشارة",
    stat_years: "سنوات الخبرة",
    stat_industries: "صناعات مخدومة",
    stat_network: "شبكة تصدير عالمية",
    stat_customer: "حلول تركز على العميل",
    ai_btn: "🤖 مساعد تجاري AI",
    quiz_btn: "📊 اختبار جاهزية التصدير",
    calc_btn: "💰 حاسبة التكلفة",
    nav_services: "الخدمات",
    nav_solutions: "الحلول",
    nav_products: "المنتجات",
    nav_industries: "الصناعات",
    nav_automation: "مهمتنا",
    nav_global: "النطاق العالمي",
    nav_why: "لماذا نحن",
    nav_process: "العملية",
    nav_contact: "اتصل بنا",
    nav_quote: "احصل على عرض",
  },
};

/* ── CURRENCY DATA ── */
const CURRENCIES = {
  INR: { symbol: "₹", rate: 1,      label: "INR" },
  USD: { symbol: "$", rate: 0.012,  label: "USD" },
  AED: { symbol: "د.إ", rate: 0.044, label: "AED" },
  EUR: { symbol: "€", rate: 0.011,  label: "EUR" },
  GBP: { symbol: "£", rate: 0.0094, label: "GBP" },
};

/* ── GLOBAL CONTEXT ── */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, vis];
}

function FadeIn({ children, delay = 0, style = {}, up = true }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : up ? "translateY(32px)" : "none",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

/* ═══════════════════════════════════════════
   3D GLOBE
═══════════════════════════════════════════ */
/* ── HERO GLOBE — simple decorative, different style from GlobeSection ── */
function HeroGlobe({ size = 380 }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const rotRef    = useRef(0);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const S = size, cx = S/2, cy = S/2, R = S * 0.44;

    const draw = () => {
      const rot = rotRef.current;
      ctx.clearRect(0, 0, S, S);

      // Soft outer halo
      const halo = ctx.createRadialGradient(cx, cy, R*0.8, cx, cy, R*1.3);
      halo.addColorStop(0, "rgba(18,70,168,0)");
      halo.addColorStop(0.5, "rgba(18,70,168,0.07)");
      halo.addColorStop(1, "rgba(18,70,168,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R*1.3, 0, Math.PI*2);
      ctx.fillStyle = halo; ctx.fill();

      // Globe sphere
      const sph = ctx.createRadialGradient(cx-R*0.3, cy-R*0.25, R*0.05, cx, cy, R);
      sph.addColorStop(0, "#2a65d4");
      sph.addColorStop(0.4, "#1246a8");
      sph.addColorStop(0.75, "#0b2e6e");
      sph.addColorStop(1, "#040e28");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2);
      ctx.fillStyle = sph; ctx.fill();

      // Rim glow
      const rim = ctx.createRadialGradient(cx, cy, R*0.75, cx, cy, R);
      rim.addColorStop(0, "rgba(46,143,232,0)");
      rim.addColorStop(1, "rgba(46,143,232,0.3)");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2);
      ctx.fillStyle = rim; ctx.fill();

      // Bright inner highlight
      const shine = ctx.createRadialGradient(cx-R*0.25, cy-R*0.2, 0, cx-R*0.25, cy-R*0.2, R*0.55);
      shine.addColorStop(0, "rgba(100,180,255,0.45)");
      shine.addColorStop(0.4, "rgba(60,140,255,0.15)");
      shine.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2);
      ctx.fillStyle = shine; ctx.fill();

      // Clip for grid + continents
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2); ctx.clip();

      // Grid lines
      ctx.strokeStyle = "rgba(100,180,255,0.15)"; ctx.lineWidth = 0.8;
      for (let lat=-60; lat<=60; lat+=30) {
        const yy = cy - R * Math.sin(lat*Math.PI/180);
        const rx = R * Math.cos(lat*Math.PI/180);
        ctx.beginPath(); ctx.ellipse(cx, yy, rx, rx*0.15, 0, 0, Math.PI*2); ctx.stroke();
      }
      for (let l=0; l<180; l+=30) {
        const a = (l + rot*180/Math.PI)*Math.PI/180;
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(a))*R, R, 0, 0, Math.PI*2); ctx.stroke();
      }

      // Simple continent blobs (decorative, not labeled)
      const toXY = (lat, lon) => {
        const phi = (90-lat)*Math.PI/180;
        const theta = (lon+180 + rot*180/Math.PI)*Math.PI/180;
        const x3 = R*Math.sin(phi)*Math.cos(theta);
        const y3 = R*Math.cos(phi);
        const z3 = R*Math.sin(phi)*Math.sin(theta);
        return { x: cx+x3, y: cy-y3, vis: z3 > 0 };
      };
      const blob = (pts, col) => {
        const mapped = pts.map(([la,lo]) => toXY(la,lo));
        if (!mapped.some(p=>p.vis)) return;
        ctx.beginPath();
        mapped.forEach((p,i) => i===0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
        ctx.closePath();
        ctx.fillStyle = col; ctx.fill();
      };
      blob([[20,68],[8,77],[24,88],[28,78]],"rgba(0,180,100,0.55)");       // India — green
      blob([[37,-6],[15,38],[-5,40],[-34,18],[5,8],[28,-12]],"rgba(0,160,90,0.4)");  // Africa
      blob([[60,5],[55,40],[45,40],[36,15],[44,5],[50,-5]],"rgba(0,150,80,0.38)");   // Europe
      blob([[60,55],[45,140],[20,105],[10,75],[40,45]],"rgba(0,155,85,0.38)");        // Asia
      blob([[-12,130],[-38,145],[-35,118],[-15,145]],"rgba(180,140,60,0.4)");        // Australia
      blob([[70,-160],[48,-65],[25,-97],[32,-117],[55,-130]],"rgba(0,145,75,0.38)");  // N.America
      blob([[10,-75],[-55,-68],[-5,-80]],"rgba(0,155,80,0.42)");                     // S.America

      ctx.restore();

      // Stroke edge
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2);
      ctx.strokeStyle = "rgba(70,140,255,0.35)"; ctx.lineWidth = 1.5; ctx.stroke();

      // Pulsing India dot
      const india = toXY(20, 78);
      if (india.vis) {
        const phase = (Date.now()/600) % (Math.PI*2);
        const ringR = R*0.06 + Math.sin(phase)*R*0.018;
        ctx.beginPath(); ctx.arc(india.x, india.y, ringR, 0, Math.PI*2);
        ctx.strokeStyle = `rgba(0,214,124,${0.25+0.35*Math.abs(Math.sin(phase))})`;
        ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(india.x, india.y, R*0.025, 0, Math.PI*2);
        ctx.fillStyle = "#00D67C"; ctx.fill();
      }
    };

    const loop = () => {
      rotRef.current += 0.006;
      draw();
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [size]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ display:"block", width:"100%", height:"auto" }}/>;
}

function Globe3D({ size = 340 }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const stateRef = useRef({ rot: 0, isDragging: false, lastX: 0, vel: 0 });

  const countries = [
    { name:"India", lat:20, lon:78, primary:true },
    { name:"Canada", lat:56, lon:-96 },
    { name:"USA", lat:38, lon:-97 },
    { name:"UAE", lat:24, lon:54 },
    { name:"Germany", lat:51, lon:10 },
    { name:"China", lat:35, lon:104 },
    { name:"UK", lat:54, lon:-2 },
    { name:"Japan", lat:36, lon:138 },
    { name:"Australia", lat:-25, lon:133 },
    { name:"Singapore", lat:1, lon:104 },
    { name:"Brazil", lat:-15, lon:-48 },
    { name:"South Africa", lat:-29, lon:25 },
  ];

  const latLon = (lat, lon, r, rot) => {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lon + 180 + rot * 180 / Math.PI) * Math.PI / 180;
    return {
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.cos(phi),
      z: r * Math.sin(phi) * Math.sin(theta),
    };
  };

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const S = size;
    const cx = S / 2, cy = S / 2, R = S * 0.42;

    const draw = () => {
      const { rot } = stateRef.current;
      ctx.clearRect(0, 0, S, S);

      // Outer glow
      const glowGrad = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.25);
      glowGrad.addColorStop(0, "rgba(30,100,255,0)");
      glowGrad.addColorStop(0.6, "rgba(30,100,255,0.08)");
      glowGrad.addColorStop(1, "rgba(30,100,255,0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill();

      // Globe base
      const grad = ctx.createRadialGradient(cx - R*0.25, cy - R*0.2, R*0.05, cx, cy, R);
      grad.addColorStop(0, "#1a4db8");
      grad.addColorStop(0.35, "#1246a8");
      grad.addColorStop(0.7, "#0a2d78");
      grad.addColorStop(1, "#050f2e");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad; ctx.fill();

      // Blue center glow
      const centerGlow = ctx.createRadialGradient(cx + R*0.1, cy - R*0.05, 0, cx + R*0.1, cy - R*0.05, R*0.6);
      centerGlow.addColorStop(0, "rgba(80,160,255,0.35)");
      centerGlow.addColorStop(0.5, "rgba(40,100,220,0.12)");
      centerGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = centerGlow; ctx.fill();

      // Grid lines
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = "rgba(100,180,255,0.12)"; ctx.lineWidth = 0.7;
      // Latitude lines
      for (let lat = -60; lat <= 60; lat += 30) {
        const y0 = cy + R * Math.sin(lat * Math.PI / 180);
        const rx = R * Math.cos(lat * Math.PI / 180);
        ctx.beginPath(); ctx.ellipse(cx, y0, rx, rx * 0.18, 0, 0, Math.PI * 2); ctx.stroke();
      }
      // Longitude lines
      for (let lon = 0; lon < 180; lon += 30) {
        const a = (lon + rot * 180 / Math.PI) * Math.PI / 180;
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(a)) * R, R, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      // Clip to globe for dots/arcs
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

      // Draw arcs from India to partners
      const india3d = latLon(20, 78, R, rot);
      const indiaVis = india3d.z > 0;
      const indiaX = cx + india3d.x, indiaY = cy - india3d.y;

      [{lat:24,lon:54},{lat:38,lon:-97},{lat:35,lon:104},{lat:51,lon:10},{lat:36,lon:138}].forEach(({lat,lon}) => {
        const p = latLon(lat, lon, R, rot);
        if (p.z > 0 && indiaVis) {
          const px = cx + p.x, py = cy - p.y;
          const midX = (indiaX + px) / 2, midY = (indiaY + py) / 2 - R * 0.22;
          ctx.beginPath();
          ctx.moveTo(indiaX, indiaY);
          ctx.quadraticCurveTo(midX, midY, px, py);
          ctx.strokeStyle = "rgba(0,214,124,0.5)"; ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
        }
      });

      // Dots
      countries.forEach(({ lat, lon, primary }) => {
        const p = latLon(lat, lon, R, rot);
        if (p.z < 0) return;
        const px = cx + p.x, py = cy - p.y;
        if (primary) {
          // Pulsing ring
          const phase = (Date.now() / 500) % (Math.PI * 2);
          const ringR = R * 0.055 + Math.sin(phase) * R * 0.015;
          ctx.beginPath(); ctx.arc(px, py, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,214,124,${0.3 + 0.3 * Math.abs(Math.sin(phase))})`; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.beginPath(); ctx.arc(px, py, R * 0.022, 0, Math.PI * 2);
          ctx.fillStyle = "#00D67C"; ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(px, py, R * 0.013, 0, Math.PI * 2);
          ctx.fillStyle = "#2E8FE8"; ctx.fill();
        }
      });

      ctx.restore();

      // Sphere edge highlight
      const edgeGrad = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R);
      edgeGrad.addColorStop(0, "rgba(50,120,255,0)");
      edgeGrad.addColorStop(1, "rgba(50,120,255,0.25)");
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(80,150,255,0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = edgeGrad; ctx.fill();
    };

    const loop = () => {
      const s = stateRef.current;
      if (!s.isDragging) { s.rot += 0.008; s.vel *= 0.95; }
      draw();
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    const onDown = e => { stateRef.current.isDragging = true; stateRef.current.lastX = e.clientX ?? e.touches?.[0]?.clientX; };
    const onUp   = () => { stateRef.current.isDragging = false; };
    const onMove = e => {
      if (!stateRef.current.isDragging) return;
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const dx = x - stateRef.current.lastX;
      stateRef.current.rot += dx * 0.01;
      stateRef.current.vel = dx * 0.01;
      stateRef.current.lastX = x;
    };
    cv.addEventListener("mousedown", onDown); cv.addEventListener("touchstart", onDown, {passive:true});
    window.addEventListener("mouseup", onUp); window.addEventListener("touchend", onUp);
    cv.addEventListener("mousemove", onMove); cv.addEventListener("touchmove", onMove, {passive:true});

    return () => {
      cancelAnimationFrame(animRef.current);
      cv.removeEventListener("mousedown", onDown); cv.removeEventListener("touchstart", onDown);
      window.removeEventListener("mouseup", onUp); window.removeEventListener("touchend", onUp);
      cv.removeEventListener("mousemove", onMove); cv.removeEventListener("touchmove", onMove);
    };
  }, [size]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ cursor:"grab", display:"block", width:"100%", height:"auto" }}/>;
}

function GlobeSection() {
  const { T } = useApp();
  const left  = ["India","USA","Germany","UK","Australia","Brazil"];
  const right = ["Canada","UAE","China","Japan","Singapore","South Africa"];
  return (
    <section id="globe" style={{ padding:"90px 5vw", background:T.bgDeep, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Global Footprint</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(24px,4vw,44px)", color:T.dark, margin:"0 0 12px", letterSpacing:-0.5 }}>
              Connecting India to <span style={{ color:T.blue }}>Every Corner</span> of the World
            </h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:520, margin:"0 auto", lineHeight:1.75 }}>
              Drag the globe to explore our trade routes. We operate across 40+ countries with active import-export pipelines.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          {/* Desktop: labels | globe | labels */}
          <div className="globe-desktop" style={{ display:"flex", alignItems:"center", justifyContent:"center" }}>
            <div style={{ display:"flex", flexDirection:"column", gap:22, marginRight:28, minWidth:110 }}>
              {left.map(c => (
                <div key={c} style={{ display:"flex", alignItems:"center", gap:8, justifyContent:"flex-end" }}>
                  <span style={{ fontSize:13, fontWeight: c==="India"?800:500, color: c==="India"?T.green:T.muted }}>{c}</span>
                  <div style={{ width:28, height:1, background: c==="India"?T.green:`${T.blue}66` }}/>
                  <div style={{ width:c==="India"?9:7, height:c==="India"?9:7, borderRadius:"50%", background:c==="India"?T.green:T.blue, flexShrink:0 }}/>
                </div>
              ))}
            </div>
            <div style={{ width:360, flexShrink:0 }}><Globe3D size={360}/></div>
            <div style={{ display:"flex", flexDirection:"column", gap:22, marginLeft:28, minWidth:110 }}>
              {right.map(c => (
                <div key={c} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:T.blue, flexShrink:0 }}/>
                  <div style={{ width:28, height:1, background:`${T.blue}66` }}/>
                  <span style={{ fontSize:13, fontWeight:500, color:T.muted }}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: globe top, countries grid below */}
          <div className="globe-mobile" style={{ display:"none", flexDirection:"column", alignItems:"center", gap:28 }}>
            <div style={{ width:"min(300px,85vw)" }}><Globe3D size={300}/></div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 24px", width:"100%", maxWidth:340 }}>
              {[...left,...right].map(c => (
                <div key={c} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:c==="India"?9:7, height:c==="India"?9:7, borderRadius:"50%", background:c==="India"?T.green:T.blue, flexShrink:0 }}/>
                  <span style={{ fontSize:13, fontWeight:c==="India"?800:500, color:c==="India"?T.green:T.muted }}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:32, marginTop:36, flexWrap:"wrap" }}>
            {[
              {dot:T.green, label:"India (HQ)"},
              {dot:T.blue,  label:"Partner Countries"},
              {line:true,   label:"Active Trade Routes"},
            ].map(({dot,line,label}) => (
              <div key={label} style={{ display:"flex", alignItems:"center", gap:8 }}>
                {dot  && <div style={{ width:10, height:10, borderRadius:"50%", background:dot }}/>}
                {line && <div style={{ width:24, height:2, background:`${T.green}88`, borderRadius:1 }}/>}
                <span style={{ fontSize:13, color:T.muted }}>{label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
      <style>{`
        @media(max-width:700px){
          .globe-desktop{display:none!important}
          .globe-mobile{display:flex!important}
        }
      `}</style>
    </section>
  );
}

/* ═══ NAV ═══ */
function Nav() {
  const { T, lang, setLang, currency, setCurrency } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [indOpen, setIndOpen] = useState(false);
  const L = LANGS[lang];
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Scroll to section on home page, navigate first if on another page
  const goSection = (id) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }), 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
    }
  };

  const navBg = scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.85)";

  const NAV_PAGES = [
    { label: L.nav_services,   path: "/services" },
    { label: L.nav_solutions,  path: "/solutions" },
    { label: L.nav_products,   path: "/products" },
    { label: L.nav_global,     path: "/global-reach" },
    { label: L.nav_why,        path: "/why-us" },
    { label: L.nav_automation, path: "/about" },
    { label: L.nav_contact,    path: "/contact" },
  ];

  const linkStyle = (path) => ({
    textDecoration:"none", color: location.pathname === path ? T.blue : T.muted,
    fontSize:13, fontWeight: location.pathname === path ? 700 : 600,
    transition:"color 0.2s", borderBottom: location.pathname === path ? `2px solid ${T.blue}` : "2px solid transparent",
    paddingBottom:2,
  });

  return (
    <>
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:300,
        height:68, display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 5vw",
        background: navBg,
        backdropFilter:"blur(18px)",
        borderBottom:`1px solid ${scrolled ? T.border : "transparent"}`,
        boxShadow: scrolled ? `0 2px 24px ${T.blue}14` : "none",
        transition:"all 0.3s ease",
      }}>
        {/* Logo */}
        <Link to="/" style={{ display:"flex", alignItems:"center", gap:12, textDecoration:"none" }}>
          <img src="/bsk-logo.png" alt="BSK Global EXIM Ventures" style={{ height:54, width:"auto", objectFit:"contain" }}
            onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }}
          />
          <div style={{ display:"none", width:40, height:40, borderRadius:10, background:`linear-gradient(135deg,${T.blue},${T.sky})`, alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:"#fff" }}>BSK</div>
          <div>
            <div style={{ fontWeight:800, fontSize:15.5, color:T.dark, lineHeight:1.1 }}>BSK Global EXIM</div>
            <div style={{ fontSize:9, color:T.green, letterSpacing:2.5, textTransform:"uppercase", fontWeight:700 }}>Ventures</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display:"flex", gap:22, alignItems:"center" }} className="dnav">
          {NAV_PAGES.map(({label, path}) => (
            <Link key={path} to={path} style={linkStyle(path)}
              onMouseEnter={e=>e.currentTarget.style.color=T.blue}
              onMouseLeave={e=>e.currentTarget.style.color=location.pathname===path?T.blue:T.muted}
            >{label}</Link>
          ))}
          <select value={currency} onChange={e=>setCurrency(e.target.value)} style={{ background:T.bg, border:`1px solid ${T.border}`, color:T.dark, borderRadius:7, padding:"5px 8px", fontSize:12, fontWeight:700, cursor:"pointer", outline:"none" }}>
            {Object.keys(CURRENCIES).map(c=><option key={c} value={c}>{c}</option>)}
          </select>
          <select value={lang} onChange={e=>setLang(e.target.value)} style={{ background:T.bg, border:`1px solid ${T.border}`, color:T.dark, borderRadius:7, padding:"5px 8px", fontSize:12, fontWeight:700, cursor:"pointer", outline:"none" }}>
            {Object.entries(LANGS).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
          </select>
          <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"10px 22px", borderRadius:8, fontWeight:700, fontSize:13, textDecoration:"none", boxShadow:`0 4px 20px ${T.blue}44`, transition:"opacity 0.2s" }}
            onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{L.nav_quote}</Link>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(o=>!o)} className="hnav" style={{ display:"none", background:"none", border:"none", cursor:"pointer", flexDirection:"column", gap:5 }}>
          {[0,1,2].map(i=><span key={i} style={{ display:"block", width:24, height:2, background:T.dark, borderRadius:2 }}/>)}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div style={{ position:"fixed", top:68, left:0, right:0, zIndex:299, background:"rgba(255,255,255,0.98)", borderBottom:`1px solid ${T.border}`, padding:"12px 5vw 20px", display:"flex", flexDirection:"column" }}>
          {NAV_PAGES.map(({label,path}) => (
            <Link key={path} to={path} onClick={()=>setOpen(false)} style={{ textDecoration:"none", borderBottom:`1px solid ${T.border}`, color:location.pathname===path?T.blue:T.dark, fontSize:15, fontWeight:600, padding:"13px 0", display:"block" }}>{label}</Link>
          ))}
          <select value={lang} onChange={e=>{setLang(e.target.value);setOpen(false);}} style={{ marginTop:12, background:T.bg, border:`1px solid ${T.border}`, color:T.dark, borderRadius:8, padding:10, fontSize:13, fontWeight:700 }}>
            {Object.entries(LANGS).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
          </select>
          <Link to="/contact" onClick={()=>setOpen(false)} style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px", borderRadius:8, fontWeight:700, fontSize:14, textDecoration:"none", textAlign:"center", marginTop:12 }}>{L.nav_quote} →</Link>
        </div>
      )}
      <style>{`@media(max-width:960px){.dnav{display:none!important}.hnav{display:flex!important}}`}</style>
    </>
  );
}

/* ═══ TICKER ═══ */
function Ticker() {
  const { T } = useApp();
  const items = [
    "Factory Automation","Pneumatic Systems","Motion Control","Customized Engineering Solutions",
    "Process Automation","Process Valves","Actuators & Positioners","Flow Control Solutions",
    "Mechanical Components","Linear Guides & Bearings","Power Transmission","MRO Solutions",
    "BMS Electrification","Low Voltage Systems","Industrial Control Panels","Building Management",
    "Global Trade & EXIM","Import & Export","Global Sourcing","Vendor Development",
    "Supply Chain & Logistics","International Logistics","Procurement Support","Project Management",
  ];
  const all = [...items,...items];
  return (
    <div style={{ overflow:"hidden", background:T.blue, padding:"9px 0", marginTop:68 }}>
      <div style={{ display:"flex", animation:"ticker 32s linear infinite", whiteSpace:"nowrap" }}>
        {all.map((item,i) => (
          <span key={i} style={{ padding:"0 32px", fontSize:11, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color: i%4===0 ? T.greenL : "rgba(255,255,255,0.65)" }}>
            {item}<span style={{ color:T.greenL, margin:"0 6px" }}>◆</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ═══ HERO ═══ */
/* ── HERO SHOWCASE — 4 capability tiles to instantly show what BSK does ── */
function HeroShowcase() {
  const { T } = useApp();
  const tiles = [
    { icon:"🏭", label:"Factory Automation" },
    { icon:"⚙️", label:"Process Automation" },
    { icon:"🌍", label:"Global Trade & EXIM" },
    { icon:"🚚", label:"Supply Chain & Logistics" },
  ];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, width:"min(380px,90vw)" }}>
      {tiles.map((t,i) => (
        <div key={t.label} style={{
          background:T.card, border:`1px solid ${T.border}`, borderRadius:14,
          padding:"16px 14px", textAlign:"center", boxShadow:`0 6px 24px ${T.blue}10`,
          animation:`floatHero 5s ease-in-out infinite`, animationDelay:`${i*0.3}s`,
        }}>
          <div style={{ fontSize:28, marginBottom:6 }}>{t.icon}</div>
          <div style={{ fontSize:11.5, fontWeight:700, color:T.dark, lineHeight:1.3 }}>{t.label}</div>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const { T, lang, setShowAI, setShowQuiz, setShowCalc } = useApp();
  const L = LANGS[lang];
  const [cnt, setCnt] = useState({ y:0, ind:0 });
  useEffect(() => {
    const t0=Date.now(); const dur=2200;
    const tick=()=>{const p=Math.min((Date.now()-t0)/dur,1);const e=1-Math.pow(1-p,3);setCnt({y:Math.floor(e*28),ind:Math.floor(e*15)});if(p<1)requestAnimationFrame(tick);};
    const id=setTimeout(()=>requestAnimationFrame(tick),400); return ()=>clearTimeout(id);
  }, []);

  const isRTL = lang === "ar";

  return (
    <section style={{ minHeight:"92vh", display:"flex", alignItems:"center", padding:"80px 5vw 60px", background:`linear-gradient(150deg,${T.white} 0%,${T.bg} 50%,${T.bgDeep} 100%)`, position:"relative", overflow:"hidden", direction: isRTL ? "rtl" : "ltr" }}>
      <div style={{ position:"absolute", top:"-10%", right:"-5%", width:600, height:600, borderRadius:"50%", background:`radial-gradient(circle,${T.blue}0D 0%,transparent 70%)`, pointerEvents:"none" }}/>
      <div style={{ position:"absolute", bottom:"-5%", left:"5%", width:400, height:400, borderRadius:"50%", background:`radial-gradient(circle,${T.green}0D 0%,transparent 70%)`, pointerEvents:"none" }}/>

      <div style={{ maxWidth:1200, margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr", gap:70, alignItems:"center" }} className="hero-grid">
        <div>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:`${T.green}18`, border:`1px solid ${T.green}44`, padding:"7px 16px", borderRadius:24, fontSize:11, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:T.green, marginBottom:26 }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:T.green, display:"inline-block", animation:"pulse 1.8s infinite" }}/>
            {L.hero_tag}
          </div>
          <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.3;transform:scale(0.7)}}`}</style>

          <h1 style={{ fontWeight:300, fontSize:"clamp(32px,4.2vw,56px)", lineHeight:1.12, color:T.dark, margin:"0 0 4px", letterSpacing:-1 }}>
            {L.hero_h1_1}
          </h1>
          <h1 style={{ fontWeight:300, fontSize:"clamp(32px,4.2vw,56px)", lineHeight:1.12, color:T.dark, margin:"0 0 18px", letterSpacing:-1 }}>
            {L.hero_h1_2}{" "}
            <span style={{ fontWeight:800, backgroundImage:`linear-gradient(90deg,${T.blue},${T.sky})`, backgroundSize:"100% 100%", backgroundRepeat:"no-repeat", WebkitBackgroundClip:"text", backgroundClip:"text", color:"transparent", WebkitTextFillColor:"transparent", display:"inline-block", willChange:"background-image" }}>{L.hero_h1_3}</span>
          </h1>

          {L.hero_subtitle && (
            <p style={{ fontSize:17, fontWeight:600, color:T.dark, maxWidth:500, margin:"0 0 12px", letterSpacing:0.1, lineHeight:1.5 }}>{L.hero_subtitle}</p>
          )}

          <p style={{ fontSize:15, lineHeight:1.82, color:T.muted, maxWidth:500, margin:"0 0 14px" }}>{L.hero_sub}</p>

          <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:`${T.blue}0A`, border:`1px solid ${T.blue}22`, borderRadius:10, padding:"10px 16px", marginBottom:28, maxWidth:480 }}>
            <span style={{ fontSize:14, flexShrink:0 }}>🏆</span>
            <span style={{ fontSize:12, fontWeight:700, color:T.blue, lineHeight:1.6, letterSpacing:0.1 }}>{L.hero_trust}</span>
          </div>

          {/* Tool Buttons */}
          <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:24 }}>
            {[
              { label: L.ai_btn,   action: ()=>setShowAI(true),   grad:`linear-gradient(135deg,#6C3DE8,#A855F7)` },
              { label: L.quiz_btn, action: ()=>setShowQuiz(true),  grad:`linear-gradient(135deg,#0891B2,#06B6D4)` },
              { label: L.calc_btn, action: ()=>setShowCalc(true),  grad:`linear-gradient(135deg,${T.green},#06D67C)` },
            ].map(({ label, action, grad }) => (
              <button key={label} onClick={action} style={{ background:grad, border:"none", color:"#fff", padding:"11px 18px", borderRadius:9, fontWeight:700, fontSize:12.5, cursor:"pointer", boxShadow:"0 4px 18px rgba(0,0,0,0.18)", transition:"transform 0.2s, box-shadow 0.2s", letterSpacing:0.2 }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,0.24)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 4px 18px rgba(0,0,0,0.18)";}}
              >{label}</button>
            ))}
          </div>

          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})} style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"16px 36px", borderRadius:10, fontWeight:700, fontSize:15.5, cursor:"pointer", boxShadow:`0 8px 32px ${T.blue}44`, transition:"transform 0.2s,box-shadow 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";}} onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";}}>{L.get_quote}</button>
            <a href="https://wa.me/919803030380?text=Hi%2C%20I%27d%20like%20to%20schedule%20a%20consultation%20with%20BSK%20Global%20EXIM." target="_blank" rel="noreferrer" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", background:"transparent", border:`2px solid ${T.blue}33`, color:T.blue, padding:"14px 32px", borderRadius:10, fontWeight:700, fontSize:15, cursor:"pointer", textDecoration:"none", transition:"border-color 0.2s,background 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.blue;}} onMouseLeave={e=>{e.currentTarget.style.borderColor=`${T.blue}33`;}}>{L.schedule_consult}</a>
          </div>

          <div style={{ marginTop:14 }}>
            <a href="/bsk-company-profile.pdf" target="_blank" rel="noreferrer" style={{ fontSize:12.5, fontWeight:700, color:T.muted, textDecoration:"underline", textDecorationColor:T.border }}>
              {L.download_profile}
            </a>
          </div>

          <div style={{ display:"flex", gap:32, marginTop:40, flexWrap:"wrap" }}>
            <div style={{ borderLeft:`3px solid ${T.green}`, paddingLeft:14 }}>
              <div style={{ fontWeight:900, fontSize:32, color:T.dark, lineHeight:1, letterSpacing:-0.5 }}>{cnt.y}+</div>
              <div style={{ fontSize:12, color:T.muted, marginTop:4, letterSpacing:0.3 }}>{L.stat_years}</div>
            </div>
            <div style={{ borderLeft:`3px solid ${T.green}`, paddingLeft:14 }}>
              <div style={{ fontWeight:900, fontSize:32, color:T.dark, lineHeight:1, letterSpacing:-0.5 }}>{cnt.ind}+</div>
              <div style={{ fontSize:12, color:T.muted, marginTop:4, letterSpacing:0.3 }}>{L.stat_industries}</div>
            </div>
            <div style={{ borderLeft:`3px solid ${T.green}`, paddingLeft:14 }}>
              <div style={{ fontWeight:900, fontSize:18, color:T.dark, lineHeight:1.15, letterSpacing:-0.3, maxWidth:120 }}>{L.stat_network}</div>
            </div>
            <div style={{ borderLeft:`3px solid ${T.green}`, paddingLeft:14 }}>
              <div style={{ fontWeight:900, fontSize:18, color:T.dark, lineHeight:1.15, letterSpacing:-0.3, maxWidth:120 }}>{L.stat_customer}</div>
            </div>
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", position:"relative", gap:24 }} className="hero-right">
          <div style={{ width:"min(380px,90vw)", flexShrink:0, position:"relative" }}>
            <HeroGlobe size={380} />
            {[
              {icon:"🚢",t:"Sea Freight",v:"Active",   pos:{bottom:"4%", left:"-8%"}},
              {icon:"✈️",t:"Air Cargo",  v:"Express",  pos:{top:"4%",    right:"-8%"}},
              {icon:"📦",t:"Delivered",  v:"On Time ✓",pos:{top:"46%",   right:"-14%"}},
            ].map(({icon,t:label,v,pos}) => (
              <div key={label} className="floating-card" style={{ position:"absolute", ...pos, zIndex:2, background:"#fff", border:`1px solid ${T.border}`, borderRadius:12, padding:"10px 14px", display:"flex", alignItems:"center", gap:10, boxShadow:`0 8px 32px ${T.blue}18`, animation:"floatHero 5s ease-in-out infinite" }}>
                <span style={{ fontSize:20 }}>{icon}</span>
                <div>
                  <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:0.5 }}>{label}</div>
                  <div style={{ fontSize:13, fontWeight:700, color:T.dark, marginTop:2 }}>{v}</div>
                </div>
              </div>
            ))}
          </div>
          <HeroShowcase/>
        </div>
        <style>{`@keyframes floatHero{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}`}</style>
      </div>
      <style>{`
        @media(max-width:860px){
          .hero-grid{grid-template-columns:1fr!important}
          .hero-right{margin-top:32px!important}
          .hero-right .floating-card{display:none!important}
        }
      `}</style>
    </section>
  );
}

/* ═══ TRUST STRIP ═══ */
function TrustStrip() {
  const { T, lang } = useApp();
  const L = LANGS[lang];
  const items = [L.trust_1, L.trust_2, L.trust_3];
  return (
    <section style={{ background:T.navy, padding:"22px 5vw" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", flexWrap:"wrap", justifyContent:"center", alignItems:"center", gap:"14px 36px" }}>
        {items.map((t,i) => (
          <div key={t} style={{ display:"flex", alignItems:"center", gap:36 }}>
            <span style={{ fontSize:13.5, fontWeight:700, color:"rgba(255,255,255,0.92)", letterSpacing:0.2, textAlign:"center" }}>{t}</span>
            {i < items.length-1 && <span style={{ color:T.greenL, fontSize:14, opacity:0.6 }} className="trust-sep">|</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══ SERVICES ═══ */
const SERVICES = [
  {
    icon:"🏭",
    title:"Factory Automation",
    badge:"Core Business",
    badgeColor:"#1246A8",
    desc:"Pneumatic, Motion Control, Industrial Automation & Customized Engineering Solutions.",
    tags:["Pneumatics","Motion Control","Industrial Sensors","Control Valves","PLC / HMI / SCADA","Customized Engineering"],
  },
  {
    icon:"⚙️",
    title:"Process Automation",
    badge:"Core Business",
    badgeColor:"#1246A8",
    desc:"Process Valves, Actuators, Positioners & Complete Flow Control Solutions for every industry.",
    tags:["Process Valves","Actuators & Positioners","Instrumentation","Flow Control Solutions","Customized Engineering"],
  },
  {
    icon:"🔩",
    title:"Mechanical Components",
    badge:"Products",
    badgeColor:"#00B86B",
    desc:"Linear Guides, Bearings, Power Transmission, Industrial Components & MRO Solutions.",
    tags:["Linear Guideways","All Types of Bearings","Power Transmission","Gearboxes & Motors","MRO Supplies"],
  },
  {
    icon:"⚡",
    title:"BMS Electrification",
    badge:"Products & Solutions",
    badgeColor:"#8B5CF6",
    desc:"Low Voltage Electrification, Industrial Control Panels & Building Management Solutions.",
    tags:["Low Voltage Systems","Control Panels","Power Distribution","Energy Management","HVAC Control"],
  },
  {
    icon:"🧰",
    title:"Tools Kits",
    badge:"Products",
    badgeColor:"#00B86B",
    desc:"High Quality Tools for Every Industry Need — industrial hand tools, torque tools, measuring instruments, tool kits and customized solutions as per application.",
    tags:["Industrial Hand Tools","Torque Tools","Measuring Instruments","Tool Kits & Sets","Maintenance Tools"],
  },
  {
    icon:"📦",
    title:"Import & Export",
    badge:"Trade Services",
    badgeColor:"#2E8FE8",
    desc:"Complete documentation, IEC/GST compliance and customs clearance for seamless cross-border trade. Door-to-door delivery.",
    tags:["Import & Export Docs","Customs Clearance","IEC/GST Compliance","Freight Coordination","Door-to-Door"],
  },
  {
    icon:"🌍",
    title:"Global Trade & EXIM",
    badge:"Consulting & Execution",
    badgeColor:"#2E8FE8",
    desc:"Import, Export, Global Sourcing, Vendor Development & International Trade Facilitation.",
    tags:["Global Sourcing","Vendor Development","Trade Facilitation","International Markets","40+ Countries"],
  },
  {
    icon:"🚚",
    title:"Supply Chain & Logistics",
    badge:"End-to-End Service",
    badgeColor:"#F59E0B",
    desc:"End-to-End Procurement, International Logistics, Supply Chain Optimization & Project Support.",
    tags:["International Logistics","Sea & Air Freight","Procurement","Supply Chain Optimization","Project Support"],
  },
];

function ServiceCard({ icon, title, badge, badgeColor, desc, tags }) {
  const { T } = useApp();
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ background: hov ? T.white : T.card, border:`1px solid ${hov ? T.blue+"33" : T.border}`, borderRadius:16, padding:"28px 24px", transition:"all 0.3s ease", boxShadow: hov ? `0 12px 40px ${T.blue}14` : `0 2px 12px ${T.blue}06`, transform: hov ? "translateY(-4px)" : "translateY(0)", cursor:"default", display:"flex", flexDirection:"column" }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
        <div style={{ fontSize:36 }}>{icon}</div>
        {badge && <span style={{ fontSize:9.5, fontWeight:700, padding:"3px 9px", borderRadius:20, background:`${badgeColor}18`, color:badgeColor, letterSpacing:0.5, textTransform:"uppercase", border:`1px solid ${badgeColor}28`, whiteSpace:"nowrap" }}>{badge}</span>}
      </div>
      <h3 style={{ fontWeight:800, fontSize:18, color:T.dark, margin:"0 0 10px" }}>{title}</h3>
      <p style={{ fontSize:13.5, color:T.muted, lineHeight:1.75, margin:"0 0 18px", flex:1 }}>{desc}</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {tags.map(t=><span key={t} style={{ fontSize:10.5, fontWeight:700, padding:"4px 10px", borderRadius:16, background:`${T.blue}0E`, color:T.blue }}>{t}</span>)}
      </div>
    </div>
  );
}

function Services() {
  const { T } = useApp();
  return (
    <section id="services" style={{ padding:"90px 5vw", background:T.white }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Our Core Business</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:"0 0 14px", letterSpacing:-0.5 }}>Eight Divisions. <span style={{ color:T.blue }}>One Trusted Partner.</span></h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:680, margin:"0 auto", lineHeight:1.75 }}>Factory Automation · Process Automation · Mechanical Components · BMS Electrification · Tools Kits · Import & Export · <strong style={{ color:T.blue }}>Global Trade & EXIM</strong> · Supply Chain & Logistics</p>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))", gap:22 }} className="svc-grid">
          {SERVICES.map((s,i) => <FadeIn key={s.title} delay={i*0.08}><ServiceCard {...s}/></FadeIn>)}
        </div>
      </div>
      <style>{`@media(max-width:900px){.svc-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.svc-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

/* ═══ SOLUTIONS — complete engineering solutions, not just products ═══ */
const SOLUTIONS = [
  {
    icon:"🌍",
    title:"Global Sourcing & Procurement Solutions",
    subtitle:"Supplier Identification · Vendor Qualification · Strategic Procurement",
    problem:"Finding reliable manufacturers, ensuring consistent product quality, managing supplier performance, and controlling procurement costs can be challenging in today's global marketplace.",
    approach:"We help businesses identify, evaluate, and develop reliable global supply sources for industrial products and engineered solutions. From supplier selection to quality assurance and logistics coordination, we provide complete sourcing support tailored to each customer's requirements.",
    outcome:"Reliable global sourcing partners, competitive procurement costs, consistent product quality, and sustainable long-term supply partnerships.",
    expertise:["Global Supplier Identification & Development","Vendor Evaluation & Qualification","Strategic Procurement","Industrial Products Sourcing","Cost Optimization & Negotiation","Product Quality Inspection & Verification","OEM & Private Label Sourcing","Supply Chain & Logistics Coordination","End-to-End Procurement Support"],
    impact:["Reliable global sourcing partners","Competitive procurement costs","Consistent product quality","Reduced supply chain risks","Shorter lead times","Improved supplier performance","Seamless procurement management","Sustainable long-term supply partnerships"],
    scope:{ label:"Industries Served", value:"Industrial Automation • Manufacturing • Engineering • Infrastructure • Packaging • Construction • Electrical • Process Industries • OEMs • Importers & Exporters" },
  },
  {
    icon:"📦",
    title:"Import-Export & International Trade Solutions",
    subtitle:"Export Development · Trade Compliance · Global Market Access",
    problem:"Expanding into international markets requires expertise in trade regulations, export documentation, customs compliance, logistics, and global market access.",
    approach:"BSK Global supports manufacturers, exporters, importers, and international buyers with complete import-export management and international trade consulting. We help businesses expand globally while ensuring regulatory compliance and efficient supply chain execution.",
    outcome:"Faster international market access, smooth cross-border trade, and sustainable global business growth.",
    expertise:["Export Business Development","International Buyer & Supplier Connect","Import-Export Documentation","Customs & Trade Compliance","Freight Forwarding Coordination","International Logistics Management","Global Distribution Support","Cross-Border Supply Chain Solutions","Market Entry & Trade Consulting","International Business Representation"],
    impact:["Faster international market access","Smooth cross-border trade","Reduced compliance risks","Optimized logistics costs","Reliable global supply chain","Increased export opportunities","Strong international business partnerships","Sustainable global business growth"],
    scope:{ label:"Global Markets", value:"India • USA • Canada • Europe • Middle East • Southeast Asia • Australia • Africa and other international markets." },
  },
  {
    icon:"💨",
    title:"Compressed Air Energy Audit",
    subtitle:"Air Leak Detection · Energy Analysis · Cost Savings",
    problem:"Most manufacturing plants waste 20–30% of compressed air energy through undetected leaks, incorrect pressure settings and inefficient compressor usage — directly impacting energy bills and productivity.",
    approach:"On-site audit of your complete compressed air system — air leak detection, pressure loss mapping, compressor performance evaluation, demand analysis, and a written report with prioritized savings recommendations.",
    outcome:"Measurable energy cost reduction, improved compressor lifespan, better pressure stability, and a clear ROI-backed action plan.",
    expertise:["Air Leak Detection & Quantification","Pressure Loss Analysis","Compressor Efficiency Review","System Demand Mapping","Energy Cost Calculation","Written Savings Report with ROI","Implementation Guidance & Follow-up"],
    impact:["20–35% energy cost reduction","Improved compressor lifespan","Better system pressure stability","Reduced carbon footprint","Actionable, costed improvement plan","Fast payback period"],
    scope:{ label:"Industries Served", value:"Manufacturing • Automotive • Pharmaceuticals • Food & Beverage • Textiles • Packaging • Process Industries • OEMs" },
  },
  {
    icon:"⚙️",
    title:"Industrial Automation Consulting",
    subtitle:"Plant Assessment · PLC/SCADA Review · Retrofit Planning",
    problem:"Plants running on outdated controls, manual processes or aging machinery face rising downtime, quality issues and competitive pressure from more automated peers.",
    approach:"28+ years of senior industrial automation expertise — on-site plant assessment, review of current controls & processes, gap analysis, and a practical improvement roadmap. No generic proposals — solutions designed around your plant's actual needs.",
    outcome:"Clear automation roadmap, reduced downtime, improved OEE, better product consistency, and cost-justified investment decisions.",
    expertise:["Plant Automation Assessment","PLC/SCADA Review & Optimization","Control Panel Engineering Advice","Retrofit & Upgrade Planning","Process Control Optimization","Technology Selection Guidance","Vendor-Neutral Recommendations"],
    impact:["Clear, actionable automation roadmap","Reduced unplanned downtime","Improved OEE (Overall Equipment Effectiveness)","Better product quality & consistency","Cost-justified investment decisions"],
    scope:{ label:"Industries Served", value:"Automotive • Manufacturing • Pharmaceuticals • Food & Beverage • Packaging • Steel & Metals • Textiles • OEMs & Machine Builders" },
  },
];

function SolutionCard({ s, i }) {
  const { T } = useApp();
  const [open, setOpen] = useState(i===0);
  return (
    <div style={{ background:T.card, border:`1px solid ${open?T.blue+"40":T.border}`, borderRadius:16, padding:"24px 26px", cursor:"pointer", transition:"all 0.25s" }}
      onClick={()=>setOpen(o=>!o)}>
      <div style={{ display:"flex", alignItems:"center", gap:16 }}>
        <div style={{ fontSize:30, flexShrink:0 }}>{s.icon}</div>
        <div style={{ flex:1 }}>
          <h3 style={{ fontWeight:800, fontSize:16.5, color:T.dark, margin:0 }}>{s.title}</h3>
          {s.subtitle && <div style={{ fontSize:12, color:T.muted, marginTop:3, fontWeight:600 }}>{s.subtitle}</div>}
        </div>
        <span style={{ fontSize:18, color:T.muted, transform:open?"rotate(180deg)":"none", transition:"transform 0.25s", flexShrink:0 }}>▾</span>
      </div>
      {open && (
        <div style={{ marginTop:18, display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <div style={{ fontSize:10.5, fontWeight:700, color:"#C0392B", textTransform:"uppercase", letterSpacing:0.6, marginBottom:4 }}>Client Challenge</div>
            <p style={{ fontSize:13, color:T.muted, lineHeight:1.65, margin:0 }}>{s.problem}</p>
          </div>
          <div>
            <div style={{ fontSize:10.5, fontWeight:700, color:T.blue, textTransform:"uppercase", letterSpacing:0.6, marginBottom:4 }}>BSK Global Solution</div>
            <p style={{ fontSize:13, color:T.muted, lineHeight:1.65, margin:0 }}>{s.approach}</p>
          </div>

          {s.expertise && (
            <div>
              <div style={{ fontSize:10.5, fontWeight:700, color:T.dark, textTransform:"uppercase", letterSpacing:0.6, marginBottom:8 }}>Our Expertise Includes</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {s.expertise.map(x => (
                  <span key={x} style={{ fontSize:11.5, fontWeight:600, padding:"5px 11px", borderRadius:14, background:`${T.blue}0E`, color:T.blue, border:`1px solid ${T.blue}22` }}>{x}</span>
                ))}
              </div>
            </div>
          )}

          <div>
            <div style={{ fontSize:10.5, fontWeight:700, color:T.green, textTransform:"uppercase", letterSpacing:0.6, marginBottom:4 }}>{s.impact ? "Business Impact" : "The Outcome"}</div>
            {s.impact ? (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:6 }}>
                {s.impact.map(x => (
                  <div key={x} style={{ display:"flex", alignItems:"flex-start", gap:6, fontSize:12.5, color:T.muted, lineHeight:1.5 }}>
                    <span style={{ color:T.green, flexShrink:0 }}>✓</span>{x}
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize:13, color:T.muted, lineHeight:1.65, margin:0 }}>{s.outcome}</p>
            )}
          </div>

          {s.scope && (
            <div style={{ paddingTop:6, borderTop:`1px solid ${T.border}` }}>
              <div style={{ fontSize:10.5, fontWeight:700, color:T.dark, textTransform:"uppercase", letterSpacing:0.6, marginBottom:4, marginTop:8 }}>{s.scope.label}</div>
              <p style={{ fontSize:12.5, color:T.muted, lineHeight:1.65, margin:0 }}>{s.scope.value}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Solutions() {
  const { T } = useApp();
  return (
    <section id="solutions" style={{ padding:"90px 5vw", background:T.bg, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Business Consulting & Execution</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:"0 0 14px", letterSpacing:-0.5 }}>Engineering <span style={{ color:T.blue }}>Solutions</span>, Not Just Trade</h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:600, margin:"0 auto", lineHeight:1.75 }}>We position BSK Global as a premium engineering, sourcing and international trade partner — backed by 28+ years of industrial experience. Click any card to explore.</p>
          </div>
        </FadeIn>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {SOLUTIONS.map((s,i) => <FadeIn key={s.title} delay={i*0.07}><SolutionCard s={s} i={i}/></FadeIn>)}
        </div>
      </div>
    </section>
  );
}

/* ═══ MECHANICAL PRODUCTS ═══ */
const PRODUCT_GROUPS = [
  {
    icon:"⚙️", title:"Power Transmission & Motion Control",
    items:["Linear Guideways & Guide Blocks","Linear Bearings & Shaft Supports","Ball Screws & Lead Screws","Couplings & Locking Assemblies","Gearboxes & Geared Motors"],
  },
  {
    icon:"🔩", title:"Bearings & Drive Components",
    items:["All Types of Industrial Bearings","Pillow Block Bearings","Chains, Sprockets & Pulleys","Timing Belts & V-Belts","Industrial Rollers"],
  },
  {
    icon:"🏗️", title:"Conveying & Fluid Power",
    items:["Conveyor Components","Hydraulic & Pneumatic Accessories"],
  },
  {
    icon:"🔧", title:"Engineering & Electrical",
    items:["Engineering & Industrial Products","Electrical & Electrification Components","Industrial Safety Products","Machine Spare Parts"],
  },
  {
    icon:"📦", title:"Custom & Maintenance Supply",
    items:["OEM & Custom Engineered Components","MRO (Maintenance, Repair & Operations) Supplies","Packaging Machinery Components"],
  },
];

function Products() {
  const { T } = useApp();
  return (
    <section id="products" style={{ padding:"90px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Engineered for Industry</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:"0 0 14px", letterSpacing:-0.5 }}>Mechanical <span style={{ color:T.blue }}>Products</span></h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:560, margin:"0 auto", lineHeight:1.75 }}>Sourced and supplied through our global network — components manufacturers and OEMs trust for performance and reliability.</p>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:18 }}>
          {PRODUCT_GROUPS.map((g,i) => (
            <FadeIn key={g.title} delay={i*0.06}>
              <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:"24px 22px", height:"100%", boxSizing:"border-box" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                  <span style={{ fontSize:24 }}>{g.icon}</span>
                  <h3 style={{ fontWeight:800, fontSize:14.5, color:T.dark, margin:0, lineHeight:1.3 }}>{g.title}</h3>
                </div>
                <ul style={{ margin:0, padding:0, listStyle:"none", display:"flex", flexDirection:"column", gap:7 }}>
                  {g.items.map(it => (
                    <li key={it} style={{ display:"flex", alignItems:"flex-start", gap:7, fontSize:12.5, color:T.muted, lineHeight:1.5 }}>
                      <span style={{ color:T.blue, flexShrink:0 }}>•</span>{it}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{ marginTop:28, textAlign:"center" }}>
            <a href="https://wa.me/919803030380?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20mechanical%20components." target="_blank" rel="noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#25D366", color:"#fff", padding:"12px 24px", borderRadius:10, fontWeight:700, fontSize:13.5, textDecoration:"none" }}>
              💬 Enquire About a Component
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


const CORE_VALUES = ["Integrity","Customer First","Engineering Excellence","Innovation","Reliability","Long-Term Partnerships","Global Standards"];

const INDUSTRIES = [
  {icon:"🚗",t:"Automotive"},{icon:"💊",t:"Pharmaceuticals"},{icon:"🥤",t:"Food & Beverage"},
  {icon:"🛒",t:"FMCG"},{icon:"📦",t:"Packaging"},{icon:"⚗️",t:"Chemical & Process"},
  {icon:"🔍",t:"Glass Industry"},{icon:"🔩",t:"Steel & Metals"},{icon:"🧵",t:"Textile"},
  {icon:"🏗️",t:"Cement"},{icon:"⚡",t:"Power & Energy"},{icon:"🏭",t:"OEMs & Machine Builders"},
  {icon:"🚚",t:"Warehousing & Logistics"},
];

function MissionVisionValues() {
  const { T } = useApp();
  return (
    <section id="mission" style={{ padding:"90px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>What Drives Us</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>Mission, Vision <span style={{ color:T.blue }}>& Values</span></h2>
          </div>
        </FadeIn>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:40, alignItems:"start" }} className="mv-grid">
          <FadeIn delay={0.05} style={{ height:"100%" }}>
            <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:"30px 28px", height:"100%", boxSizing:"border-box" }}>
              <div style={{ fontSize:28, marginBottom:14 }}>🎯</div>
              <h3 style={{ fontWeight:800, fontSize:18, color:T.dark, margin:"0 0 10px" }}>Our Mission</h3>
              <p style={{ fontSize:13.5, color:T.muted, lineHeight:1.75, margin:0 }}>To become a trusted global partner by delivering innovative Industrial & Process Automation solutions, reliable global sourcing and international trade services that improve productivity, quality and long-term business success.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} style={{ height:"100%" }}>
            <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:"30px 28px", height:"100%", boxSizing:"border-box" }}>
              <div style={{ fontSize:28, marginBottom:14 }}>🔭</div>
              <h3 style={{ fontWeight:800, fontSize:18, color:T.dark, margin:"0 0 10px" }}>Our Vision</h3>
              <p style={{ fontSize:13.5, color:T.muted, lineHeight:1.75, margin:0 }}>To establish BSK Global EXIM Ventures as one of India's most trusted engineering, automation and international trade companies, connecting manufacturers and customers worldwide through innovation, integrity and sustainable partnerships.</p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <div style={{ marginBottom:60, marginTop:8 }}>
            <h3 style={{ fontWeight:800, fontSize:16, color:T.dark, margin:"0 0 16px", textAlign:"center" }}>Our Values</h3>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10, justifyContent:"center" }}>
              {CORE_VALUES.map(v => (
                <span key={v} style={{ fontSize:12.5, fontWeight:700, padding:"9px 18px", borderRadius:24, background:`${T.blue}0E`, border:`1px solid ${T.blue}28`, color:T.blue }}>{v}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        <div id="industries" style={{ scrollMarginTop:90 }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:36 }}>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Sectors We Serve</div>
              <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,38px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>Industries We Serve</h2>
            </div>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12 }}>
            {INDUSTRIES.map((ind,i) => (
              <FadeIn key={ind.t} delay={i*0.03}>
                <div style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"16px 14px", textAlign:"center", transition:"all 0.2s" }}>
                  <div style={{ fontSize:24, marginBottom:8 }}>{ind.icon}</div>
                  <div style={{ fontSize:12.5, fontWeight:700, color:T.dark }}>{ind.t}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:760px){.mv-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

function WhyUs() {
  const { T } = useApp();
  const points = [
    {icon:"🏆",title:"28+ Years of Industrial Experience",desc:"Decades of hands-on expertise across automotive, manufacturing and industrial automation sectors."},
    {icon:"⚙️",title:"Factory & Process Automation",desc:"Strong technical understanding of PLC/SCADA systems, control panels, and production-line automation."},
    {icon:"🌐",title:"Leading German Automation Background",desc:"Senior-level experience with a leading German automation company, serving customers across Himachal Pradesh."},
    {icon:"🛠️",title:"Customer-Focused Engineering",desc:"Solutions built around your plant's real needs — not generic, one-size-fits-all proposals."},
    {icon:"🌍",title:"Global Sourcing Network",desc:"Reliable supplier connections across 40+ countries for components, machinery and raw materials."},
    {icon:"📦",title:"Import & Export Expertise",desc:"End-to-end trade documentation, customs and compliance handled by an IEC & GST registered entity."},
    {icon:"⚡",title:"Fast Response, Professional Support",desc:"Dedicated advisor for every client — quick turnaround on quotes and technical queries."},
    {icon:"📍",title:"Serving North India & Global Markets",desc:"Strong on-ground presence in Punjab, Haryana & Himachal Pradesh, with reach to international buyers."},
  ];
  return (
    <section id="why-us" style={{ padding:"90px 5vw", background:T.bg, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Why Choose BSK Global?</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>The <span style={{ color:T.blue }}>BSK Advantage</span></h2>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:18 }} className="why-grid">
          {points.map((p,i) => (
            <FadeIn key={p.title} delay={i*0.07}>
              <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:14, padding:"26px 22px" }}>
                <div style={{ fontSize:32, marginBottom:12 }}>{p.icon}</div>
                <h3 style={{ fontWeight:800, fontSize:16.5, color:T.dark, margin:"0 0 8px" }}>{p.title}</h3>
                <p style={{ fontSize:13.5, color:T.muted, lineHeight:1.65, margin:0 }}>{p.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:1100px){.why-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.why-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

function Process() {
  const { T } = useApp();
  const steps = [
    {n:"01",title:"Consultation",desc:"Share your trade requirement — product, country, quantity, timeline. We listen and advise."},
    {n:"02",title:"Strategy & Quote",desc:"We design the optimal route, documentation checklist, and provide a clear, itemized quote."},
    {n:"03",title:"Execution",desc:"Our team handles logistics, customs, freight booking, and compliance — end to end."},
    {n:"04",title:"Delivery & Support",desc:"Your goods delivered on time. Post-delivery support and documentation for future trades."},
  ];
  return (
    <section id="process" style={{ padding:"90px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>How It Works</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>Our <span style={{ color:T.blue }}>Simple Process</span></h2>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="proc-grid">
          {steps.map((s,i) => (
            <FadeIn key={s.n} delay={i*0.1}>
              <div style={{ textAlign:"center", position:"relative" }}>
                <div style={{ width:64, height:64, borderRadius:"50%", background:`linear-gradient(135deg,${T.blue},${T.sky})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", boxShadow:`0 8px 24px ${T.blue}33` }}>
                  <span style={{ fontWeight:900, fontSize:18, color:"#fff" }}>{s.n}</span>
                </div>
                {i<steps.length-1 && <div style={{ position:"absolute", top:32, left:"60%", width:"40%", height:2, background:`linear-gradient(90deg,${T.blue}44,${T.sky}22)` }} className="proc-line"/>}
                <h3 style={{ fontWeight:800, fontSize:16, color:T.dark, margin:"0 0 8px" }}>{s.title}</h3>
                <p style={{ fontSize:13, color:T.muted, lineHeight:1.65, margin:0 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:860px){.proc-grid{grid-template-columns:repeat(2,1fr)!important}.proc-line{display:none!important}}`}</style>
    </section>
  );
}

function Testimonials() {
  const { T } = useApp();
  const [idx, setIdx] = useState(0);
  const reviews = [
    {name:"Rajesh Kumar",company:"Textile Exports, Ludhiana",text:"BSK handled our first export to UAE flawlessly. Documentation, freight, customs — everything was perfect. Highly recommend!",stars:5},
    {name:"Priya Sharma",company:"Pharma Imports, Delhi",text:"Found us the best freight rates for importing from China. The team is responsive and deeply knowledgeable about compliance.",stars:5},
    {name:"Mohammed Al-Rashid",company:"Trading Co., Dubai",text:"Excellent partner for India-UAE trade corridors. BSK's network and reliability is unmatched. Our preferred logistics partner.",stars:5},
    {name:"Gurpreet Singh",company:"Auto Parts, Jalandhar",text:"They handled a complex multi-country shipment for us without any issues. Professional team with great industry connections.",stars:5},
  ];
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i+1)%reviews.length), 5000);
    return () => clearInterval(id);
  }, []);
  const r = reviews[idx];
  return (
    <section style={{ padding:"80px 5vw", background:T.bg, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <FadeIn>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Client Stories</div>
          <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,40px)", color:T.dark, margin:"0 0 44px", letterSpacing:-0.5 }}>What Our <span style={{ color:T.blue }}>Clients Say</span></h2>
          <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:20, padding:"40px 36px", boxShadow:`0 8px 40px ${T.blue}0A`, minHeight:180, transition:"all 0.3s" }}>
            <div style={{ fontSize:32, marginBottom:10, color:T.blue }}>❝</div>
            <p style={{ fontSize:15.5, color:T.dark, lineHeight:1.8, margin:"0 0 22px", fontStyle:"italic" }}>{r.text}</p>
            <div style={{ color:"#F59E0B", fontSize:18, marginBottom:12 }}>{"★".repeat(r.stars)}</div>
            <div style={{ fontWeight:800, fontSize:15, color:T.dark }}>{r.name}</div>
            <div style={{ fontSize:12, color:T.muted, marginTop:3 }}>{r.company}</div>
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:20 }}>
            {reviews.map((_,i) => (
              <button key={i} onClick={()=>setIdx(i)} style={{ width: i===idx?24:8, height:8, borderRadius:4, background: i===idx?T.blue:T.border, border:"none", cursor:"pointer", transition:"all 0.3s" }}/>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact() {
  const { T } = useApp();
  const [form, setForm] = useState({name:"",company:"",gstin:"",phone:"",email:"",service:"",origin:"",destination:"",message:""});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const handle = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => {
    const req = ["name","phone","email","service","message"];
    const errs = {};
    req.forEach(k=>{if(!form[k].trim())errs[k]=true;});
    if (Object.keys(errs).length){setErrors(errs);setTimeout(()=>setErrors({}),2500);return;}
    const wa=[`🌐 *New Inquiry — BSK Global EXIM*`,``,`👤 *Name:* ${form.name}`,`🏢 *Company:* ${form.company||"—"}`,`🧾 *GSTIN:* ${form.gstin||"—"}`,`📞 *Phone:* ${form.phone}`,`📧 *Email:* ${form.email}`,`📦 *Service:* ${form.service}`,`🛫 *Origin:* ${form.origin||"—"}`,`🛬 *Destination:* ${form.destination||"—"}`,``,`📝 *Requirement:*`,form.message].join("\n");
    window.open(`https://wa.me/919803030380?text=${encodeURIComponent(wa)}`,"_blank");
    const sub=encodeURIComponent(`New Trade Inquiry from ${form.name} — BSK Global EXIM`);
    const body=encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company||"—"}\nGSTIN: ${form.gstin||"—"}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nOrigin: ${form.origin||"—"}\nDestination: ${form.destination||"—"}\n\nRequirement:\n${form.message}`);
    window.open(`mailto:info@bskglobalexim.com?subject=${sub}&body=${body}`,"_blank");
    setSubmitted(true);
  };
  const inp = key => ({ width:"100%", boxSizing:"border-box", background:T.bg, border:`1px solid ${errors[key]?"#e05555":T.border}`, borderRadius:9, padding:"11px 14px", color:T.dark, fontSize:14, outline:"none", transition:"border-color 0.2s,background 0.2s", fontFamily:"inherit" });
  return (
    <section id="contact" style={{ padding:"100px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:64, alignItems:"start" }} className="ct-grid">
        <FadeIn>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Get in Touch</div>
          <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,42px)", color:T.dark, margin:"0 0 16px", letterSpacing:-0.5 }}>Ready to Trade <span style={{ color:T.blue }}>Globally?</span></h2>
          <p style={{ fontSize:15, color:T.muted, lineHeight:1.75, marginBottom:36 }}>Tell us your shipment or trade requirement. Our experts respond with a tailored solution and quote within 24 hours.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[
              {href:"mailto:info@bskglobalexim.com",icon:"✉️",label:"Email",val:"info@bskglobalexim.com",bg:`${T.blue}12`},
              {href:"tel:+919803030380",icon:"📞",label:"Call / WhatsApp",val:"+91 98030 30380",bg:`${T.green}12`},
              {href:"tel:+919461001313",icon:"📞",label:"Alternate",val:"+91 94610 01313",bg:`${T.green}12`},
            ].map(({href,icon,label,val,bg})=>(
              <a key={val} href={href} style={{ display:"flex", alignItems:"center", gap:14, background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"13px 16px", textDecoration:"none", transition:"border-color 0.2s,box-shadow 0.2s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=`${T.blue}33`;e.currentTarget.style.boxShadow=`0 4px 20px ${T.blue}0E`;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.boxShadow="none";}}>
                <div style={{ width:40, height:40, borderRadius:10, background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{icon}</div>
                <div>
                  <div style={{ fontSize:10.5, color:T.muted, letterSpacing:0.5, textTransform:"uppercase" }}>{label}</div>
                  <div style={{ fontSize:14, fontWeight:700, color:T.dark, marginTop:2 }}>{val}</div>
                </div>
              </a>
            ))}
            <a href="https://wa.me/919803030380" target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, background:"#25D366", borderRadius:12, padding:"14px 18px", textDecoration:"none", marginTop:4, boxShadow:"0 4px 20px #25D36633", transition:"opacity 0.2s" }}
              onMouseEnter={e=>e.currentTarget.style.opacity="0.88"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span style={{ fontWeight:700, fontSize:14, color:"white" }}>Chat on WhatsApp</span>
            </a>
            {/* Address + GST */}
            <div style={{ display:"flex", alignItems:"flex-start", gap:14, background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"13px 16px" }}>
              <div style={{ width:40, height:40, borderRadius:10, background:`${T.blue}12`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>📍</div>
              <div>
                <div style={{ fontSize:10.5, color:T.muted, letterSpacing:0.5, textTransform:"uppercase", marginBottom:4 }}>Office Address</div>
                <div style={{ fontSize:13.5, fontWeight:600, color:T.dark, lineHeight:1.65 }}>
                  Flat No. 419, 4th Floor, I Block<br/>
                  Aura Avenue, Kharar Morinda Road<br/>
                  Khanpur, S.A.S Nagar, Punjab – 140301
                </div>
                <div style={{ marginTop:8, display:"flex", flexWrap:"wrap", gap:6 }}>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:`${T.blue}0E`, border:`1px solid ${T.blue}22`, borderRadius:6, padding:"4px 10px" }}>
                    <span style={{ fontSize:9.5, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:0.8 }}>GSTIN</span>
                    <span style={{ fontSize:12, fontWeight:800, color:T.blue, letterSpacing:0.5 }}>03BDRPS0156E1ZM</span>
                  </div>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:`${T.green}0E`, border:`1px solid ${T.green}22`, borderRadius:6, padding:"4px 10px" }}>
                    <span style={{ fontSize:9.5, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:0.8 }}>IEC</span>
                    <span style={{ fontSize:12, fontWeight:800, color:T.green, letterSpacing:0.5 }}>BDRPS0156E</span>
                  </div>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(168,85,247,0.08)", border:"1px solid rgba(168,85,247,0.2)", borderRadius:6, padding:"4px 10px" }}>
                    <span style={{ fontSize:9.5, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:0.8 }}>MSME</span>
                    <span style={{ fontSize:12, fontWeight:800, color:"#A855F7", letterSpacing:0.3 }}>UDYAM-PB-20-0130960</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:20, padding:"38px 34px", boxShadow:`0 8px 48px ${T.blue}0A` }}>
            {!submitted ? <>
              <h3 style={{ fontWeight:800, fontSize:21, color:T.dark, margin:"0 0 6px" }}>Send Your Requirement</h3>
              <p style={{ fontSize:12.5, color:T.muted, margin:"0 0 26px" }}>Fields marked * are required. We respond within 24 hours.</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                {[{k:"name",lb:"Full Name *",ph:"Your full name"},{k:"company",lb:"Company",ph:"Company name"},{k:"phone",lb:"Phone / WhatsApp *",ph:"+91 XXXXX XXXXX"},{k:"email",lb:"Email *",ph:"you@example.com"}].map(({k,lb,ph})=>(
                  <div key={k}>
                    <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>{lb}</label>
                    <input value={form[k]} onChange={e=>handle(k,e.target.value)} placeholder={ph} style={inp(k)}
                      onFocus={e=>{e.target.style.borderColor=T.sky;e.target.style.background=T.white;}}
                      onBlur={e=>{e.target.style.borderColor=T.border;e.target.style.background=T.bg;}}/>
                  </div>
                ))}
                <div style={{ gridColumn:"span 2" }}>
                  <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>GSTIN <span style={{ fontWeight:500, textTransform:"none", letterSpacing:0 }}>(optional — required for tax invoicing &amp; IGST credit)</span></label>
                  <input value={form.gstin} onChange={e=>handle("gstin",e.target.value.toUpperCase())} placeholder="e.g. 03BDRPS0156E1ZM" maxLength={15} style={inp("gstin")}
                    onFocus={e=>{e.target.style.borderColor=T.sky;e.target.style.background=T.white;}}
                    onBlur={e=>{e.target.style.borderColor=T.border;e.target.style.background=T.bg;}}/>
                  {form.gstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z]\d[A-Z]\d[A-Z]$/.test(form.gstin) && (
                    <div style={{ fontSize:11, color:"#e0a23a", marginTop:5 }}>⚠ Doesn't match the standard 15-character GSTIN format — double-check before submitting.</div>
                  )}
                </div>
                <div style={{ gridColumn:"span 2" }}>
                  <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>Service Required *</label>
                  <select value={form.service} onChange={e=>handle("service",e.target.value)} style={{ ...inp("service"), appearance:"none" }}>
                    <option value="" disabled>Select a service…</option>
                    {["Import — Global Sourcing","Export — Expand Globally","Sea Freight (FCL / LCL)","Air Freight / Express Cargo","Customs Clearance","Global Business Connect","Trade Finance Assistance","Other / Not Sure"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
                {[{k:"origin",lb:"Origin Country",ph:"e.g. India, China…"},{k:"destination",lb:"Destination Country",ph:"e.g. UAE, USA…"}].map(({k,lb,ph})=>(
                  <div key={k}>
                    <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>{lb}</label>
                    <input value={form[k]} onChange={e=>handle(k,e.target.value)} placeholder={ph} style={inp(k)}
                      onFocus={e=>{e.target.style.borderColor=T.sky;e.target.style.background=T.white;}}
                      onBlur={e=>{e.target.style.borderColor=T.border;e.target.style.background=T.bg;}}/>
                  </div>
                ))}
                <div style={{ gridColumn:"span 2" }}>
                  <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>Your Requirement *</label>
                  <textarea value={form.message} onChange={e=>handle("message",e.target.value)} placeholder="Cargo details, quantity, timeline, specific needs…" rows={4}
                    style={{ ...inp("message"), resize:"vertical", minHeight:100 }}
                    onFocus={e=>{e.target.style.borderColor=T.sky;e.target.style.background=T.white;}}
                    onBlur={e=>{e.target.style.borderColor=T.border;e.target.style.background=T.bg;}}/>
                </div>
              </div>
              <button onClick={submit} style={{ marginTop:20, width:"100%", background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:15, borderRadius:10, fontSize:15, fontWeight:800, cursor:"pointer", letterSpacing:0.4, boxShadow:`0 8px 32px ${T.blue}44`, transition:"opacity 0.2s,transform 0.2s" }}
                onMouseEnter={e=>{e.currentTarget.style.opacity="0.87";e.currentTarget.style.transform="translateY(-1px)";}}
                onMouseLeave={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform="translateY(0)";}}>Send Inquiry — Get Free Quote →</button>
              <p style={{ textAlign:"center", fontSize:11.5, color:T.muted, marginTop:12 }}>🔒 Your information is confidential and never shared.</p>
            </> : (
              <div style={{ textAlign:"center", padding:"40px 16px" }}>
                <div style={{ fontSize:56, marginBottom:18 }}>✅</div>
                <h3 style={{ fontWeight:900, fontSize:26, color:T.green, margin:"0 0 10px" }}>Inquiry Received!</h3>
                <p style={{ fontSize:15, color:T.muted, lineHeight:1.7 }}>Thank you for reaching out to <strong style={{ color:T.dark }}>BSK Global EXIM Ventures</strong>.<br/>Our team will contact you within <strong style={{ color:T.blue }}>24 hours</strong>.</p>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
      <style>{`@media(max-width:860px){.ct-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

/* ═══ TRUST VALUES STRIP (from brochure) ═══ */
function TrustValues() {
  const { T } = useApp();
  const vals = [
    { icon:"🛡️", title:"Reliable Solutions",    sub:"Quality You Can Trust" },
    { icon:"🤝", title:"Trusted Partnerships",  sub:"Building Long-Term Relationships" },
    { icon:"📈", title:"Driving Growth",        sub:"Creating Value Together" },
    { icon:"🌐", title:"Global Reach",          sub:"Local Expertise, Global Presence" },
  ];
  return (
    <section style={{ background:T.navy, padding:"36px 5vw" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:0 }}>
        {vals.map((v, i) => (
          <div key={v.title} style={{
            display:"flex", alignItems:"center", gap:14, padding:"18px 24px",
            borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
          }}>
            <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{v.icon}</div>
            <div>
              <div style={{ fontWeight:800, fontSize:14, color:"#fff", letterSpacing:0.2 }}>{v.title}</div>
              <div style={{ fontSize:11.5, color:"rgba(255,255,255,0.45)", marginTop:2 }}>{v.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const { T } = useApp();
  const sc = id => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  return (
    <footer style={{ background:T.navy, padding:"44px 5vw 24px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:28, paddingBottom:28, borderBottom:"1px solid rgba(255,255,255,0.1)" }}>
          <div>
            <div style={{ fontWeight:900, fontSize:21, color:"#fff", letterSpacing:-0.3 }}>BSK <span style={{ color:T.greenL }}>Global EXIM</span> Ventures</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", letterSpacing:3, textTransform:"uppercase", marginTop:6 }}>Import · Export · Global Connect</div>
            <div style={{ marginTop:18, display:"flex", gap:10 }}>
              {[
                {href:"https://wa.me/919803030380",svg:<svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.6)"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>},
                {href:"mailto:info@bskglobalexim.com",svg:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>},
                {href:"http://www.linkedin.com/in/bhupinder-singh-paul-48733b31",svg:<svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.6)"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>},
              ].map(({href,svg},i)=>(
                <a key={i} href={href} target="_blank" rel="noreferrer" style={{ width:36,height:36,borderRadius:8,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none",transition:"background 0.2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.16)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}>{svg}</a>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", gap:48, flexWrap:"wrap" }}>
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:14 }}>Navigation</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {[["services","Services"],["solutions","Solutions"],["products","Products"],["industries","Industries"],["mission","Mission"],["globe","Global Reach"],["why-us","Why Us"],["process","Process"],["founder","Meet Founder"],["contact","Contact"]].map(([id,l])=>(
                  <button key={id} onClick={()=>sc(id)} style={{ background:"none",border:"none",color:"rgba(255,255,255,0.5)",fontSize:13,cursor:"pointer",textAlign:"left",padding:0,transition:"color 0.2s" }}
                    onMouseEnter={e=>e.target.style.color=T.greenL} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:14 }}>Contact</div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <a href="mailto:info@bskglobalexim.com" style={{ color:"rgba(255,255,255,0.5)",fontSize:13,textDecoration:"none" }}>info@bskglobalexim.com</a>
                <a href="mailto:sales@bskglobalexim.com" style={{ color:"rgba(255,255,255,0.5)",fontSize:13,textDecoration:"none" }}>sales@bskglobalexim.com</a>
                <a href="tel:+919803030380" style={{ color:"rgba(255,255,255,0.5)",fontSize:13,textDecoration:"none" }}>+91 98030 30380</a>
                <a href="tel:+919461001313" style={{ color:"rgba(255,255,255,0.5)",fontSize:13,textDecoration:"none" }}>+91 94610 01313</a>
              </div>
            </div>
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:14 }}>Office Address</div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                <span style={{ color:"rgba(255,255,255,0.55)", fontSize:13, lineHeight:1.7 }}>
                  Flat No. 419, 4th Floor, I Block<br/>
                  Aura Avenue, Kharar Morinda Road<br/>
                  Khanpur, S.A.S Nagar<br/>
                  Punjab – 140301
                </span>
                <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:6 }}>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:8, padding:"7px 12px" }}>
                    <span style={{ fontSize:10, fontWeight:700, letterSpacing:1, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>GSTIN</span>
                    <span style={{ fontSize:12, fontWeight:800, color:"rgba(255,255,255,0.75)", letterSpacing:0.5 }}>03BDRPS0156E1ZM</span>
                  </div>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:8, padding:"7px 12px" }}>
                    <span style={{ fontSize:10, fontWeight:700, letterSpacing:1, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>IEC</span>
                    <span style={{ fontSize:12, fontWeight:800, color:"rgba(255,255,255,0.75)", letterSpacing:0.5 }}>BDRPS0156E</span>
                  </div>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:8, padding:"7px 12px" }}>
                    <span style={{ fontSize:10, fontWeight:700, letterSpacing:1, color:"rgba(255,255,255,0.4)", textTransform:"uppercase" }}>MSME</span>
                    <span style={{ fontSize:12, fontWeight:800, color:"rgba(255,255,255,0.75)", letterSpacing:0.5 }}>UDYAM-PB-20-0130960</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10, paddingTop:22 }}>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.3)" }}>© 2026 BSK Global EXIM Ventures. All rights reserved.</div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>Connecting Businesses · Delivering Trust · Creating Global Opportunities</div>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { T } = useApp();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{ position:"fixed",bottom:28,right:28,zIndex:200,width:46,height:46,borderRadius:"50%",background:`linear-gradient(135deg,${T.blue},${T.sky})`,border:"none",color:"#fff",fontSize:18,cursor:"pointer",boxShadow:`0 4px 20px ${T.blue}55`,opacity:show?1:0,transform:show?"translateY(0) scale(1)":"translateY(16px) scale(0.8)",transition:"opacity 0.3s,transform 0.3s",pointerEvents:show?"auto":"none",display:"flex",alignItems:"center",justifyContent:"center" }}>↑</button>
  );
}

function Founder() {
  const { T } = useApp();
  return (
    <section id="founder" style={{ padding:"90px 5vw", background:T.bg, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:960, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Meet The Founder</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>The Vision Behind BSK</h2>
          </div>
        </FadeIn>
        <FadeIn delay={0.12}>
          <div style={{ display:"flex", alignItems:"center", gap:52, flexWrap:"wrap", background:T.card, borderRadius:20, padding:"44px 48px", border:`1px solid ${T.border}`, boxShadow:`0 8px 40px ${T.blue}0A`, marginBottom:28 }} className="founder-grid">
            <div style={{ flexShrink:0 }}>
              <img src={founderImg} alt="Bhupinder Singh Paul — Founder & CEO" style={{ width:180, height:180, borderRadius:"50%", objectFit:"cover", objectPosition:"top", border:`4px solid ${T.blue}22`, boxShadow:`0 12px 40px ${T.blue}22` }}/>
            </div>
            <div style={{ flex:1, minWidth:260 }}>
              <div style={{ fontWeight:900, fontSize:24, color:T.dark, letterSpacing:-0.3, marginBottom:4 }}>Bhupinder Singh Paul</div>
              <div style={{ fontSize:13, fontWeight:700, color:T.blue, letterSpacing:1.5, textTransform:"uppercase", marginBottom:20 }}>Founder & CEO — BSK Global EXIM Solutions</div>
              <p style={{ fontSize:14.5, color:T.muted, lineHeight:1.85, margin:"0 0 16px" }}>With over 28 years of industrial experience, Bhupinder Singh Paul has worked across the Automotive, Manufacturing and Industrial Automation sectors. During nearly a decade with a leading German automation company, he served customers throughout Himachal Pradesh, helping industries improve productivity through automation, technical solutions, customer service and value-driven sales.</p>
              <p style={{ fontSize:14.5, color:T.muted, lineHeight:1.85, margin:"0 0 24px" }}>Today, through BSK Global EXIM Ventures, he combines decades of industrial knowledge with global sourcing and international trade to help manufacturers and buyers find reliable engineering, automation and supply chain solutions.</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <a href="https://wa.me/919803030380" target="_blank" rel="noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:8,background:"#25D366",color:"#fff",padding:"10px 18px",borderRadius:8,fontWeight:700,fontSize:13,textDecoration:"none",transition:"opacity 0.2s" }}
                  onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </a>
                <a href="http://www.linkedin.com/in/bhupinder-singh-paul-48733b31" target="_blank" rel="noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:8,background:"#0A66C2",color:"#fff",padding:"10px 18px",borderRadius:8,fontWeight:700,fontSize:13,textDecoration:"none",transition:"opacity 0.2s" }}
                  onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <div style={{ background:T.navy, borderRadius:20, padding:"40px 44px" }} className="founder-msg">
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.greenL, marginBottom:16 }}>Founder's Message</div>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.88)", lineHeight:1.85, margin:"0 0 18px" }}>With over 28 years of industrial experience, including nearly a decade with a German automation multinational, I founded BSK Global EXIM Ventures with a vision to bridge engineering excellence and global business opportunities. Throughout my career, I have worked extensively in the Automotive, Factory Automation, and Process Automation sectors, delivering customer-focused technical solutions, solution sales, and exceptional customer satisfaction across Himachal Pradesh and North India.</p>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.88)", lineHeight:1.85, margin:0 }}>Today, BSK Global EXIM Ventures helps manufacturers, OEMs, distributors, and industrial buyers with Industrial & Process Automation, Global Sourcing, Import & Export, Logistics, and Supply Chain Management. Our commitment is to build long-term partnerships by delivering reliable engineering solutions, quality products, and seamless international trade services with professionalism, integrity, and customer-first values.</p>
            <div style={{ marginTop:24, paddingTop:20, borderTop:"1px solid rgba(255,255,255,0.12)" }}>
              <div style={{ fontWeight:800, fontSize:15, color:"#fff" }}>Bhupinder Singh Paul</div>
              <div style={{ fontSize:12.5, color:"rgba(255,255,255,0.5)", marginTop:3 }}>Founder & CEO, BSK Global EXIM Solutions</div>
            </div>
          </div>
        </FadeIn>
        <style>{`@media(max-width:640px){.founder-grid{padding:28px 22px!important;gap:28px!important}.founder-msg{padding:30px 26px!important}}`}</style>
      </div>
    </section>
  );
}

function CustomerLogos() {
  const { T } = useApp();
  const sectors = ["Automotive","Pharmaceuticals","FMCG","Steel & Metals","Cement","OEMs"];
  return (
    <section style={{ padding:"56px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1000, margin:"0 auto", textAlign:"center" }}>
        <FadeIn>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.muted, marginBottom:20 }}>Previously Worked With Leading Names Across</div>
          <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:14 }}>
            {sectors.map(s => (
              <span key={s} style={{ fontSize:13, fontWeight:700, color:T.dark, padding:"10px 20px", borderRadius:10, background:T.bg, border:`1px solid ${T.border}` }}>{s}</span>
            ))}
          </div>
          <p style={{ fontSize:12, color:T.muted, marginTop:18, maxWidth:480, margin:"18px auto 0" }}>Client names available on request, shared in line with confidentiality agreements.</p>
        </FadeIn>
      </div>
    </section>
  );
}

function WhatsAppFloat() {
  return (
    <a href="https://wa.me/919803030380" target="_blank" rel="noreferrer" title="Chat on WhatsApp" style={{ position:"fixed",bottom:88,right:22,zIndex:200,width:54,height:54,borderRadius:"50%",background:"#25D366",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px rgba(37,211,102,0.45)",textDecoration:"none",transition:"transform 0.2s,box-shadow 0.2s",animation:"waPulse 2.5s ease-in-out infinite" }}
      onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.1)";}} onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";}}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      <style>{`@keyframes waPulse{0%,100%{box-shadow:0 4px 20px rgba(37,211,102,0.45)}50%{box-shadow:0 4px 28px rgba(37,211,102,0.7)}}`}</style>
    </a>
  );
}

/* ═══════════════════════════════════════════
   AI TRADE ASSISTANT MODAL
═══════════════════════════════════════════ */
function AIAssistant({ onClose }) {
  const { T } = useApp();
  const [msgs, setMsgs] = useState([{ role:"assistant", text:"Namaste! 🙏 I'm BSK's AI Trade Assistant. Ask me anything about import/export, customs, freight rates, documentation, or trade routes. How can I help you today?" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({behavior:"smooth"}); }, [msgs]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMsgs(m => [...m, {role:"user", text:userMsg}]);
    setLoading(true);
    try {
      const history = msgs.map(m => ({role: m.role==="assistant"?"assistant":"user", content: m.text}));
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          system:`You are BSK Global EXIM Ventures' expert AI Trade Assistant. BSK is a premier Indian import/export company based in Ludhiana, Punjab, specializing in global trade, customs clearance, freight forwarding, and business connections. 

Answer questions about:
- Import/export procedures and documentation (IEC, shipping bills, BoE, etc.)
- Customs duty and HS codes
- Sea/air freight rates and transit times
- Trade routes between India and other countries
- INCOTERMS, letters of credit, trade finance
- BSK's services (Import, Export, Sea Freight, Air Freight, Global Connect, Customs)

Be helpful, concise, and professional. Use emojis sparingly. Always suggest contacting BSK at +91 98030 30380 or info@bskglobalexim.com for specific quotes. Reply in the same language the user uses.`,
          messages: [...history, {role:"user", content:userMsg}],
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "I apologize, I couldn't process that. Please contact us at +91 98030 30380.";
      setMsgs(m => [...m, {role:"assistant", text:reply}]);
    } catch {
      setMsgs(m => [...m, {role:"assistant", text:"Connection issue. Please contact BSK directly at +91 98030 30380 or info@bskglobalexim.com."}]);
    }
    setLoading(false);
  };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:500, display:"flex", alignItems:"flex-end", justifyContent:"flex-end", padding:"20px", pointerEvents:"none" }}>
      <div style={{ pointerEvents:"auto", width:400, maxWidth:"calc(100vw - 40px)", height:580, maxHeight:"80vh", background:T.card, border:`1px solid ${T.border}`, borderRadius:20, boxShadow:`0 24px 80px rgba(0,0,0,0.24)`, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Header */}
        <div style={{ background:`linear-gradient(135deg,#6C3DE8,#A855F7)`, padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🤖</div>
            <div>
              <div style={{ fontWeight:800, fontSize:15, color:"#fff" }}>AI Trade Assistant</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>BSK Global EXIM · Always Online</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"#fff", borderRadius:8, width:32, height:32, cursor:"pointer", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
        </div>
        {/* Messages */}
        <div style={{ flex:1, overflowY:"auto", padding:"16px", display:"flex", flexDirection:"column", gap:12 }}>
          {msgs.map((m,i) => (
            <div key={i} style={{ display:"flex", justifyContent: m.role==="user" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth:"82%", padding:"11px 14px", borderRadius: m.role==="user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.role==="user" ? `linear-gradient(135deg,#6C3DE8,#A855F7)` : T.bg, color: m.role==="user" ? "#fff" : T.dark, fontSize:13.5, lineHeight:1.6 }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display:"flex", gap:6, padding:"12px 14px", background:T.bg, borderRadius:"16px 16px 16px 4px", width:"fit-content" }}>
              {[0,1,2].map(i=><span key={i} style={{ width:8, height:8, borderRadius:"50%", background:T.muted, display:"inline-block", animation:`bounce 1.2s ${i*0.2}s infinite` }}/>)}
            </div>
          )}
          <div ref={bottomRef}/>
        </div>
        {/* Input */}
        <div style={{ padding:"12px 16px", borderTop:`1px solid ${T.border}`, display:"flex", gap:10 }}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about trade, customs, freight…" style={{ flex:1, background:T.bg, border:`1px solid ${T.border}`, borderRadius:10, padding:"10px 14px", color:T.dark, fontSize:13.5, outline:"none", fontFamily:"inherit" }}/>
          <button onClick={send} disabled={loading||!input.trim()} style={{ background:`linear-gradient(135deg,#6C3DE8,#A855F7)`, border:"none", color:"#fff", borderRadius:10, padding:"10px 16px", cursor:"pointer", fontWeight:700, fontSize:13, opacity: loading||!input.trim() ? 0.5 : 1, transition:"opacity 0.2s" }}>Send</button>
        </div>
      </div>
      <style>{`@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════
   EXPORT READINESS QUIZ
═══════════════════════════════════════════ */
const QUIZ_QUESTIONS = [
  {q:"Does your business have an IEC (Import Export Code)?",opts:["Yes, registered","Applied, pending","No, not yet"],scores:[3,1,0]},
  {q:"What is your annual business turnover?",opts:["Above ₹5 Cr","₹1–5 Cr","Below ₹1 Cr"],scores:[3,2,1]},
  {q:"Do you have experience exporting goods?",opts:["Yes, multiple countries","Yes, 1–2 countries","No experience yet"],scores:[3,2,0]},
  {q:"Is your product certified for international standards?",opts:["Yes (ISO/BIS/FDA etc.)","Partially certified","Not certified"],scores:[3,2,0]},
  {q:"Do you have knowledge of target markets?",opts:["Yes, research done","Some research","Not yet"],scores:[3,1,0]},
  {q:"Can you handle packaging for international shipping?",opts:["Yes, export-grade packaging","Partially ready","Not ready"],scores:[3,2,0]},
];

function ExportQuiz({ onClose }) {
  const { T } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const pick = (score) => {
    const newAnswers = [...answers, score];
    if (step < QUIZ_QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setStep(s => s+1);
    } else {
      setAnswers(newAnswers);
      setDone(true);
    }
  };

  const total = answers.reduce((a,b)=>a+b,0);
  const max = QUIZ_QUESTIONS.length * 3;
  const pct = Math.round((total/max)*100);
  const result = pct >= 75 ? {label:"Export Ready! 🚀", color:T.green, msg:"Excellent! Your business is well-positioned for global trade. BSK can help you scale internationally with confidence."}
    : pct >= 45 ? {label:"Getting There 📈", color:T.sky, msg:"You're on the right path. With some preparation and BSK's guidance, you can be export-ready soon."}
    : {label:"Early Stage 🌱", color:"#F59E0B", msg:"Great start! BSK offers hand-holding support for first-time exporters. Let's build your export readiness together."};

  return (
    <div style={{ position:"fixed", inset:0, zIndex:500, background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:T.card, borderRadius:20, padding:"36px 32px", maxWidth:500, width:"100%", boxShadow:`0 24px 80px rgba(0,0,0,0.3)`, position:"relative", maxHeight:"90vh", overflowY:"auto" }}>
        <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:T.bg, border:`1px solid ${T.border}`, borderRadius:8, width:32, height:32, cursor:"pointer", fontSize:18, color:T.muted }}>✕</button>
        {!done ? (
          <>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:8 }}>Export Readiness Quiz</div>
            <div style={{ height:6, background:T.bg, borderRadius:3, marginBottom:24, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${((step)/QUIZ_QUESTIONS.length)*100}%`, background:`linear-gradient(90deg,${T.blue},${T.sky})`, borderRadius:3, transition:"width 0.4s" }}/>
            </div>
            <div style={{ fontSize:11, color:T.muted, marginBottom:12 }}>Question {step+1} of {QUIZ_QUESTIONS.length}</div>
            <h3 style={{ fontWeight:800, fontSize:18, color:T.dark, margin:"0 0 24px", lineHeight:1.4 }}>{QUIZ_QUESTIONS[step].q}</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {QUIZ_QUESTIONS[step].opts.map((opt,i) => (
                <button key={opt} onClick={()=>pick(QUIZ_QUESTIONS[step].scores[i])} style={{ background:T.bg, border:`2px solid ${T.border}`, borderRadius:12, padding:"14px 18px", textAlign:"left", cursor:"pointer", color:T.dark, fontSize:14, fontWeight:600, transition:"all 0.2s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=T.blue;e.currentTarget.style.background=`${T.blue}0A`;}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.background=T.bg;}}>
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:20 }}>Your Result</div>
            <div style={{ width:100, height:100, borderRadius:"50%", margin:"0 auto 16px", background:`${result.color}18`, border:`4px solid ${result.color}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontWeight:900, fontSize:28, color:result.color }}>{pct}%</span>
            </div>
            <h3 style={{ fontWeight:900, fontSize:22, color:result.color, margin:"0 0 12px" }}>{result.label}</h3>
            <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, margin:"0 0 24px" }}>{result.msg}</p>
            <button onClick={()=>{ onClose(); document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}); }} style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"13px 28px", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer", width:"100%" }}>
              Talk to BSK Expert →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TRADE COST CALCULATOR
═══════════════════════════════════════════ */
function CostCalculator({ onClose }) {
  const { T, currency } = useApp();
  const cur = CURRENCIES[currency];
  const [form, setForm] = useState({ weight:"", from:"India", to:"UAE", mode:"sea", cargo:"general" });
  const [result, setResult] = useState(null);

  const calc = () => {
    const w = parseFloat(form.weight);
    if (!w || w <= 0) return;
    const BASE = {
      sea: { India_UAE:18, India_USA:22, India_UK:20, India_Germany:20, India_China:15, India_Singapore:12, India_Australia:25, India_Canada:24 },
      air: { India_UAE:85, India_USA:110, India_UK:105, India_Germany:100, India_China:75, India_Singapore:65, India_Australia:120, India_Canada:115 },
    };
    const key = `${form.from}_${form.to}`;
    const rateINR = (BASE[form.mode]?.[key] || BASE[form.mode]?.India_UAE || 20);
    const freight = w * rateINR;
    const customs = form.cargo === "general" ? freight * 0.1 : freight * 0.18;
    const handling = 4500;
    const docs = 2500;
    const total = freight + customs + handling + docs;
    const toLocal = (v) => `${cur.symbol}${Math.round(v * cur.rate).toLocaleString()}`;
    setResult({ freight:toLocal(freight), customs:toLocal(customs), handling:toLocal(handling), docs:toLocal(docs), total:toLocal(total), days: form.mode==="sea" ? "18–28" : "3–5" });
  };

  const inp2 = { background:T.bg, border:`1px solid ${T.border}`, borderRadius:9, padding:"10px 13px", color:T.dark, fontSize:14, outline:"none", fontFamily:"inherit", width:"100%", boxSizing:"border-box" };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:500, background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:T.card, borderRadius:20, padding:"36px 32px", maxWidth:480, width:"100%", boxShadow:`0 24px 80px rgba(0,0,0,0.3)`, position:"relative", maxHeight:"90vh", overflowY:"auto" }}>
        <button onClick={onClose} style={{ position:"absolute", top:16, right:16, background:T.bg, border:`1px solid ${T.border}`, borderRadius:8, width:32, height:32, cursor:"pointer", fontSize:18, color:T.muted }}>✕</button>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:8 }}>Trade Cost Calculator</div>
        <h3 style={{ fontWeight:900, fontSize:20, color:T.dark, margin:"0 0 24px" }}>Estimate Your Shipping Cost</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>Cargo Weight (KG)</label>
            <input type="number" value={form.weight} onChange={e=>setForm(f=>({...f,weight:e.target.value}))} placeholder="e.g. 500" style={inp2}/>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>From</label>
              <select value={form.from} onChange={e=>setForm(f=>({...f,from:e.target.value}))} style={{ ...inp2, appearance:"none" }}>
                {["India","UAE","China","USA","UK"].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>To</label>
              <select value={form.to} onChange={e=>setForm(f=>({...f,to:e.target.value}))} style={{ ...inp2, appearance:"none" }}>
                {["UAE","USA","UK","Germany","China","Singapore","Australia","Canada"].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>Mode</label>
              <select value={form.mode} onChange={e=>setForm(f=>({...f,mode:e.target.value}))} style={{ ...inp2, appearance:"none" }}>
                <option value="sea">Sea Freight</option>
                <option value="air">Air Freight</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:0.3, textTransform:"uppercase", display:"block", marginBottom:6 }}>Cargo Type</label>
              <select value={form.cargo} onChange={e=>setForm(f=>({...f,cargo:e.target.value}))} style={{ ...inp2, appearance:"none" }}>
                <option value="general">General Goods</option>
                <option value="hazmat">Hazmat / Special</option>
              </select>
            </div>
          </div>
          <button onClick={calc} style={{ background:`linear-gradient(135deg,${T.green},#06D67C)`, border:"none", color:"#fff", padding:"13px", borderRadius:10, fontWeight:800, fontSize:14, cursor:"pointer" }}>Calculate Estimate →</button>
        </div>
        {result && (
          <div style={{ marginTop:24, background:T.bg, borderRadius:14, padding:"20px 18px", border:`1px solid ${T.border}` }}>
            <div style={{ fontWeight:800, fontSize:15, color:T.dark, marginBottom:14 }}>Cost Breakdown</div>
            {[["🚢 Freight",result.freight],["🏛 Customs & Duty",result.customs],["📦 Handling",result.handling],["📋 Documentation",result.docs]].map(([l,v])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:13.5, color:T.muted }}>
                <span>{l}</span><span style={{ fontWeight:700, color:T.dark }}>{v}</span>
              </div>
            ))}
            <div style={{ height:1, background:T.border, margin:"12px 0" }}/>
            <div style={{ display:"flex", justifyContent:"space-between", fontWeight:900, fontSize:16, color:T.dark }}>
              <span>Total Estimate</span><span style={{ color:T.green }}>{result.total}</span>
            </div>
            <div style={{ fontSize:11.5, color:T.muted, marginTop:10 }}>⏱ Transit: ~{result.days} days · Rates in {currency}. Actual quote may vary.</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
/* ═══ MAP SECTION ═══ */
function MapSection() {
  const { T } = useApp();
  return (
    <section id="location" style={{ padding:"80px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:40 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Find Us</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,40px)", color:T.dark, margin:"0 0 12px", letterSpacing:-0.5 }}>
              Our <span style={{ color:T.blue }}>Office Location</span>
            </h2>
            <p style={{ fontSize:14, color:T.muted }}>Flat No. 419, 4th Floor, I Block, Aura Avenue, Kharar Morinda Road, Khanpur, S.A.S Nagar, Punjab – 140301</p>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ borderRadius:20, overflow:"hidden", border:`1px solid ${T.border}`, boxShadow:`0 8px 40px ${T.blue}0A` }}>
            <iframe
              title="BSK Global EXIM Ventures Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.5!2d76.7794!3d30.7333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ0JzAwLjAiTiA3NsKwNDYnNDUuOCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" height="400"
              style={{ border:0, display:"block" }}
              allowFullScreen="" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div style={{ display:"flex", gap:14, marginTop:16, flexWrap:"wrap", justifyContent:"center" }}>
            <a href="https://maps.google.com/?q=Aura+Avenue+Kharar+Morinda+Road+Khanpur+SAS+Nagar+Punjab" target="_blank" rel="noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:8, background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"11px 22px", borderRadius:9, fontWeight:700, fontSize:13, textDecoration:"none", boxShadow:`0 4px 20px ${T.blue}33` }}>
              📍 Open in Google Maps
            </a>
            <a href="https://wa.me/919803030380?text=Hi%2C%20I%27d%20like%20to%20visit%20your%20office.%20Please%20share%20exact%20directions." target="_blank" rel="noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#25D366", color:"#fff", padding:"11px 22px", borderRadius:9, fontWeight:700, fontSize:13, textDecoration:"none" }}>
              💬 Get Directions on WhatsApp
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══ CAROUSEL / BROCHURE SECTION ═══ */
function CarouselSection() {
  const { T } = useApp();
  const [active, setActive] = useState(0);
  const slides = [
    { icon:"🏭", title:"Factory Automation", sub:"Pneumatic Systems & Compressed Air Optimization", color:"#1246A8", desc:"Complete Factory Automation solutions with Pneumatics, Motion Control, PLC/SCADA Integration, Industrial Sensors and Customized Engineering for manufacturers across North India." },
    { icon:"⚙️", title:"Process Automation", sub:"Industrial Valves, Actuators & Flow Control", color:"#00B86B", desc:"End-to-end Process Automation with Process Valves, Actuators, Positioners, Instrumentation and Flow Control Solutions for chemical, pharma, food & beverage and process industries." },
    { icon:"🔩", title:"Mechanical Components", sub:"Power Transmission & Motion Control", color:"#A855F7", desc:"Comprehensive range of Linear Guideways, Bearings, Power Transmission, Gearboxes, Chains, Belts, Couplings, Conveyor Components and MRO Supplies for all industrial applications." },
    { icon:"⚡", title:"BMS Electrification", sub:"Low Voltage & Building Management", color:"#F59E0B", desc:"Low Voltage Electrification, Industrial Control Panels, Power Distribution, Energy Management Systems and HVAC Control Solutions for industrial and commercial buildings." },
    { icon:"🌍", title:"Global Trade & EXIM", sub:"Import · Export · Global Sourcing", color:"#2E8FE8", desc:"Complete Import-Export Management, Global Sourcing, Vendor Development, Customs Compliance, Freight Forwarding and International Trade Consulting for businesses worldwide." },
    { icon:"🚚", title:"Supply Chain & Logistics", sub:"End-to-End Procurement & Logistics", color:"#00B86B", desc:"Comprehensive Supply Chain Optimization, International Logistics, Procurement Management, Sea & Air Freight Coordination and Project Support for seamless global operations." },
  ];
  useEffect(() => {
    const id = setInterval(() => setActive(a => (a+1)%slides.length), 4500);
    return () => clearInterval(id);
  }, []);
  const s = slides[active];
  return (
    <section id="brochure" style={{ padding:"80px 5vw", background:T.bgDeep, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:44 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Our Solutions</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,40px)", color:T.dark, margin:0, letterSpacing:-0.5 }}>
              Complete <span style={{ color:T.blue }}>Business Brochure</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ background:T.card, borderRadius:20, border:`1px solid ${T.border}`, overflow:"hidden", boxShadow:`0 12px 48px ${T.blue}0E` }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr" }} className="carousel-grid">
            {/* Left — slide content */}
            <div style={{ padding:"52px 44px", borderRight:`1px solid ${T.border}`, display:"flex", flexDirection:"column", justifyContent:"center", minHeight:340 }}>
              <div style={{ width:64, height:64, borderRadius:16, background:`${s.color}18`, border:`2px solid ${s.color}33`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, marginBottom:20 }}>{s.icon}</div>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:s.color, marginBottom:8 }}>{s.sub}</div>
              <h3 style={{ fontWeight:900, fontSize:"clamp(22px,2.5vw,32px)", color:T.dark, margin:"0 0 16px", letterSpacing:-0.5 }}>{s.title}</h3>
              <p style={{ fontSize:14.5, color:T.muted, lineHeight:1.8, margin:0 }}>{s.desc}</p>
            </div>
            {/* Right — navigation */}
            <div style={{ padding:"32px 28px", display:"flex", flexDirection:"column", gap:8, justifyContent:"center" }}>
              {slides.map((sl, i) => (
                <button key={sl.title} onClick={() => setActive(i)} style={{
                  display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderRadius:12,
                  background: i===active ? `${sl.color}15` : "transparent",
                  border: `1px solid ${i===active ? sl.color+"44" : T.border}`,
                  cursor:"pointer", textAlign:"left", transition:"all 0.25s"
                }}>
                  <span style={{ fontSize:18, flexShrink:0 }}>{sl.icon}</span>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color: i===active ? sl.color : T.dark }}>{sl.title}</div>
                    <div style={{ fontSize:11, color:T.muted, marginTop:1 }}>{sl.sub}</div>
                  </div>
                  {i===active && <div style={{ marginLeft:"auto", width:6, height:6, borderRadius:"50%", background:sl.color, flexShrink:0 }}/>}
                </button>
              ))}
            </div>
          </div>
          {/* Progress bar */}
          <div style={{ height:3, background:T.border }}>
            <div style={{ height:"100%", width:`${((active+1)/slides.length)*100}%`, background:`linear-gradient(90deg,${T.blue},${T.sky})`, transition:"width 0.4s ease", borderRadius:2 }}/>
          </div>
        </div>
        <style>{`@media(max-width:700px){.carousel-grid{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  );
}

/* ═══ MEETING / SCHEDULE SECTION ═══ */
function MeetingSection() {
  const { T } = useApp();
  const options = [
    { icon:"📹", label:"Google Meet", desc:"Quick online consultation", color:"#1246A8", href:"https://calendly.com/bskglobalexim/meet" },
    { icon:"💼", label:"Microsoft Teams", desc:"Enterprise collaboration", color:"#464EB8", href:"https://calendly.com/bskglobalexim/teams" },
    { icon:"🎥", label:"Zoom Meeting", desc:"Video conference call", color:"#2D8CFF", href:"https://calendly.com/bskglobalexim/zoom" },
    { icon:"📞", label:"WhatsApp Call", desc:"Instant connect — anytime", color:"#25D366", href:"https://wa.me/919803030380?text=Hi%2C+I'd+like+to+schedule+a+consultation+with+BSK+Global+EXIM." },
  ];
  return (
    <section id="meeting" style={{ padding:"80px 5vw", background:T.bg, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:960, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:44 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Schedule a Call</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,40px)", color:T.dark, margin:"0 0 14px", letterSpacing:-0.5 }}>
              Meet Us On <span style={{ color:T.blue }}>Your Platform</span>
            </h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:500, margin:"0 auto", lineHeight:1.75 }}>Schedule a free consultation with our experts on your preferred platform — Google Meet, Teams, Zoom or WhatsApp.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:18 }} className="meet-grid">
            {options.map(o => (
              <a key={o.label} href={o.href} target="_blank" rel="noreferrer" style={{ textDecoration:"none", display:"flex", flexDirection:"column", alignItems:"center", gap:14, background:T.card, border:`1px solid ${T.border}`, borderRadius:16, padding:"28px 18px", transition:"all 0.25s", boxShadow:`0 2px 12px ${T.blue}06` }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 12px 36px ${o.color}22`;e.currentTarget.style.borderColor=`${o.color}44`;}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow=`0 2px 12px ${T.blue}06`;e.currentTarget.style.borderColor=T.border;}}>
                <div style={{ width:56, height:56, borderRadius:14, background:`${o.color}15`, border:`2px solid ${o.color}33`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{o.icon}</div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontWeight:800, fontSize:15, color:T.dark, marginBottom:4 }}>{o.label}</div>
                  <div style={{ fontSize:12, color:T.muted }}>{o.desc}</div>
                </div>
                <div style={{ marginTop:"auto", background:`linear-gradient(135deg,${o.color},${o.color}cc)`, color:"#fff", padding:"8px 20px", borderRadius:8, fontWeight:700, fontSize:12, width:"100%", textAlign:"center" }}>Book Now →</div>
              </a>
            ))}
          </div>
        </FadeIn>
        <style>{`@media(max-width:700px){.meet-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
      </div>
    </section>
  );
}

/* ═══ BLOG SECTION ═══ */
function BlogSection() {
  const { T } = useApp();
  const posts = [
    { emoji:"🏭", tag:"Factory Automation", title:"How Pneumatic Automation Reduces Production Costs by 30%", date:"June 2026", read:"4 min read", desc:"Discover how smart pneumatic systems and compressed air optimization are helping North Indian manufacturers cut energy bills and boost output." },
    { emoji:"⚙️", tag:"Process Automation", title:"Process Valves & Actuators: Choosing the Right Solution for Your Plant", date:"June 2026", read:"5 min read", desc:"A practical guide to selecting process valves, actuators and positioners for chemical, pharma and food & beverage industries." },
    { emoji:"🌍", tag:"Global Trade", title:"Export from India: Step-by-Step Guide to IEC Registration & Customs", date:"May 2026", read:"6 min read", desc:"Everything a first-time exporter needs to know — IEC, shipping bill, customs clearance, freight modes and trade documentation." },
    { emoji:"🔩", tag:"Mechanical Components", title:"Linear Guides vs Plain Bearings: Which is Right for Your Machine?", date:"May 2026", read:"3 min read", desc:"Understanding the performance difference between linear guideways and plain bearings for precision machine building applications." },
    { emoji:"💰", tag:"Import-Export", title:"Understanding INCOTERMS 2024: FOB, CIF, DDP Explained Simply", date:"April 2026", read:"5 min read", desc:"A plain-language breakdown of the most important INCOTERMS for Indian importers and exporters — with practical examples." },
    { emoji:"📦", tag:"Supply Chain", title:"Supply Chain Optimization: How BSK Helped a Punjab Manufacturer Go Global", date:"April 2026", read:"4 min read", desc:"A real case study of how end-to-end procurement and logistics coordination opened new international markets for a local manufacturer." },
  ];
  return (
    <section id="blog" style={{ padding:"90px 5vw", background:T.white, borderTop:`1px solid ${T.border}` }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <FadeIn>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Knowledge Hub</div>
            <h2 style={{ fontWeight:900, fontSize:"clamp(26px,4vw,44px)", color:T.dark, margin:"0 0 14px", letterSpacing:-0.5 }}>
              Industry <span style={{ color:T.blue }}>Insights & Blog</span>
            </h2>
            <p style={{ fontSize:15, color:T.muted, maxWidth:520, margin:"0 auto", lineHeight:1.75 }}>Expert knowledge on industrial automation, global trade, import-export and supply chain — from BSK's 28+ years of experience.</p>
          </div>
        </FadeIn>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }} className="blog-grid">
          {posts.map((p,i) => (
            <FadeIn key={p.title} delay={i*0.06}>
              <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:16, overflow:"hidden", transition:"all 0.3s", cursor:"pointer" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 12px 40px ${T.blue}14`;}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                <div style={{ height:120, background:`linear-gradient(135deg,${T.blue}15,${T.bgDeep})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:44 }}>{p.emoji}</div>
                <div style={{ padding:"20px 20px 22px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                    <span style={{ fontSize:10.5, fontWeight:700, padding:"3px 10px", borderRadius:20, background:`${T.blue}10`, color:T.blue }}>{p.tag}</span>
                    <span style={{ fontSize:11, color:T.muted }}>{p.date} · {p.read}</span>
                  </div>
                  <h3 style={{ fontWeight:800, fontSize:15.5, color:T.dark, margin:"0 0 10px", lineHeight:1.4 }}>{p.title}</h3>
                  <p style={{ fontSize:13, color:T.muted, lineHeight:1.65, margin:"0 0 16px" }}>{p.desc}</p>
                  <div style={{ fontSize:12.5, fontWeight:700, color:T.blue }}>Read More →</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:40 }}>
          <button style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer", boxShadow:`0 4px 20px ${T.blue}33` }}>View All Articles →</button>
        </div>
      </div>
      <style>{`@media(max-width:900px){.blog-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.blog-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

/* ═══ ADMIN PANEL ═══ */
/* ═══ ADMIN PANEL ═══ */
const ADMIN_PW = "bsk@2026";

function AdminPanel({ onClose }) {
  const { T } = useApp();
  const [pw, setPw] = useState("");
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState("services");
  const [saved, setSaved] = useState(false);

  /* ── Services state ── */
  const [services, setServices] = useState([
    { id:1, icon:"🏭", title:"Factory Automation", badge:"Core Business", badgeColor:"#1246A8", desc:"Pneumatic, Motion Control, Industrial Automation & Customized Engineering Solutions.", tags:"Pneumatics, Motion Control, Industrial Sensors, Control Valves, PLC / HMI / SCADA, Customized Engineering" },
    { id:2, icon:"⚙️", title:"Process Automation", badge:"Core Business", badgeColor:"#1246A8", desc:"Process Valves, Actuators, Positioners & Complete Flow Control Solutions for every industry.", tags:"Process Valves, Actuators & Positioners, Instrumentation, Flow Control Solutions, Customized Engineering" },
    { id:3, icon:"🔩", title:"Mechanical Components", badge:"Products", badgeColor:"#00B86B", desc:"Linear Guides, Bearings, Power Transmission, Industrial Components & MRO Solutions.", tags:"Linear Guideways, All Types of Bearings, Power Transmission, Gearboxes & Motors, MRO Supplies" },
    { id:4, icon:"⚡", title:"BMS Electrification", badge:"Products & Solutions", badgeColor:"#8B5CF6", desc:"Low Voltage Electrification, Industrial Control Panels & Building Management Solutions.", tags:"Low Voltage Systems, Control Panels, Power Distribution, Energy Management, HVAC Control" },
    { id:5, icon:"🧰", title:"Tools Kits", badge:"Products", badgeColor:"#00B86B", desc:"High Quality Tools for Every Industry Need — industrial hand tools, torque tools, measuring instruments.", tags:"Industrial Hand Tools, Torque Tools, Measuring Instruments, Tool Kits & Sets, Maintenance Tools" },
    { id:6, icon:"📦", title:"Import & Export", badge:"Trade Services", badgeColor:"#2E8FE8", desc:"Complete documentation, IEC/GST compliance and customs clearance for seamless cross-border trade.", tags:"Import & Export Docs, Customs Clearance, IEC/GST Compliance, Freight Coordination, Door-to-Door" },
    { id:7, icon:"🌍", title:"Global Trade & EXIM", badge:"Consulting & Execution", badgeColor:"#2E8FE8", desc:"Import, Export, Global Sourcing, Vendor Development & International Trade Facilitation.", tags:"Global Sourcing, Vendor Development, Trade Facilitation, International Markets, 40+ Countries" },
    { id:8, icon:"🚚", title:"Supply Chain & Logistics", badge:"End-to-End Service", badgeColor:"#F59E0B", desc:"End-to-End Procurement, International Logistics, Supply Chain Optimization & Project Support.", tags:"International Logistics, Sea & Air Freight, Procurement, Supply Chain Optimization, Project Support" },
  ]);
  const [editSvc, setEditSvc] = useState(null); // service being edited

  /* ── Company info state ── */
  const [info, setInfo] = useState({
    name:"BSK Global EXIM Ventures",
    tagline:"Engineering Automation. Enabling Global Trade.",
    phone1:"+91 98030 30380",
    phone2:"+91 94610 01313",
    email:"info@bskglobalexim.com",
    address:"Ludhiana, Punjab, India",
    gstin:"03BDRPS0156E1ZM",
    iec:"BDRPS0156E",
    msme:"UDYAM-PB-20-0130960",
    whatsapp:"919803030380",
    linkedin:"http://www.linkedin.com/in/bhupinder-singh-paul-48733b31",
  });

  /* ── Images state ── */
  const [images, setImages] = useState([
    { id:1, name:"Hero Background", section:"hero", url:"" },
    { id:2, name:"Factory Automation", section:"services", url:"" },
    { id:3, name:"Process Automation", section:"services", url:"" },
    { id:4, name:"Founder Photo", section:"founder", url:"" },
    { id:5, name:"Company Logo", section:"navbar", url:"" },
  ]);
  const [imgName, setImgName] = useState("");
  const [imgSection, setImgSection] = useState("general");

  const showSave = () => { setSaved(true); setTimeout(()=>setSaved(false), 2500); };

  /* ── Password screen ── */
  if (!auth) return (
    <div style={{ position:"fixed", inset:0, zIndex:600, background:"rgba(0,0,0,0.65)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:T.white, borderRadius:20, padding:"40px 36px", width:340, boxShadow:"0 24px 80px rgba(0,0,0,0.35)" }}>
        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ fontSize:36, marginBottom:10 }}>🔐</div>
          <div style={{ fontWeight:900, fontSize:20, color:T.dark, marginBottom:4 }}>Admin Access</div>
          <div style={{ fontSize:13, color:T.muted }}>BSK Global — Admin Panel</div>
        </div>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&pw===ADMIN_PW&&setAuth(true)}
          placeholder="Enter password" style={{ width:"100%", boxSizing:"border-box", background:T.bg, border:`1.5px solid ${T.border}`, borderRadius:10, padding:"12px 14px", color:T.dark, fontSize:14, outline:"none", marginBottom:12, fontFamily:"inherit" }}/>
        <button onClick={()=>pw===ADMIN_PW?setAuth(true):alert("❌ Wrong password")}
          style={{ width:"100%", background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:13, borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer" }}>
          Login →
        </button>
        <button onClick={onClose} style={{ width:"100%", background:"none", border:"none", color:T.muted, fontSize:13, cursor:"pointer", marginTop:10 }}>Cancel</button>
      </div>
    </div>
  );

  const TABS = [
    { k:"services", icon:"⚙️", label:"Services" },
    { k:"info",     icon:"🏢", label:"Company Info" },
    { k:"contact",  icon:"📞", label:"Contact" },
    { k:"images",   icon:"🖼", label:"Images" },
  ];

  /* ── Inline field editor ── */
  const Field = ({ label, value, onChange, type="text", mono=false }) => (
    <div style={{ marginBottom:14 }}>
      <label style={{ fontSize:10.5, fontWeight:700, color:T.muted, letterSpacing:1, textTransform:"uppercase", display:"block", marginBottom:5 }}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)}
        style={{ width:"100%", boxSizing:"border-box", background:T.bg, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"10px 12px", color:T.dark, fontSize: mono?12:13.5, outline:"none", fontFamily: mono?"monospace":"inherit" }}/>
    </div>
  );

  const TextArea = ({ label, value, onChange }) => (
    <div style={{ marginBottom:14 }}>
      <label style={{ fontSize:10.5, fontWeight:700, color:T.muted, letterSpacing:1, textTransform:"uppercase", display:"block", marginBottom:5 }}>{label}</label>
      <textarea value={value} onChange={e=>onChange(e.target.value)} rows={3}
        style={{ width:"100%", boxSizing:"border-box", background:T.bg, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"10px 12px", color:T.dark, fontSize:13.5, outline:"none", fontFamily:"inherit", resize:"vertical" }}/>
    </div>
  );

  return (
    <div style={{ position:"fixed", inset:0, zIndex:600, background:"rgba(0,0,0,0.65)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:T.white, borderRadius:20, width:"min(860px,98vw)", maxHeight:"90vh", display:"flex", flexDirection:"column", boxShadow:"0 24px 80px rgba(0,0,0,0.35)", overflow:"hidden" }}>

        {/* ── Header ── */}
        <div style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, padding:"16px 22px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:20 }}>🛠</span>
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:"#fff" }}>BSK Admin Panel</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Manage website content, services & company info</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {saved && <span style={{ fontSize:12, fontWeight:700, color:"#4ADE80", background:"rgba(255,255,255,0.15)", padding:"4px 12px", borderRadius:20 }}>✓ Saved!</span>}
            <button onClick={onClose} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"#fff", borderRadius:8, width:32, height:32, cursor:"pointer", fontSize:16, fontWeight:700 }}>✕</button>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ display:"flex", borderBottom:`1px solid ${T.border}`, flexShrink:0, overflowX:"auto" }}>
          {TABS.map(({k,icon,label})=>(
            <button key={k} onClick={()=>{ setTab(k); setEditSvc(null); }} style={{ flex:1, minWidth:110, padding:"12px 8px", background:tab===k?T.bg:"transparent", border:"none", borderBottom:tab===k?`2.5px solid ${T.blue}`:"2.5px solid transparent", color:tab===k?T.blue:T.muted, fontWeight:700, fontSize:12, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
              <span style={{ fontSize:16 }}>{icon}</span>{label}
            </button>
          ))}
        </div>

        {/* ── Body ── */}
        <div style={{ flex:1, overflowY:"auto", padding:"22px 24px" }}>

          {/* ── SERVICES TAB ── */}
          {tab==="services" && !editSvc && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
                <div>
                  <div style={{ fontWeight:800, fontSize:16, color:T.dark }}>Service Cards</div>
                  <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>Edit name, description, tags or delete any service card.</div>
                </div>
                <button onClick={()=>setEditSvc({ id:Date.now(), icon:"🔧", title:"New Service", badge:"Products", badgeColor:"#1246A8", desc:"Description here.", tags:"Tag1, Tag2, Tag3", _new:true })}
                  style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"9px 16px", borderRadius:9, fontWeight:700, fontSize:12, cursor:"pointer" }}>+ Add Service</button>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {services.map((s,i)=>(
                  <div key={s.id} style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 16px", display:"flex", alignItems:"center", gap:14 }}>
                    <span style={{ fontSize:28, flexShrink:0 }}>{s.icon}</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:700, fontSize:14, color:T.dark }}>{s.title}</div>
                      <div style={{ fontSize:11, color:T.muted, marginTop:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{s.desc}</div>
                    </div>
                    <span style={{ fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:20, background:`${s.badgeColor}18`, color:s.badgeColor, border:`1px solid ${s.badgeColor}28`, whiteSpace:"nowrap", flexShrink:0 }}>{s.badge}</span>
                    <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                      <button onClick={()=>setEditSvc({...s})}
                        style={{ background:`${T.blue}12`, border:`1px solid ${T.blue}22`, color:T.blue, padding:"7px 14px", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer" }}>✏️ Edit</button>
                      <button onClick={()=>{ if(window.confirm(`Delete "${s.title}"?`)) setServices(sv=>sv.filter(x=>x.id!==s.id)); showSave(); }}
                        style={{ background:"rgba(220,50,50,0.1)", border:"1px solid rgba(220,50,50,0.2)", color:"#dc3232", padding:"7px 14px", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer" }}>🗑 Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SERVICE EDIT FORM ── */}
          {tab==="services" && editSvc && (
            <div>
              <button onClick={()=>setEditSvc(null)} style={{ background:"none", border:"none", color:T.blue, fontWeight:700, fontSize:13, cursor:"pointer", marginBottom:18, display:"flex", alignItems:"center", gap:6 }}>← Back to Services</button>
              <div style={{ fontWeight:800, fontSize:16, color:T.dark, marginBottom:18 }}>{editSvc._new?"Add New Service":"Edit Service"}</div>
              <div style={{ display:"grid", gridTemplateColumns:"80px 1fr", gap:12, marginBottom:14 }}>
                <Field label="Icon (emoji)" value={editSvc.icon} onChange={v=>setEditSvc(e=>({...e,icon:v}))} />
                <Field label="Service Title" value={editSvc.title} onChange={v=>setEditSvc(e=>({...e,title:v}))} />
              </div>
              <Field label="Badge Label (e.g. Core Business, Products, Trade Services)" value={editSvc.badge} onChange={v=>setEditSvc(e=>({...e,badge:v}))} />
              <Field label="Badge Color (hex code)" value={editSvc.badgeColor} onChange={v=>setEditSvc(e=>({...e,badgeColor:v}))} />
              <TextArea label="Description" value={editSvc.desc} onChange={v=>setEditSvc(e=>({...e,desc:v}))} />
              <TextArea label="Tags (comma separated, e.g. Pneumatics, Motion Control, PLC)" value={editSvc.tags} onChange={v=>setEditSvc(e=>({...e,tags:v}))} />
              <div style={{ display:"flex", gap:10, marginTop:8 }}>
                <button onClick={()=>{
                  if(editSvc._new) setServices(sv=>[...sv, editSvc]);
                  else setServices(sv=>sv.map(s=>s.id===editSvc.id?editSvc:s));
                  setEditSvc(null); showSave();
                }} style={{ flex:1, background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"12px", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer" }}>
                  ✓ {editSvc._new?"Add Service":"Save Changes"}
                </button>
                <button onClick={()=>setEditSvc(null)} style={{ padding:"12px 20px", background:T.bg, border:`1px solid ${T.border}`, borderRadius:10, fontWeight:700, fontSize:13, color:T.muted, cursor:"pointer" }}>Cancel</button>
              </div>
            </div>
          )}

          {/* ── COMPANY INFO TAB ── */}
          {tab==="info" && (
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:T.dark, marginBottom:4 }}>Company Information</div>
              <div style={{ fontSize:12, color:T.muted, marginBottom:20 }}>Update company name, tagline, registration details and social links.</div>
              <Field label="Company Name" value={info.name} onChange={v=>setInfo(i=>({...i,name:v}))} />
              <Field label="Tagline / Slogan" value={info.tagline} onChange={v=>setInfo(i=>({...i,tagline:v}))} />
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <Field label="GSTIN" value={info.gstin} onChange={v=>setInfo(i=>({...i,gstin:v}))} mono />
                <Field label="IEC Number" value={info.iec} onChange={v=>setInfo(i=>({...i,iec:v}))} mono />
              </div>
              <Field label="MSME / Udyam Number" value={info.msme} onChange={v=>setInfo(i=>({...i,msme:v}))} mono />
              <Field label="LinkedIn URL" value={info.linkedin} onChange={v=>setInfo(i=>({...i,linkedin:v}))} />
              <Field label="WhatsApp Number (with country code, no +)" value={info.whatsapp} onChange={v=>setInfo(i=>({...i,whatsapp:v}))} mono />
              <button onClick={showSave} style={{ width:"100%", background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"13px", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer", marginTop:4 }}>✓ Save Company Info</button>
            </div>
          )}

          {/* ── CONTACT TAB ── */}
          {tab==="contact" && (
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:T.dark, marginBottom:4 }}>Contact Details</div>
              <div style={{ fontSize:12, color:T.muted, marginBottom:20 }}>Update phone numbers, email, and address shown on the website.</div>
              <Field label="Phone 1" value={info.phone1} onChange={v=>setInfo(i=>({...i,phone1:v}))} />
              <Field label="Phone 2" value={info.phone2} onChange={v=>setInfo(i=>({...i,phone2:v}))} />
              <Field label="Email Address" value={info.email} onChange={v=>setInfo(i=>({...i,email:v}))} />
              <TextArea label="Full Address" value={info.address} onChange={v=>setInfo(i=>({...i,address:v}))} />

              {/* Preview */}
              <div style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"16px 18px", marginTop:8 }}>
                <div style={{ fontSize:11, fontWeight:700, color:T.muted, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Preview</div>
                {[["📞",info.phone1],["📞",info.phone2],["✉️",info.email],["📍",info.address]].map(([ic,val],i)=>(
                  <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:8, fontSize:13, color:T.dark }}>
                    <span>{ic}</span><span>{val}</span>
                  </div>
                ))}
              </div>
              <button onClick={showSave} style={{ width:"100%", background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"13px", borderRadius:10, fontWeight:700, fontSize:14, cursor:"pointer", marginTop:16 }}>✓ Save Contact Details</button>
            </div>
          )}

          {/* ── IMAGES TAB ── */}
          {tab==="images" && (
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:T.dark, marginBottom:4 }}>Image Manager</div>
              <div style={{ fontSize:12, color:T.muted, marginBottom:20 }}>Upload, preview and manage images for different sections of the website.</div>

              <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
                {images.map(img=>(
                  <div key={img.id} style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 16px", display:"flex", alignItems:"center", gap:14 }}>
                    {/* Thumbnail */}
                    <div style={{ width:64, height:64, borderRadius:10, background:`${T.blue}10`, border:`1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, overflow:"hidden" }}>
                      {img.url ? <img src={img.url} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/> : <span style={{ fontSize:22 }}>📷</span>}
                    </div>
                    {/* Info - editable name */}
                    <div style={{ flex:1, minWidth:0 }}>
                      <input value={img.name} onChange={e=>setImages(imgs=>imgs.map(im=>im.id===img.id?{...im,name:e.target.value}:im))}
                        style={{ fontWeight:700, fontSize:14, color:T.dark, background:"transparent", border:"none", outline:"none", width:"100%", fontFamily:"inherit" }}/>
                      <div style={{ fontSize:11, color:T.muted, marginTop:3 }}>
                        Section: <select value={img.section} onChange={e=>setImages(imgs=>imgs.map(im=>im.id===img.id?{...im,section:e.target.value}:im))}
                          style={{ fontSize:11, color:T.blue, background:"transparent", border:"none", outline:"none", cursor:"pointer", fontWeight:700 }}>
                          {["hero","services","founder","navbar","general","about","contact"].map(s=><option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    {/* Actions */}
                    <div style={{ display:"flex", gap:6, flexShrink:0, flexWrap:"wrap", justifyContent:"flex-end" }}>
                      <label style={{ background:`${T.blue}12`, border:`1px solid ${T.blue}22`, color:T.blue, padding:"7px 14px", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer", whiteSpace:"nowrap" }}>
                        📤 Upload
                        <input type="file" accept="image/*" style={{ display:"none" }} onChange={e=>{
                          const file=e.target.files?.[0];
                          if(file){ const url=URL.createObjectURL(file); setImages(imgs=>imgs.map(im=>im.id===img.id?{...im,url}:im)); }
                        }}/>
                      </label>
                      {img.url && <button onClick={()=>setImages(imgs=>imgs.map(im=>im.id===img.id?{...im,url:""}:im))}
                        style={{ background:"rgba(220,50,50,0.1)", border:"1px solid rgba(220,50,50,0.2)", color:"#dc3232", padding:"7px 12px", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer" }}>🗑</button>}
                      <button onClick={()=>{ if(window.confirm(`Delete "${img.name}" slot?`)) setImages(imgs=>imgs.filter(im=>im.id!==img.id)); }}
                        style={{ background:"rgba(220,50,50,0.06)", border:"1px solid rgba(220,50,50,0.15)", color:"#dc3232", padding:"7px 12px", borderRadius:8, fontWeight:700, fontSize:12, cursor:"pointer" }}>✕</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add new slot */}
              <div style={{ background:T.bg, border:`1.5px dashed ${T.border}`, borderRadius:12, padding:"18px 20px" }}>
                <div style={{ fontWeight:700, fontSize:13, color:T.dark, marginBottom:12 }}>+ Add New Image Slot</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 140px", gap:10 }}>
                  <input value={imgName} onChange={e=>setImgName(e.target.value)} placeholder="Image name (e.g. Team Photo)"
                    style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:T.dark, outline:"none", fontFamily:"inherit" }}/>
                  <select value={imgSection} onChange={e=>setImgSection(e.target.value)}
                    style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:8, padding:"9px 12px", fontSize:13, color:T.dark, outline:"none", cursor:"pointer" }}>
                    {["hero","services","founder","navbar","general","about","contact"].map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <button onClick={()=>{ if(!imgName.trim()) return; setImages(imgs=>[...imgs,{id:Date.now(),name:imgName.trim(),section:imgSection,url:""}]); setImgName(""); showSave(); }}
                  style={{ marginTop:10, background:`linear-gradient(135deg,${T.blue},${T.sky})`, border:"none", color:"#fff", padding:"10px 20px", borderRadius:8, fontWeight:700, fontSize:13, cursor:"pointer" }}>Add Slot</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}


/* ═══ PAGE HEADER ═══ */
function PageHeader({ icon, title, subtitle, breadcrumb }) {
  const { T } = useApp();
  return (
    <div style={{ paddingTop:68, background:`linear-gradient(135deg, ${T.blue} 0%, ${T.sky} 100%)`, color:"#fff" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"52px 5vw 44px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16, fontSize:12, color:"rgba(255,255,255,0.7)" }}>
          <Link to="/" style={{ color:"rgba(255,255,255,0.7)", textDecoration:"none" }}>Home</Link>
          <span>›</span>
          <span style={{ color:"#fff", fontWeight:600 }}>{breadcrumb || title}</span>
        </div>
        <div style={{ fontSize:40, marginBottom:12 }}>{icon}</div>
        <h1 style={{ fontWeight:900, fontSize:"clamp(28px,4vw,48px)", margin:"0 0 12px", letterSpacing:-0.5 }}>{title}</h1>
        {subtitle && <p style={{ fontSize:16, color:"rgba(255,255,255,0.85)", maxWidth:560, lineHeight:1.7, margin:0 }}>{subtitle}</p>}
      </div>
    </div>
  );
}

/* ═══ HOME PAGE ═══ */
function HomePage({ setShowAI, setShowQuiz, setShowCalc, setShowAdmin }) {
  const { T } = useApp();
  return (
    <>
      <Ticker />
      <Hero />
      <TrustStrip />

      {/* Page Navigation Cards on Home */}
      <section style={{ padding:"72px 5vw", background:T.white }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:52 }}>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.green, marginBottom:12 }}>Explore BSK Global</div>
              <h2 style={{ fontWeight:900, fontSize:"clamp(24px,3.5vw,40px)", color:T.dark, margin:"0 0 12px" }}>Everything In One Place</h2>
              <p style={{ fontSize:15, color:T.muted, maxWidth:480, margin:"0 auto" }}>Navigate to any section of our website for complete details.</p>
            </div>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16 }}>
            {[
              { icon:"⚙️", title:"Our Services", sub:"8 business divisions", path:"/services", color:T.blue },
              { icon:"🎯", title:"Solutions", sub:"Consulting & execution", path:"/solutions", color:"#8B5CF6" },
              { icon:"🔩", title:"Products", sub:"Industrial & mechanical", path:"/products", color:T.green },
              { icon:"🌍", title:"Global Reach", sub:"40+ countries network", path:"/global-reach", color:T.sky },
              { icon:"🏆", title:"Why Choose Us", sub:"28+ years expertise", path:"/why-us", color:"#F59E0B" },
              { icon:"🏢", title:"About BSK", sub:"Mission, vision & values", path:"/about", color:"#EF4444" },
              { icon:"📞", title:"Contact Us", sub:"Get a free quote", path:"/contact", color:T.green },
              { icon:"🤖", title:"AI Assistant", sub:"Trade help 24/7", path:null, onClick:()=>setShowAI(true), color:T.blue },
            ].map((card,i) => (
              <FadeIn key={i} delay={i*0.05}>
                {card.path ? (
                  <Link to={card.path} style={{ textDecoration:"none" }}>
                    <div style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:16, padding:"24px 20px", transition:"all 0.25s", cursor:"pointer" }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=T.white; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow=`0 12px 32px ${card.color}22`; e.currentTarget.style.borderColor=card.color+"44"; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background=T.bg; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; e.currentTarget.style.borderColor=T.border; }}>
                      <div style={{ fontSize:32, marginBottom:12 }}>{card.icon}</div>
                      <div style={{ fontWeight:800, fontSize:15, color:T.dark, marginBottom:4 }}>{card.title}</div>
                      <div style={{ fontSize:12, color:T.muted, marginBottom:14 }}>{card.sub}</div>
                      <span style={{ fontSize:11, fontWeight:700, color:card.color }}>Explore →</span>
                    </div>
                  </Link>
                ) : (
                  <div onClick={card.onClick} style={{ background:T.bg, border:`1px solid ${T.border}`, borderRadius:16, padding:"24px 20px", transition:"all 0.25s", cursor:"pointer" }}
                    onMouseEnter={e=>{ e.currentTarget.style.background=T.white; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow=`0 12px 32px ${card.color}22`; }}
                    onMouseLeave={e=>{ e.currentTarget.style.background=T.bg; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
                    <div style={{ fontSize:32, marginBottom:12 }}>{card.icon}</div>
                    <div style={{ fontWeight:800, fontSize:15, color:T.dark, marginBottom:4 }}>{card.title}</div>
                    <div style={{ fontSize:12, color:T.muted, marginBottom:14 }}>{card.sub}</div>
                    <span style={{ fontSize:11, fontWeight:700, color:card.color }}>Open →</span>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CarouselSection />
      <MissionVisionValues />
      <CustomerLogos />
      <Testimonials />
      <TrustValues />
    </>
  );
}

/* ═══ SERVICES PAGE ═══ */
function ServicesPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="⚙️" title="Our Services" subtitle="Eight business divisions — engineering, products, trade and logistics solutions under one trusted partner." />
      <Services />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Need a custom solution?</h3>
        <p style={{ color:T.muted, marginBottom:24 }}>Talk to our team — we design solutions around your specific requirements.</p>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Get a Free Consultation →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ SOLUTIONS PAGE ═══ */
function SolutionsPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="🎯" title="Engineering Solutions" subtitle="Business consulting and execution — not just products. We solve plant-floor problems end-to-end." />
      <Solutions />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Ready to start a project?</h3>
        <p style={{ color:T.muted, marginBottom:24 }}>Contact us for a detailed consultation and custom solution proposal.</p>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Request Free Quote →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ PRODUCTS PAGE ═══ */
function ProductsPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="🔩" title="Industrial Products" subtitle="Complete range of mechanical, electrical, pneumatic and automation products sourced globally." />
      <Products />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Looking for a specific product?</h3>
        <p style={{ color:T.muted, marginBottom:24 }}>We source globally — if you need it, we'll find it for you.</p>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Send Product Enquiry →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ GLOBAL REACH PAGE ═══ */
function GlobalReachPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="🌍" title="Global Reach" subtitle="Connecting India to 40+ countries — active trade routes, verified suppliers, and reliable logistics worldwide." />
      <GlobeSection />
      <MapSection />
      <Process />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Want to expand globally?</h3>
        <p style={{ color:T.muted, marginBottom:24 }}>BSK can open international markets for your business — let's talk.</p>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Start Your Export Journey →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ WHY US PAGE ═══ */
function WhyUsPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="🏆" title="Why Choose BSK Global" subtitle="28+ years of industrial expertise, German MNC background, and a genuine customer-first approach." />
      <WhyUs />
      <Founder />
      <Testimonials />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Experience the BSK difference</h3>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Schedule a Consultation →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ ABOUT PAGE ═══ */
function AboutPage() {
  const { T } = useApp();
  return (
    <>
      <PageHeader icon="🏢" title="About BSK Global" subtitle="Engineering Automation. Enabling Global Trade. Our story, mission, vision and values." />
      <MissionVisionValues />
      <Founder />
      <TrustValues />
      <BlogSection />
      <div style={{ padding:"60px 5vw", background:T.bg, textAlign:"center" }}>
        <h3 style={{ fontWeight:800, fontSize:22, color:T.dark, marginBottom:12 }}>Let's build something together</h3>
        <Link to="/contact" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>Get in Touch →</Link>
      </div>
      <Footer />
    </>
  );
}

/* ═══ CONTACT PAGE ═══ */
function ContactPage() {
  return (
    <>
      <PageHeader icon="📞" title="Contact Us" subtitle="Get a free quote, schedule a consultation, or just say hello. We respond within 24 hours." />
      <Contact />
      <MeetingSection />
      <Footer />
    </>
  );
}

/* ═══ 404 PAGE ═══ */
function NotFound() {
  const { T } = useApp();
  return (
    <div style={{ paddingTop:68, minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", textAlign:"center", padding:"80px 5vw" }}>
      <div style={{ fontSize:72, marginBottom:20 }}>🔍</div>
      <h1 style={{ fontWeight:900, fontSize:42, color:T.dark, marginBottom:12 }}>Page Not Found</h1>
      <p style={{ fontSize:16, color:T.muted, marginBottom:32 }}>The page you're looking for doesn't exist.</p>
      <Link to="/" style={{ background:`linear-gradient(135deg,${T.blue},${T.sky})`, color:"#fff", padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14, textDecoration:"none" }}>← Back to Home</Link>
    </div>
  );
}

/* ═══ SCROLL TO TOP ON ROUTE CHANGE ═══ */
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ═══ MAIN APP ═══ */
export default function App() {
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("INR");
  const [showAI, setShowAI] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  const T = LIGHT;

  useEffect(() => {
    document.body.style.background = T.bg;
    if (!document.getElementById("bsk-font")) {
      const link = document.createElement("link");
      link.id = "bsk-font";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap";
      document.head.appendChild(link);
    }
  }, [T.bg]);

  const ctx = { T, lang, setLang, currency, setCurrency, setShowAI, setShowQuiz, setShowCalc };

  return (
    <BrowserRouter>
      <AppCtx.Provider value={ctx}>
        <div style={{ background:T.bg, minHeight:"100vh", fontFamily:"'Inter','Segoe UI',system-ui,sans-serif", color:T.text }}>
          <ScrollReset />
          <Nav />
          <Routes>
            <Route path="/" element={<HomePage setShowAI={setShowAI} setShowQuiz={setShowQuiz} setShowCalc={setShowCalc} setShowAdmin={setShowAdmin} />} />
            <Route path="/services"     element={<ServicesPage />} />
            <Route path="/solutions"    element={<SolutionsPage />} />
            <Route path="/products"     element={<ProductsPage />} />
            <Route path="/global-reach" element={<GlobalReachPage />} />
            <Route path="/why-us"       element={<WhyUsPage />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/contact"      element={<ContactPage />} />
            <Route path="*"             element={<NotFound />} />
          </Routes>
          <ScrollToTop />
          <WhatsAppFloat />
          <button onClick={()=>setShowAdmin(true)} style={{ position:"fixed", bottom:28, left:22, zIndex:200, background:"rgba(18,70,168,0.12)", border:"1px solid rgba(18,70,168,0.2)", borderRadius:10, padding:"8px 14px", fontSize:12, fontWeight:700, color:"#1246A8", cursor:"pointer", backdropFilter:"blur(8px)" }}>🛠 Admin</button>
          {showAI    && <AIAssistant    onClose={()=>setShowAI(false)} />}
          {showQuiz  && <ExportQuiz     onClose={()=>setShowQuiz(false)} />}
          {showCalc  && <CostCalculator onClose={()=>setShowCalc(false)} />}
          {showAdmin && <AdminPanel     onClose={()=>setShowAdmin(false)} />}
        </div>
      </AppCtx.Provider>
    </BrowserRouter>
  );
}
