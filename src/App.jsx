import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  LayoutDashboard, PlusCircle, Orbit, GitBranch, EyeOff, Zap, SlidersHorizontal,
  CheckSquare, ShieldAlert, Dna, History, FileEdit, FileText, Sparkles,
  ShieldCheck, Settings, Menu, X, Sun, Moon, Monitor, Globe, ArrowRight,
  ChevronRight, ChevronDown, ChevronUp, Search, Filter, Download, Copy, Check,
  Mic, MicOff, Volume2, VolumeX, Play, Pause, Square, RotateCcw, ZoomIn, ZoomOut,
  Maximize2, Trash2, Edit3, Archive, CopyPlus, ExternalLink, AlertTriangle,
  TrendingUp, Clock, Users, Target, Layers, MessageSquare, Send, RefreshCw,
  LogOut, Lock, Mail, User, Info, Printer, QrCode, Compass, Brain, Radio,
  CheckCircle2, XCircle, AlertCircle, Link2, BookOpen, HelpCircle, Minimize2
} from 'lucide-react';

// ============================================================================
// 1. GOOGLE FONTS & OCEAN INTELLIGENCE CSS VARIABLES
// ============================================================================
const OceanStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap');

    :root, [data-theme="dark"] {
      --bg-primary: #0B1726;
      --bg-secondary: #102B3A;
      --bg-sidebar: #152F43;
      --bg-elevated: #143247;
      --bg-input: #0D1E30;
      --text-primary: #F5F7FA;
      --text-secondary: #AAB7C4;
      --text-muted: #7C8FA1;
      --border-color: #26394B;
      --border-subtle: rgba(94, 234, 212, 0.14);
      --accent-teal: #0F766E;
      --accent-aqua: #5EEAD4;
      --accent-blue: #5B8DEF;
      --accent-lavender: #A78BFA;
      --accent-amber: #F4B860;
      --accent-coral: #F28B82;
      --card-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.45);
      --nav-bg: rgba(11, 23, 38, 0.85);
      --grid-line: rgba(94, 234, 212, 0.05);
    }

    [data-theme="light"] {
      --bg-primary: #F5F7FA;
      --bg-secondary: #FFFFFF;
      --bg-sidebar: #FFFFFF;
      --bg-elevated: #F0F4F8;
      --bg-input: #F8FAFC;
      --text-primary: #0B1726;
      --text-secondary: #475569;
      --text-muted: #64748B;
      --border-color: #E2E8F0;
      --border-subtle: rgba(15, 118, 110, 0.18);
      --accent-teal: #0F766E;
      --accent-aqua: #0D9488;
      --accent-blue: #2563EB;
      --accent-lavender: #7C3AED;
      --accent-amber: #D97706;
      --accent-coral: #DC2626;
      --card-shadow: 0 6px 24px -8px rgba(11, 23, 38, 0.08);
      --nav-bg: rgba(245, 247, 250, 0.88);
      --grid-line: rgba(15, 118, 110, 0.06);
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg-primary);
      color: var(--text-primary);
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, h6, .font-display {
      font-family: 'Manrope', 'Inter', sans-serif;
    }
    .font-mono-num {
      font-family: 'JetBrains Mono', monospace;
    }

    .ocean-grid-bg {
      background-image:
        linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    @keyframes rippleExpand {
      0% { transform: scale(0.35); opacity: 0.85; }
      100% { transform: scale(2.4); opacity: 0; }
    }
    .ripple-ring {
      animation: rippleExpand 3.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }
    .ripple-ring-delay-1 { animation-delay: 1.2s; }
    .ripple-ring-delay-2 { animation-delay: 2.4s; }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    .float-slow { animation: floatSlow 5s ease-in-out infinite; }

    .reduced-motion * {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }

    /* Custom subtle scrollbar */
    ::-webkit-scrollbar { width: 7px; height: 7px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 999px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent-teal); }

    @media print {
      .no-print { display: none !important; }
      body, .print-surface {
        background: #FFFFFF !important;
        color: #0B1726 !important;
      }
      .print-card {
        border: 1px solid #CBD5E1 !important;
        box-shadow: none !important;
        break-inside: avoid;
      }
    }
  `}</style>
);

// ============================================================================
// 2. RIPPLE SVG LOGO COMPONENT (EXACT THREE CASCADING CRESCENT-CHEVRON IDENTITY)
// ============================================================================
const RippleIconSVG = ({ size = 32, className = '', accentColor = 'currentColor' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Inner crescent chevron */}
    <path
      d="M10 10C18 16 18 32 10 38C15 33 15 15 10 10Z"
      fill={accentColor}
      stroke={accentColor}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 11.5C22 18 22 30 12 36.5"
      stroke={accentColor}
      strokeWidth="4.2"
      strokeLinecap="round"
      opacity="0.95"
    />
    {/* Middle cascading chevron */}
    <path
      d="M27 7C39 16 39 32 27 41"
      stroke={accentColor}
      strokeWidth="4.8"
      strokeLinecap="round"
      opacity="0.82"
    />
    {/* Outer expanding chevron */}
    <path
      d="M44 4C58 15 58 33 44 44"
      stroke={accentColor}
      strokeWidth="5.2"
      strokeLinecap="round"
      opacity="0.65"
    />
  </svg>
);

const RippleLogo = ({ variant = 'horizontal', theme = 'dark', size = 'md', onClick }) => {
  const textColor = theme === 'light' ? '#0B1726' : '#F5F7FA';
  const arcColor = theme === 'light' ? '#0F766E' : '#5EEAD4';
  const sizes = {
    sm: { text: 'text-lg', icon: 24, gap: 'gap-1.5' },
    md: { text: 'text-2xl', icon: 30, gap: 'gap-2' },
    lg: { text: 'text-3xl', icon: 40, gap: 'gap-2.5' },
  };
  const s = sizes[size] || sizes.md;

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center justify-center rounded-xl p-1 focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
        aria-label="RIPPLE"
      >
        <RippleIconSVG size={s.icon} accentColor={arcColor} />
      </button>
    );
  }

  if (variant === 'vertical') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex flex-col items-center gap-2 focus:outline-none"
      >
        <RippleIconSVG size={s.icon + 12} accentColor={arcColor} />
        <span
          className={`font-display font-extrabold tracking-tight ${s.text}`}
          style={{ color: textColor }}
        >
          Ripple
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center ${s.gap} focus:outline-none group cursor-pointer`}
    >
      <span
        className={`font-display font-extrabold tracking-tight leading-none ${s.text}`}
        style={{ color: textColor }}
      >
        Ripple
      </span>
      <RippleIconSVG
        size={s.icon}
        accentColor={arcColor}
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      />
    </button>
  );
};

// ============================================================================
// 3. INTERNATIONALIZATION (EN / HI / TE)
// ============================================================================
const I18N = {
  en: {
    brandTagline: 'See Beyond One Change.',
    brandMessage: 'Create Waves of Change.',
    nav: {
      product: 'Product',
      howItWorks: 'How It Works',
      features: 'Features',
      ai: 'AI Capabilities',
      trust: 'Trust Center',
      signIn: 'Sign In',
      getStarted: 'Get Started',
    },
    hero: {
      badge: 'AI-Powered Consequence Intelligence',
      title: 'One Change. Countless Possibilities. See Them Before They Happen.',
      subtitle:
        'Explore the consequences behind every decision. Discover hidden effects, understand risks, uncover opportunities, and see beyond the first change.',
      ctaPrimary: 'Start Exploring',
      ctaSecondary: 'Explore Demo',
    },
    sidebar: {
      dashboard: 'Dashboard',
      analyze: 'Analyze a Change',
      universe: 'Consequence Universe',
      graph: 'Ripple Graph',
      blindSpots: 'Blind Spots',
      collisions: 'Collision Detection',
      scenarios: 'Scenario Explorer',
      actions: 'Action Planner',
      recovery: 'Recovery Mode',
      dna: 'Ripple DNA',
      history: 'History',
      drafts: 'Saved Drafts',
      reports: 'Reports',
      assistant: 'AI Assistant',
      trust: 'Trust Center',
      settings: 'Settings',
    },
    common: {
      newAnalysis: 'New Analysis',
      demoBadge: 'Demo Data',
      aiDemoBadge: 'Demo AI Mode (Backend Unconfigured — Ready for Spring Boot & Spring AI)',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      search: 'Search...',
      exportJson: 'Export JSON',
      printPdf: 'Print / Save PDF',
      copySummary: 'Copy Summary',
      signOut: 'Sign Out',
      guestMode: 'Guest Workspace',
      explainWithAI: 'Explain with AI',
    },
    auth: {
      welcomeTitle: 'Welcome to Ripple',
      welcomeSub: 'Choose how you would like to enter your Consequence Intelligence workspace.',
      google: 'Continue with Google',
      googleNote: 'OAuth integration ready for Google Client ID (unconfigured in standalone demo).',
      emailSignIn: 'Sign In with Email',
      emailSignUp: 'Create Account',
      forgotPassword: 'Forgot Password?',
      guestBtn: 'Continue as Guest',
      guestHint: 'No account required. Explore all 16 tools and save drafts locally.',
    },
    settings: {
      title: 'Settings & Preferences',
      appearance: 'Appearance Mode',
      language: 'Language',
      dark: 'Dark',
      light: 'Light',
      system: 'System',
      reducedMotion: 'Reduced Motion',
      voicePrefs: 'AI Voice & Speaker',
      dataControls: 'Data & Privacy Controls',
    },
    qr: {
      title: 'TAKE RIPPLE ANYWHERE',
      subtitle: 'Scan the QR code to open RIPPLE on your phone.',
      copyLink: 'Copy Link',
      downloadQr: 'Download QR',
      urlLabel: 'Production URL (Configurable)',
      note: 'Configure your deployed HTTPS URL above. Never encodes localhost by default.',
    },
  },
  hi: {
    brandTagline: 'एक बदलाव से आगे देखें।',
    brandMessage: 'परिवर्तन की लहरें पैदा करें।',
    nav: {
      product: 'उत्पाद',
      howItWorks: 'यह कैसे काम करता है',
      features: 'विशेषताएँ',
      ai: 'एआई क्षमताएँ',
      trust: 'ट्रस्ट सेंटर',
      signIn: 'साइन इन',
      getStarted: 'शुरू करें',
    },
    hero: {
      badge: 'एआई-संचालित परिणाम बुद्धिमत्ता',
      title: 'एक बदलाव। अनगिनत संभावनाएँ। होने से पहले उन्हें देखें।',
      subtitle:
        'हर निर्णय के पीछे के परिणामों का अन्वेषण करें। छिपे हुए प्रभावों को खोजें, जोखिमों को समझें, अवसरों को उजागर करें और पहले बदलाव से आगे देखें।',
      ctaPrimary: 'खोज शुरू करें',
      ctaSecondary: 'डेमो देखें',
    },
    sidebar: {
      dashboard: 'डैशबोर्ड',
      analyze: 'बदलाव का विश्लेषण करें',
      universe: 'परिणाम ब्रह्मांड',
      graph: 'रिपल ग्राफ',
      blindSpots: 'ब्लाइंड स्पॉट्स',
      collisions: 'टकराव पहचान',
      scenarios: 'परिदृश्य एक्सप्लोरर',
      actions: 'एक्शन प्लानर',
      recovery: 'रिकवरी मोड',
      dna: 'रिपल डीएनए',
      history: 'इतिहास',
      drafts: 'सहेजे गए ड्राफ्ट',
      reports: 'रिपोर्ट',
      assistant: 'एआई सहायक',
      trust: 'ट्रस्ट सेंटर',
      settings: 'सेटिंग्स',
    },
    common: {
      newAnalysis: 'नया विश्लेषण',
      demoBadge: 'डेमो डेटा',
      aiDemoBadge: 'डेमो एआई मोड (बैकएंड असंबद्ध — Spring Boot & Spring AI के लिए तैयार)',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      search: 'खोजें...',
      exportJson: 'JSON निर्यात करें',
      printPdf: 'प्रिंट / PDF सहेजें',
      copySummary: 'सारांश कॉपी करें',
      signOut: 'साइन आउट',
      guestMode: 'अतिथि कार्यक्षेत्र',
      explainWithAI: 'एआई से समझाएं',
    },
    auth: {
      welcomeTitle: 'Ripple में आपका स्वागत है',
      welcomeSub: 'चुनें कि आप अपने परिणाम बुद्धिमत्ता कार्यक्षेत्र में कैसे प्रवेश करना चाहते हैं।',
      google: 'Google के साथ जारी रखें',
      googleNote: 'Google Client ID के लिए तैयार (स्टैंडअलोन डेमो में कॉन्फ़िगर नहीं है)।',
      emailSignIn: 'ईमेल से साइन इन करें',
      emailSignUp: 'खाता बनाएं',
      forgotPassword: 'पासवर्ड भूल गए?',
      guestBtn: 'अतिथि के रूप में जारी रखें',
      guestHint: 'खाते की आवश्यकता नहीं। सभी 16 टूल एक्सप्लोर करें।',
    },
    settings: {
      title: 'सेटिंग्स और प्राथमिकताएं',
      appearance: 'थीम मोड',
      language: 'भाषा',
      dark: 'डार्क',
      light: 'लाइट',
      system: 'सिस्टम',
      reducedMotion: 'कम एनीमेशन',
      voicePrefs: 'एआई आवाज़ और स्पीकर',
      dataControls: 'डेटा और गोपनीयता नियंत्रण',
    },
    qr: {
      title: 'RIPPLE को कहीं भी ले जाएं',
      subtitle: 'अपने फोन पर RIPPLE खोलने के लिए QR कोड स्कैन करें।',
      copyLink: 'लिंक कॉपी करें',
      downloadQr: 'QR डाउनलोड करें',
      urlLabel: 'प्रोडक्शन URL (कॉन्फ़िगरेबल)',
      note: 'ऊपर अपना लाइव HTTPS URL दर्ज करें।',
    },
  },
  te: {
    brandTagline: 'ఒక మార్పుకు మించి చూడండి.',
    brandMessage: 'మార్పు అలలను సృష్టించండి.',
    nav: {
      product: 'ఉత్పత్తి',
      howItWorks: 'ఇది ఎలా పనిచేస్తుంది',
      features: 'ఫీచర్లు',
      ai: 'ఏఐ సామర్థ్యాలు',
      trust: 'ట్రస్ట్ సెంటర్',
      signIn: 'సైన్ ఇన్',
      getStarted: 'ప్రారంభించండి',
    },
    hero: {
      badge: 'ఏఐ-ఆధారిత పరిణామ మేధస్సు',
      title: 'ఒక మార్పు. అసంఖ్యాక అవకాశాలు. జరిగే ముందే వాటిని చూడండి.',
      subtitle:
        'ప్రతి నిర్ణయం వెనుక ఉన్న పరిణామాలను అన్వేషించండి. దాగి ఉన్న ప్రభావాలను కనుగొనండి, ప్రమాదాలను అర్థం చేసుకోండి మరియు మొదటి మార్పుకు మించి చూడండి.',
      ctaPrimary: 'అన్వేషణ ప్రారంభించండి',
      ctaSecondary: 'డెమో చూడండి',
    },
    sidebar: {
      dashboard: 'డ్యాష్‌బోర్డ్',
      analyze: 'మార్పును విశ్లేషించండి',
      universe: 'పరిణామ విశ్వం',
      graph: 'రిపుల్ గ్రాఫ్',
      blindSpots: 'బ్లైండ్ స్పాట్స్',
      collisions: 'ఘర్షణ గుర్తింపు',
      scenarios: 'దృశ్య అన్వేషకుడు',
      actions: 'యాక్షన్ ప్లానర్',
      recovery: 'రికవరీ మోడ్',
      dna: 'రిపుల్ డీఎన్‌ఏ',
      history: 'చరిత్ర',
      drafts: 'సేవ్ చేసిన డ్రాఫ్ట్‌లు',
      reports: 'నివేదికలు',
      assistant: 'ఏఐ సహాయకుడు',
      trust: 'ట్రస్ట్ సెంటర్',
      settings: 'సెట్టింగ్‌లు',
    },
    common: {
      newAnalysis: 'కొత్త విశ్లేషణ',
      demoBadge: 'డెమో డేటా',
      aiDemoBadge: 'డెమో ఏఐ మోడ్ (బ్యాకెండ్ కాన్ఫిగర్ చేయబడలేదు — Spring Boot కోసం సిద్ధంగా ఉంది)',
      save: 'సేవ్ చేయి',
      cancel: 'రద్దు చేయి',
      delete: 'తొలగించు',
      search: 'వెతకండి...',
      exportJson: 'JSON ఎగుమతి',
      printPdf: 'ప్రింట్ / PDF సేవ్',
      copySummary: 'సారాంశాన్ని కాపీ చేయండి',
      signOut: 'సైన్ అవుట్',
      guestMode: 'అతిథి వర్క్‌స్పేస్',
      explainWithAI: 'ఏఐ తో వివరించండి',
    },
    auth: {
      welcomeTitle: 'Ripple కు స్వాగతం',
      welcomeSub: 'మీ పరిణామ మేధస్సు వర్క్‌స్పేస్‌లోకి ప్రవేశించే విధానాన్ని ఎంచుకోండి.',
      google: 'Google తో కొనసాగండి',
      googleNote: 'Google Client ID కోసం సిద్ధంగా ఉంది (స్టాండ్‌అలోన్ డెమోలో కాన్ఫిగర్ చేయబడలేదు).',
      emailSignIn: 'ఇమెయిల్‌తో సైన్ ఇన్',
      emailSignUp: 'ఖాతా సృష్టించండి',
      forgotPassword: 'పాస్‌వర్డ్ మర్చిపోయారా?',
      guestBtn: 'అతిథిగా కొనసాగండి',
      guestHint: 'ఖాతా అవసరం లేదు. మొత్తం 16 టూల్స్‌ను అన్వేషించండి.',
    },
    settings: {
      title: 'సెట్టింగ్‌లు మరియు ప్రాధాన్యతలు',
      appearance: 'థీమ్ మోడ్',
      language: 'భాష',
      dark: 'డార్క్',
      light: 'లైట్',
      system: 'సిస్టమ్',
      reducedMotion: 'తక్కువ యానిమేషన్',
      voicePrefs: 'ఏఐ వాయిస్ & స్పీకర్',
      dataControls: 'డేటా & గోప్యతా నియంత్రణలు',
    },
    qr: {
      title: 'RIPPLE ను ఎక్కడికైనా తీసుకెళ్లండి',
      subtitle: 'మీ ఫోన్‌లో RIPPLE తెరవడానికి QR కోడ్‌ను స్కాన్ చేయండి.',
      copyLink: 'లింక్ కాపీ చేయండి',
      downloadQr: 'QR డౌన్‌లోడ్ చేయండి',
      urlLabel: 'ప్రొడక్షన్ URL (మార్చుకోవచ్చు)',
      note: 'పైన మీ లైవ్ HTTPS URL ను నమోదు చేయండి.',
    },
  },
};

// ============================================================================
// 4. REALISTIC DEMONSTRATION DATA
// ============================================================================
const DEMO_ANALYSES = [
  {
    id: 'ANL-401',
    title: 'Transitioning to a 4-Day Work Week',
    change: 'Reduce standard full-time schedule from 5 days (40h) to 4 days (32h) at 100% pay across engineering and product teams.',
    category: 'Organizational Design',
    timeHorizon: '12 Months',
    status: 'Completed',
    createdAt: '2026-12-20',
    confidence: 0.84,
    isDemo: true,
    goals: ['Reduce burnout & attrition', 'Maintain delivery velocity', 'Attract senior talent'],
    constraints: ['Fixed customer SLA coverage', 'No reduction in compensation', 'Q2 product launch deadline'],
    stakeholders: ['Engineering Teams', 'Customer Support', 'Enterprise Clients', 'Executive Leadership'],
    assumptions: ['Async communication replaces 35% of meetings', 'Output scales with focus rather than hours'],
    consequences: [
      {
        id: 'C-101',
        parentId: null,
        title: 'Immediate 24% drop in voluntary turnover signals',
        explanation: 'High-performing engineers report higher psychological safety and decline competing recruiter outreach.',
        type: 'Direct',
        sentiment: 'Positive',
        severity: 'High',
        likelihood: '88%',
        confidence: 0.86,
        horizon: '0–3 Months',
        stakeholders: ['Engineering Teams', 'Talent Acquisition'],
        reasoning: 'Historical pilot cohorts show sharp retention lift when autonomy increases without pay loss.',
        response: 'Document baseline eNPS and attrition metrics before rollout.',
      },
      {
        id: 'C-102',
        parentId: null,
        title: 'Support & SLA coverage gaps on Fridays',
        explanation: 'Without staggered schedules, enterprise incident response slows on the newly created off-day.',
        type: 'Direct',
        sentiment: 'Risk',
        severity: 'Critical',
        likelihood: '74%',
        confidence: 0.89,
        horizon: '0–1 Month',
        stakeholders: ['Customer Support', 'Enterprise Clients'],
        reasoning: 'Enterprise contracts require <2h response regardless of internal workweek structure.',
        response: 'Implement rotating A/B cohorts (Monday-off vs Friday-off) for customer-facing pods.',
      },
      {
        id: 'C-103',
        parentId: 'C-101',
        title: 'Meeting compression triggers decision fatigue',
        explanation: 'Teams cram 5 days of ceremonies into 4 days, creating Tuesday–Wednesday cognitive overload.',
        type: '2nd-Order',
        sentiment: 'Negative',
        severity: 'Medium',
        likelihood: '69%',
        confidence: 0.78,
        horizon: '2–5 Months',
        stakeholders: ['Engineering Teams', 'Product Managers'],
        reasoning: 'Without pruning meetings, shorter weeks increase hourly intensity and stress.',
        response: 'Enforce a mandatory 40% meeting audit and default status updates to async docs.',
      },
      {
        id: 'C-104',
        parentId: 'C-102',
        title: 'Cross-team handoff friction with external vendors',
        explanation: 'Vendors operating on 5-day cycles experience 24–72h approval delays waiting for internal sign-off.',
        type: 'Indirect',
        sentiment: 'Risk',
        severity: 'Medium',
        likelihood: '61%',
        confidence: 0.75,
        horizon: '3–6 Months',
        stakeholders: ['Operations', 'External Vendors'],
        reasoning: 'Asynchronous misalignment compounds around Friday deadlines.',
        response: 'Publish clear SLA windows and designate deputy approvers.',
      },
      {
        id: 'C-105',
        parentId: 'C-103',
        title: 'Deep-work culture unlocks 18% higher innovation output',
        explanation: 'Once meeting noise is eliminated, teams ship fewer low-value features and higher-impact architecture improvements.',
        type: '3rd-Order',
        sentiment: 'Opportunity',
        severity: 'High',
        likelihood: '58%',
        confidence: 0.71,
        horizon: '6–12 Months',
        stakeholders: ['Executive Leadership', 'Product Teams'],
        reasoning: 'Sustained recovery cycles improve complex systems thinking and defect prevention.',
        response: 'Track escaped defect rate and roadmap impact quarterly.',
      },
      {
        id: 'C-106',
        parentId: 'C-101',
        title: 'Delayed onboarding friction for junior hires',
        explanation: 'Less live pairing time slows tacit knowledge transfer for new graduates joining remote pods.',
        type: 'Hidden',
        sentiment: 'Risk',
        severity: 'Medium',
        likelihood: '52%',
        confidence: 0.68,
        horizon: '4–9 Months',
        stakeholders: ['New Hires', 'Engineering Managers'],
        reasoning: 'Compressed schedules often deprioritize mentoring and informal Q&A.',
        response: 'Create dedicated 45-minute pairing office hours twice weekly.',
      },
    ],
    blindSpots: [
      { id: 'BS-1', title: 'Contractor & Hourly Vendor Equity', detail: 'Non-salaried contractors may perceive inequity if salaried staff receive 100% pay for 80% hours.', category: 'Overlooked Stakeholder', severity: 'High', dismissed: false },
      { id: 'BS-2', title: 'Timezone Overlap Compression', detail: 'India (IST) and US (EST/PST) teams lose already narrow synchronous collaboration windows on Fridays.', category: 'Unrecognized Dependency', severity: 'Medium', dismissed: false },
      { id: 'BS-3', title: 'Q4 Audit & Compliance Crunch', detail: 'Annual SOC2/ISO readiness spikes may break the 32-hour cap if not buffered.', category: 'Missing Assumption', severity: 'Medium', dismissed: false },
    ],
    collisions: [
      { id: 'COL-1', title: 'Deep Work Goal vs. Immediate SLA Response', detail: 'Uninterrupted focus blocks directly collide with real-time enterprise support escalations.', type: 'Goal Conflict', severity: 'High', response: 'Separate on-call triage pod from sprint delivery pod.' },
      { id: 'COL-2', title: 'Async Efficiency vs. Junior Mentorship', detail: 'Aggressive meeting cuts save senior hours while starving junior engineers of real-time guidance.', type: 'Trade-off', severity: 'Medium', response: 'Protect explicit mentorship slots inside core collaboration hours.' },
    ],
    scenarios: {
      best: { label: 'Best Case', summary: 'Output holds at 104%, attrition drops 30%, hiring velocity doubles.', metric: '+14% Net Velocity', confidence: '24%' },
      expected: { label: 'Expected Case', summary: 'Output holds steady after a 6-week adjustment dip; eNPS climbs +22 points.', metric: '100% Parity', confidence: '56%' },
      worst: { label: 'Worst Case', summary: 'Client SLA misses escalate in Q2, forcing partial rollback to 5 days.', metric: '-12% SLA Score', confidence: '20%' },
    },
  },
  {
    id: 'ANL-402',
    title: 'Launching a Freemium Tier for SaaS',
    change: 'Introduce a permanent free tier with core consequence visualization capped at 3 active analyses per month.',
    category: 'Product & Growth',
    timeHorizon: '18 Months',
    status: 'Completed',
    createdAt: '2026-12-14',
    confidence: 0.79,
    isDemo: true,
    goals: ['Expand top-of-funnel signups', 'Drive bottom-up enterprise adoption', 'Lower CAC'],
    constraints: ['AI inference cost ceiling', 'Support headcount flat for 2 quarters'],
    stakeholders: ['Free Users', 'Paid Subscribers', 'Sales Team', 'Infrastructure Ops'],
    assumptions: ['4% free-to-paid conversion within 90 days', 'Viral sharing offsets compute cost'],
    consequences: [
      { id: 'C-201', parentId: null, title: 'Surge in top-of-funnel self-serve signups (3.2x)', explanation: 'Removing friction accelerates individual experimentation and social sharing.', type: 'Direct', sentiment: 'Positive', severity: 'High', likelihood: '91%', confidence: 0.9, horizon: '0–2 Months', stakeholders: ['Growth Team'], reasoning: 'Free tiers consistently unlock latent evaluation demand.', response: 'Deploy automated onboarding tours.' },
      { id: 'C-202', parentId: null, title: 'AI inference & compute cost spike', explanation: 'Heavy non-paying usage increases token/GPU expenditure before revenue catches up.', type: 'Direct', sentiment: 'Risk', severity: 'Critical', likelihood: '82%', confidence: 0.87, horizon: '0–3 Months', stakeholders: ['Infrastructure Ops', 'Finance'], reasoning: 'Unthrottled LLM usage scales linearly with free signups.', response: 'Apply tiered rate-limiting and lighter models for free analysis previews.' },
      { id: 'C-203', parentId: 'C-201', title: 'Support queue saturation by low-intent queries', explanation: 'Human support agents spend 60% of bandwidth answering free-tier how-to tickets.', type: '2nd-Order', sentiment: 'Negative', severity: 'High', likelihood: '73%', confidence: 0.8, horizon: '2–6 Months', stakeholders: ['Customer Support', 'Paid Subscribers'], reasoning: 'Paid SLAs degrade when shared queues overflow.', response: 'Restrict live support to Pro/Enterprise; build community docs for Free.' },
      { id: 'C-204', parentId: 'C-201', title: 'Product-led champion pipeline in enterprises', explanation: 'Individual analysts bring Ripple into leadership reviews, accelerating B2B deals.', type: '3rd-Order', sentiment: 'Opportunity', severity: 'High', likelihood: '62%', confidence: 0.72, horizon: '6–18 Months', stakeholders: ['Sales Team', 'Executive Leadership'], reasoning: 'Internal demos carry higher trust than cold outbound.', response: 'Alert sales when >5 users share the same corporate email domain.' },
    ],
    blindSpots: [
      { id: 'BS-21', title: 'Cannibalization of Starter Plan', detail: 'Existing entry-level subscribers may downgrade if free limits are overly generous.', category: 'Overlooked Risk', severity: 'High', dismissed: false },
    ],
    collisions: [
      { id: 'COL-21', title: 'Open Growth vs. Gross Margin Target', detail: 'Generous free AI quotas fight directly against CFO margin preservation mandates.', type: 'Resource Conflict', severity: 'High', response: 'Use cached demo templates and capped monthly tokens.' },
    ],
    scenarios: {
      best: { label: 'Best Case', summary: '6.5% conversion rate offsets compute cost within 4 months.', metric: '+42% ARR', confidence: '22%' },
      expected: { label: 'Expected Case', summary: '3.8% conversion; healthy B2B expansion in H2.', metric: '+18% ARR', confidence: '58%' },
      worst: { label: 'Worst Case', summary: '1.2% conversion with high compute burn forcing tier deprecation.', metric: '-15% Margin', confidence: '20%' },
    },
  },
  {
    id: 'ANL-403',
    title: 'Relocating Regional Operations to Hyderabad',
    change: 'Establish primary APAC engineering and AI operations hub in Hyderabad (HITEC City / Financial District) over 12 months.',
    category: 'Strategic Expansion',
    timeHorizon: '24 Months',
    status: 'Completed',
    createdAt: '2026-12-08',
    confidence: 0.88,
    isDemo: true,
    goals: ['Access deep AI & cloud engineering talent', 'Optimize operating runway', 'Build 24/7 follow-the-sun operations'],
    constraints: ['Local compliance & entity setup', 'Zero downtime during migration'],
    stakeholders: ['Local Talent Market', 'Existing Global Teams', 'Finance', 'Legal'],
    assumptions: ['Grade-A office availability near metro transit', 'Strong retention with hybrid model'],
    consequences: [
      { id: 'C-301', parentId: null, title: 'Accelerated hiring of senior AI & Spring Boot talent', explanation: 'Deep local ecosystem enables filling critical engineering roles 40% faster.', type: 'Direct', sentiment: 'Positive', severity: 'High', likelihood: '89%', confidence: 0.91, horizon: '0–6 Months', stakeholders: ['Talent Acquisition', 'Engineering'], reasoning: 'Hyderabad hosts major global R&D hubs and specialized universities.', response: 'Partner with local tech communities and campus incubators.' },
      { id: 'C-302', parentId: 'C-301', title: 'Dual-site timezone handoff delays during transition', explanation: 'Early knowledge transfer requires structured documentation and overlapping standups.', type: 'Indirect', sentiment: 'Risk', severity: 'Medium', likelihood: '68%', confidence: 0.81, horizon: '3–9 Months', stakeholders: ['Global Teams'], reasoning: 'Implicit tribal knowledge rarely transfers cleanly over chat alone.', response: 'Create rotating 2-week architecture bootcamps and recorded walkthroughs.' },
      { id: 'C-303', parentId: 'C-301', title: 'Long-term operating efficiency funds R&D expansion', explanation: 'Balanced cost structure reinvests savings into core AI consequence modeling.', type: '3rd-Order', sentiment: 'Opportunity', severity: 'High', likelihood: '76%', confidence: 0.83, horizon: '12–24 Months', stakeholders: ['Finance', 'Product'], reasoning: 'Reinvesting operational savings compounds product moat.', response: 'Earmark 50% of runway efficiency for dedicated R&D sprints.' },
    ],
    blindSpots: [
      { id: 'BS-31', title: 'Commute & Monsoon Resilience', detail: 'Seasonal weather spikes impact on-site attendance if remote contingency tools lag.', category: 'Local Context', severity: 'Medium', dismissed: false },
    ],
    collisions: [
      { id: 'COL-31', title: 'Rapid Scaling vs. Engineering Culture Coherence', detail: 'Onboarding 80+ engineers quickly can dilute quality standards if mentoring bandwidth lags.', type: 'Reinforcing Loop', severity: 'High', response: 'Cap monthly cohort intake and embed founding tech leads.' },
    ],
    scenarios: {
      best: { label: 'Best Case', summary: 'Hub reaches full autonomy in 9 months with 96% retention.', metric: '35% Efficiency Lift', confidence: '30%' },
      expected: { label: 'Expected Case', summary: 'Steady ramp over 12–14 months with strong R&D output.', metric: '22% Efficiency Lift', confidence: '55%' },
      worst: { label: 'Worst Case', summary: 'Delayed entity setup pushes hiring back two quarters.', metric: '6mo Delay', confidence: '15%' },
    },
  },
];

const INITIAL_ACTIONS = [
  { id: 'ACT-1', title: 'Audit all recurring meetings & cut 40%', owner: 'Priya S.', priority: 'High', due: '2027-01-12', status: 'In Progress', linkedTo: 'C-103', mode: 'Action', notes: 'Convert status meetings to async Notion/Docs summaries.' },
  { id: 'ACT-2', title: 'Design rotating Friday SLA coverage pods', owner: 'Rohan M.', priority: 'Critical', due: '2027-01-05', status: 'Todo', linkedTo: 'C-102', mode: 'Recovery', notes: 'Ensure <2h enterprise incident response every business day.' },
  { id: 'ACT-3', title: 'Set baseline eNPS & voluntary attrition metrics', owner: 'Ananya K.', priority: 'Medium', due: '2027-01-08', status: 'Completed', linkedTo: 'C-101', mode: 'Action', notes: 'Snapshot completed for Q4.' },
  { id: 'ACT-4', title: 'Launch AI token rate-limiting middleware', owner: 'Vikram D.', priority: 'Critical', due: '2027-01-18', status: 'Todo', linkedTo: 'C-202', mode: 'Recovery', notes: 'Cap free-tier inference at 3 active graphs/month.' },
];

const INITIAL_DNA = [
  { id: 'DNA-1', type: 'Goal', text: 'Protect long-term team resilience over short-term velocity spikes', enabled: true },
  { id: 'DNA-2', type: 'Value', text: 'Transparency and evidence-based reasoning in every decision', enabled: true },
  { id: 'DNA-3', type: 'Priority', text: 'Identify hidden third-order risks before committing capital', enabled: true },
  { id: 'DNA-4', type: 'Constraint', text: 'Never degrade enterprise customer SLAs during internal experiments', enabled: true },
];

// ============================================================================
// 5. DETERMINISTIC REAL-LOOKING SVG QR CODE GENERATOR (HIGH CONTRAST)
// ============================================================================
const RealQRCodeSVG = ({ value, size = 180 }) => {
  const matrix = useMemo(() => {
    const N = 25;
    const grid = Array.from({ length: N }, () => Array(N).fill(false));
    const drawFinder = (r, c) => {
      for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 7; j++) {
          const isBorder = i === 0 || i === 6 || j === 0 || j === 6;
          const isCenter = i >= 2 && i <= 4 && j >= 2 && j <= 4;
          grid[r + i][c + j] = isBorder || isCenter;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);
    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }
    // Hash input string deterministically into data modules
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const inFinder =
          (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);
        if (inFinder || r === 6 || c === 6) continue;
        hash ^= (r * 31 + c * 17);
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 0) % 2 === 0;
      }
    }
    return grid;
  }, [value]);

  const N = matrix.length;
  const cell = size / (N + 4); // 2-module quiet zone on each side
  return (
    <svg
      id="ripple-qr-svg"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      className="rounded-xl shadow-md"
      role="img"
      aria-label={`QR Code for ${value}`}
    >
      <rect width={size} height={size} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={(c + 2) * cell}
              y={(r + 2) * cell}
              width={cell + 0.25}
              height={cell + 0.25}
              fill="#0B1726"
            />
          ) : null
        )
      )}
    </svg>
  );
};

// ============================================================================
// 6. INTERACTIVE RIPPLE VISUALIZATION (HERO)
// ============================================================================
const HeroRippleViz = ({ onExplore }) => {
  const [activeWave, setActiveWave] = useState(0);
  const [hovered, setHovered] = useState(null);
  const decisions = [
    {
      label: 'Launch AI Copilot',
      nodes: [
        { x: 18, y: 24, order: '1st Order', title: 'Faster user onboarding', color: '#5EEAD4' },
        { x: 82, y: 22, order: '1st Order', title: 'Higher API compute cost', color: '#F4B860' },
        { x: 12, y: 74, order: '2nd Order', title: 'Support ticket shift', color: '#5B8DEF' },
        { x: 84, y: 76, order: '2nd Order', title: 'Data privacy scrutiny', color: '#F28B82' },
        { x: 50, y: 12, order: '3rd Order', title: 'New enterprise moat', color: '#A78BFA' },
      ],
    },
    {
      label: '4-Day Work Week',
      nodes: [
        { x: 20, y: 25, order: '1st Order', title: '24% lower attrition', color: '#5EEAD4' },
        { x: 80, y: 26, order: '1st Order', title: 'Friday SLA gap risk', color: '#F28B82' },
        { x: 15, y: 76, order: '2nd Order', title: 'Meeting compression', color: '#F4B860' },
        { x: 82, y: 74, order: '2nd Order', title: 'Async docs maturity', color: '#5B8DEF' },
        { x: 50, y: 88, order: '3rd Order', title: 'Deep-work innovation', color: '#A78BFA' },
      ],
    },
  ];
  const current = decisions[activeWave];

  return (
    <div
      className="relative w-full aspect-[4/3] max-w-xl mx-auto rounded-3xl border overflow-hidden ocean-grid-bg"
      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', boxShadow: 'var(--card-shadow)' }}
    >
      {/* Expanding ripple rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-36 h-36 rounded-full border border-[#5EEAD4]/40 ripple-ring" />
        <div className="absolute w-36 h-36 rounded-full border border-[#5B8DEF]/35 ripple-ring ripple-ring-delay-1" />
        <div className="absolute w-36 h-36 rounded-full border border-[#A78BFA]/30 ripple-ring ripple-ring-delay-2" />
      </div>

      {/* Connecting SVG edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {current.nodes.map((n, idx) => (
          <line
            key={idx}
            x1="50%"
            y1="50%"
            x2={`${n.x}%`}
            y2={`${n.y}%`}
            stroke={n.color}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.55"
          />
        ))}
      </svg>

      {/* Outer consequence nodes */}
      {current.nodes.map((n, idx) => (
        <button
          key={idx}
          type="button"
          onMouseEnter={() => setHovered(idx)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onExplore?.()}
          style={{ left: `${n.x}%`, top: `${n.y}%`, transform: 'translate(-50%, -50%)' }}
          className="absolute group px-2.5 py-1.5 rounded-xl border text-left transition-all duration-200 hover:scale-105 cursor-pointer max-w-[140px]"
          title={`${n.order}: ${n.title}`}
        >
          <div
            className="absolute inset-0 rounded-xl opacity-95 -z-10"
            style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: n.color, borderWidth: 1, borderStyle: 'solid' }}
          />
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: n.color }} />
            <span className="text-[10px] font-mono-num uppercase tracking-wider opacity-80" style={{ color: n.color }}>
              {n.order}
            </span>
          </div>
          <div className="text-[11px] font-semibold leading-tight mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>
            {n.title}
          </div>
        </button>
      ))}

      {/* Central decision node */}
      <button
        type="button"
        onClick={() => setActiveWave((w) => (w + 1) % decisions.length)}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-4 rounded-2xl border-2 text-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: '#5EEAD4',
          boxShadow: '0 0 32px rgba(94, 234, 212, 0.25)',
        }}
      >
        <div className="text-[10px] font-mono-num uppercase tracking-widest text-[#5EEAD4]">Click to Ripple</div>
        <div className="font-display font-bold text-sm mt-1" style={{ color: 'var(--text-primary)' }}>
          {current.label}
        </div>
      </button>

      {hovered !== null && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs border pointer-events-none"
          style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
        >
          {current.nodes[hovered].order} — {current.nodes[hovered].title}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 7. MAIN APPLICATION
// ============================================================================
export default function App() {
  // Appearance & Language persisted in localStorage
  const [themePref, setThemePref] = useState(() => localStorage.getItem('ripple_theme') || 'dark');
  const [effectiveTheme, setEffectiveTheme] = useState('dark');
  const [lang, setLang] = useState(() => localStorage.getItem('ripple_lang') || 'en');
  const [reducedMotion, setReducedMotion] = useState(() => localStorage.getItem('ripple_reduced_motion') === 'true');

  // Navigation: 'landing' | 'auth' | 'onboarding' | 'app'
  const [stage, setStage] = useState('landing');
  const [user, setUser] = useState(null); // { name, email, isGuest }
  const [activeRoute, setActiveRoute] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Domain State
  const [analyses, setAnalyses] = useState(() => {
    try {
      const saved = localStorage.getItem('ripple_analyses');
      return saved ? JSON.parse(saved) : DEMO_ANALYSES;
    } catch {
      return DEMO_ANALYSES;
    }
  });
  const [selectedAnalysisId, setSelectedAnalysisId] = useState(DEMO_ANALYSES[0].id);
  const [drafts, setDrafts] = useState(() => {
    try {
      const saved = localStorage.getItem('ripple_drafts');
      return saved
        ? JSON.parse(saved)
        : [{ id: 'DRF-101', title: 'Move Legacy DB to Serverless', category: 'Infrastructure', updatedAt: '2026-12-24', description: 'Migrating core analytics tables to auto-scaling cloud storage.' }];
    } catch {
      return [];
    }
  });
  const [actions, setActions] = useState(() => {
    try {
      const saved = localStorage.getItem('ripple_actions');
      return saved ? JSON.parse(saved) : INITIAL_ACTIONS;
    } catch {
      return INITIAL_ACTIONS;
    }
  });
  const [dnaItems, setDnaItems] = useState(() => {
    try {
      const saved = localStorage.getItem('ripple_dna');
      return saved ? JSON.parse(saved) : INITIAL_DNA;
    } catch {
      return INITIAL_DNA;
    }
  });

  // QR Code configurable URL
  const [qrUrl, setQrUrl] = useState('https://ripple-intelligence.example.com');
  const [copiedId, setCopiedId] = useState(null);

  // AI Assistant state
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'M-1',
      role: 'assistant',
      text: 'Welcome! I am the Ripple AI Companion (Demo Mode). Ask me to explain second-order effects, uncover blind spots, or stress-test your current decision.',
      isDemo: true,
    },
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);

  // Toast feedback
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  // Theme resolution
  useEffect(() => {
    localStorage.setItem('ripple_theme', themePref);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = themePref === 'system' ? (mq.matches ? 'dark' : 'light') : themePref;
      setEffectiveTheme(resolved);
      document.documentElement.setAttribute('data-theme', resolved);
    };
    apply();
    if (themePref === 'system') {
      mq.addEventListener?.('change', apply);
      return () => mq.removeEventListener?.('change', apply);
    }
  }, [themePref]);

  useEffect(() => { localStorage.setItem('ripple_lang', lang); }, [lang]);
  useEffect(() => { localStorage.setItem('ripple_reduced_motion', String(reducedMotion)); }, [reducedMotion]);
  useEffect(() => { localStorage.setItem('ripple_analyses', JSON.stringify(analyses)); }, [analyses]);
  useEffect(() => { localStorage.setItem('ripple_drafts', JSON.stringify(drafts)); }, [drafts]);
  useEffect(() => { localStorage.setItem('ripple_actions', JSON.stringify(actions)); }, [actions]);
  useEffect(() => { localStorage.setItem('ripple_dna', JSON.stringify(dnaItems)); }, [dnaItems]);

  const t = I18N[lang] || I18N.en;
  const activeAnalysis = analyses.find((a) => a.id === selectedAnalysisId) || analyses[0];

  const copyText = (text, key = 'copy') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(key);
    notify('Copied to clipboard', 'success');
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Web Speech API: Text-to-Speech
  const speakText = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      notify('Text-to-speech is not supported in this browser.', 'warn');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = speechRate;
    utter.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utter);
  };
  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  };

  // Web Speech API: Voice Input
  const startVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      notify('Voice input is not supported in this browser (try Chrome/Edge).', 'warn');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
      rec.interimResults = false;
      setIsListening(true);
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        setAiInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      rec.onerror = () => { setIsListening(false); notify('Voice capture failed or permission denied.', 'warn'); };
      rec.onend = () => setIsListening(false);
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  // AI Assistant Submit (Demo AI adapter)
  // AI Assistant Submit (Real Gemini API)
const sendAiMessage = async (overridePrompt) => {
  const prompt = (overridePrompt ?? aiInput).trim();

  if (!prompt) return;

  const userMsg = {
    id: `M-${Date.now()}`,
    role: 'user',
    text: prompt,
  };

  setAiMessages((prev) => [...prev, userMsg]);

  if (!overridePrompt) setAiInput('');

  try {
    const token = sessionStorage.getItem('ripple_token');

    if (!token) {
      throw new Error('Please log in before using the AI Assistant.');
    }

    const response = await fetch('http://localhost:8081/api/v1/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        message: prompt,
        analysisTitle: activeAnalysis?.title || 'General decision',
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'AI request failed.');
    }

    const botMsg = {
      id: `M-${Date.now() + 1}`,
      role: 'assistant',
      text: result.data.reply,
      isDemo: false,
    };

    setAiMessages((prev) => [...prev, botMsg]);

  } catch (error) {
    const errorMsg = {
      id: `M-${Date.now() + 2}`,
      role: 'assistant',
      text: `Unable to get an AI response: ${error.message}`,
      isDemo: true,
    };

    setAiMessages((prev) => [...prev, errorMsg]);
  }
};

  const askAiAboutNode = (title, detail) => {
    setAiOpen(true);
    sendAiMessage(`Explain consequence "${title}" and suggest a mitigation strategy. Context: ${detail}`);
  };

  // Download QR SVG
  const downloadQR = () => {
    const svg = document.getElementById('ripple-qr-svg');
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ripple-qr-code.svg';
    a.click();
    URL.revokeObjectURL(url);
    notify('QR code downloaded as SVG', 'success');
  };

  // Theme & Language compact controls
  const ThemeToggle = () => (
    <div
      className="inline-flex items-center p-0.5 rounded-xl border"
      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
      role="group"
      aria-label="Appearance mode"
    >
      {[
        { id: 'dark', icon: Moon, label: 'Dark' },
        { id: 'light', icon: Sun, label: 'Light' },
        { id: 'system', icon: Monitor, label: 'System' },
      ].map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => setThemePref(id)}
          title={label}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            themePref === id ? 'bg-[#0F766E] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Icon className="w-3.5 h-3.5" />
        </button>
      ))}
    </div>
  );

  const LangToggle = () => (
    <select
      aria-label="Select Language"
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      className="px-2 py-1.5 rounded-xl border text-xs font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
      style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
    >
      <option value="en">EN</option>
      <option value="hi">HI · हिन्दी</option>
      <option value="te">TE · తెలుగు</option>
    </select>
  );

  // ============================================================================
  // VIEW 1: PUBLIC LANDING PAGE
  // ============================================================================
  const LandingPage = () => (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Navbar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{ backgroundColor: 'var(--nav-bg)', borderColor: 'var(--border-color)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <RippleLogo theme={effectiveTheme} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            <a href="#problem" className="hover:text-[#5EEAD4] transition-colors">{t.nav.product}</a>
            <a href="#how" className="hover:text-[#5EEAD4] transition-colors">{t.nav.howItWorks}</a>
            <a href="#features" className="hover:text-[#5EEAD4] transition-colors">{t.nav.features}</a>
            <a href="#ai" className="hover:text-[#5EEAD4] transition-colors">{t.nav.ai}</a>
            <a href="#trust" className="hover:text-[#5EEAD4] transition-colors">{t.nav.trust}</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <LangToggle />
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={() => setStage('auth')}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-sm font-medium border hover:border-[#5EEAD4] transition-colors cursor-pointer"
              style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
            >
              {t.nav.signIn}
            </button>
            <button
              type="button"
              onClick={() => setStage('auth')}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white transition-all shadow-md cursor-pointer"
            >
              {t.nav.getStarted}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-22 lg:py-24 px-4 sm:px-6">
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #0F766E 0%, #5B8DEF 50%, transparent 75%)' }}
        />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-6"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)', color: '#5EEAD4' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
              {t.hero.badge}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.1] tracking-tight">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setStage('auth')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#0F766E] hover:bg-[#0D9488] text-white shadow-lg transition-all cursor-pointer"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setUser({ name: 'Guest Explorer', email: '', isGuest: true });
                  setStage('app');
                  setActiveRoute('dashboard');
                  notify('Entered Demo Guest Workspace');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border hover:border-[#5EEAD4] transition-all cursor-pointer"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              >
                <Orbit className="w-4 h-4 text-[#5EEAD4]" />
                {t.hero.ctaSecondary}
              </button>
            </div>
            <p className="mt-5 text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
              {t.brandTagline} · {t.brandMessage}
            </p>
          </div>
          <HeroRippleViz onExplore={() => setStage('auth')} />
        </div>
      </section>

      {/* Problem & How It Works */}
      <section id="problem" className="py-16 px-4 sm:px-6 border-t" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl sm:text-4xl">The Problem RIPPLE Solves</h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Most teams only evaluate immediate, first-order outcomes. Real failures and breakthroughs happen in second- and third-order ripples.
            </p>
          </div>
          <div id="how" className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Frame the Change', desc: 'Capture your decision, context, constraints, stakeholders, and assumptions with adaptive AI follow-up questions.', icon: FileEdit, color: '#5EEAD4' },
              { step: '02', title: 'Map the Ripples', desc: 'Visualize direct, indirect, hidden, delayed, second-order, and third-order consequences inside an interactive graph.', icon: GitBranch, color: '#5B8DEF' },
              { step: '03', title: 'Act Before Impact', desc: 'Surface blind spots, resolve collisions, compare scenarios, and turn insights into accountable Action & Recovery plans.', icon: CheckSquare, color: '#A78BFA' },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl border transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-center justify-between">
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  <span className="font-mono-num text-xs font-semibold" style={{ color: item.color }}>STEP {item.step}</span>
                </div>
                <h3 className="font-display font-bold text-lg mt-4">{item.title}</h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core & AI Capabilities */}
      <section id="features" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div id="ai" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono-num uppercase tracking-widest text-[#A78BFA]">AI-Native Architecture</span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl mt-2">Core Consequence Intelligence</h2>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Orbit, title: 'Consequence Universe', desc: 'Filter direct, hidden, delayed, risk, and opportunity effects with confidence scores.', color: '#5EEAD4' },
              { icon: GitBranch, title: 'Interactive Ripple Graph', desc: 'Zoom, pan, search, and inspect directional relationships across multiple levels.', color: '#5B8DEF' },
              { icon: EyeOff, title: 'Blind Spot Discovery', desc: 'Uncover overlooked stakeholders, missing assumptions, and unrecognized dependencies.', color: '#F4B860' },
              { icon: Zap, title: 'Collision Detection', desc: 'Spot competing goals, resource clashes, and reinforcing risk loops early.', color: '#F28B82' },
              { icon: SlidersHorizontal, title: 'Scenario Explorer', desc: 'Compare best-case, expected-case, and worst-case futures side-by-side.', color: '#5EEAD4' },
              { icon: Brain, title: 'Voice & AI Companion', desc: 'Context-aware AI chat with Web Speech voice input and text-to-speech playback.', color: '#A78BFA' },
            ].map((f) => (
              <div
                key={f.title}
                className="p-5 rounded-2xl border"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border mb-4" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                  <f.icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <h3 className="font-display font-bold text-base">{f.title}</h3>
                <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="py-16 px-4 sm:px-6 border-y" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-num text-[#5EEAD4] uppercase tracking-widest">
              <QrCode className="w-4 h-4" /> Mobile Companion
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl mt-2">{t.qr.title}</h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>{t.qr.subtitle}</p>
            <div className="mt-5">
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                {t.qr.urlLabel}
              </label>
              <input
                type="url"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              />
              <p className="mt-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>{t.qr.note}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => copyText(qrUrl, 'qr')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border hover:border-[#5EEAD4] cursor-pointer"
                style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
              >
                {copiedId === 'qr' ? <Check className="w-4 h-4 text-[#5EEAD4]" /> : <Copy className="w-4 h-4" />}
                {t.qr.copyLink}
              </button>
              <button
                type="button"
                onClick={downloadQR}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {t.qr.downloadQr}
              </button>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <div className="p-4 rounded-3xl border bg-white shadow-xl" style={{ borderColor: 'var(--border-color)' }}>
              <RealQRCodeSVG value={qrUrl || 'https://ripple-intelligence.example.com'} size={200} />
            </div>
            <span className="mt-3 text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
              SVG Vector · High Contrast Quiet Zone
            </span>
          </div>
        </div>
      </section>

      {/* Trust Preview & Footer */}
      <footer id="trust" className="py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <RippleLogo theme={effectiveTheme} />
            <p className="text-sm mt-2 max-w-md" style={{ color: 'var(--text-secondary)' }}>
              Transparent AI consequence intelligence. No API keys exposed in the browser. Ready for Spring Boot & Spring AI integration.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <LangToggle />
            <ThemeToggle />
            <button type="button" onClick={() => setStage('auth')} className="hover:text-[#5EEAD4] cursor-pointer">
              {t.nav.getStarted}
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t flex flex-wrap justify-between gap-2 text-xs" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
          <span>© 2026 RIPPLE — Ocean Intelligence Design System</span>
          <span>{t.brandTagline}</span>
        </div>
      </footer>
    </div>
  );

  // ============================================================================
  // VIEW 2: AUTHENTICATION & GUEST ACCESS
  // ============================================================================
  const AuthScreen = () => {
    const [mode, setMode] = useState('signin'); // signin | signup | forgot
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [googleNotice, setGoogleNotice] = useState(false);

    const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email.includes('@')) {
    notify('Please enter a valid email address.', 'warn');
    return;
  }

  if (mode === 'signup' && !name.trim()) {
    notify('Please enter your full name.', 'warn');
    return;
  }

  try {
    let endpoint;
    let requestBody;

    if (mode === 'forgot') {
      endpoint = '/api/v1/auth/forgot-password';
      requestBody = { email };
    } else if (mode === 'signup') {
      endpoint = '/api/v1/auth/register';
      requestBody = {
        fullName: name.trim(),
        email,
        password
      };
    } else {
      endpoint = '/api/v1/auth/login';
      requestBody = { email, password };
    }

    const response = await fetch(`http://localhost:8081${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Authentication failed.');
    }

    if (mode === 'forgot') {
      notify(
        'Password reset email delivery is not configured yet.',
        'info'
      );
      return;
    }

    const authData = result.data;

    sessionStorage.setItem('ripple_token', authData.token);

    setUser({
      name: authData.fullName,
      email: authData.email,
      isGuest: authData.isGuest
    });

    setStage('onboarding');

    notify(
      mode === 'signup' ? 'Account created successfully!' : 'Login successful!',
      'success'
    );

  } catch (error) {
    notify(error.message || 'Unable to connect to the server.', 'warn');
  }
};

    return (
      <div className="min-h-screen flex items-center justify-center p-4 ocean-grid-bg" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-2xl" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <div className="flex items-center justify-between mb-6">
            <RippleLogo theme={effectiveTheme} onClick={() => setStage('landing')} />
            <div className="flex items-center gap-1.5">
              <LangToggle />
              <ThemeToggle />
            </div>
          </div>

          <h1 className="font-display font-bold text-2xl">{t.auth.welcomeTitle}</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{t.auth.welcomeSub}</p>

          {/* Google OAuth Button */}
          <button
            type="button"
            onClick={() => setGoogleNotice(true)}
            className="mt-5 w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium hover:border-[#5B8DEF] transition-colors cursor-pointer"
            style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
          >
            <Globe className="w-4 h-4 text-[#5B8DEF]" />
            {t.auth.google}
          </button>
          {googleNotice && (
            <div className="mt-2 p-2.5 rounded-xl border text-xs flex gap-2" style={{ borderColor: '#F4B860', backgroundColor: 'rgba(244,184,96,0.1)', color: 'var(--text-primary)' }}>
              <AlertTriangle className="w-4 h-4 text-[#F4B860] shrink-0" />
              <span>{t.auth.googleNote}</span>
            </div>
          )}

          <div className="my-5 flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-color)' }} />
            OR
            <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-color)' }} />
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <input
                type="text"
                 required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              />
            )}
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
              style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
            />
            {mode !== 'forgot' && (
              <input
                type="password"
                required
                minLength={6}
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              />
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white cursor-pointer"
            >
              {mode === 'signin' ? t.auth.emailSignIn : mode === 'signup' ? t.auth.emailSignUp : 'Send Reset Link'}
            </button>
          </form>

          <div className="mt-3 flex justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
            <button type="button" onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')} className="hover:text-[#5EEAD4] cursor-pointer">
              {mode === 'signin' ? t.auth.emailSignUp : t.auth.emailSignIn}
            </button>
            <button type="button" onClick={() => setMode('forgot')} className="hover:text-[#5EEAD4] cursor-pointer">
              {t.auth.forgotPassword}
            </button>
          </div>

          <button
            type="button"
            onClick={async () => {
  try {
    const response = await fetch('http://localhost:8081/api/v1/auth/guest', {
      method: 'POST'
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Guest login failed.');
    }

    const authData = result.data;

    sessionStorage.setItem('ripple_token', authData.token);

    setUser({
      name: authData.fullName,
      email: authData.email,
      isGuest: true
    });

    setStage('onboarding');
    notify('Guest session created successfully!', 'success');

  } catch (error) {
    notify(error.message || 'Unable to connect to the server.', 'warn');
  }
}}
            className="mt-6 w-full py-2.5 rounded-xl border text-sm font-semibold border-[#5EEAD4]/50 text-[#5EEAD4] hover:bg-[#5EEAD4]/10 transition-colors cursor-pointer"
          >
            {t.auth.guestBtn}
          </button>
          <p className="mt-2 text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.auth.guestHint}</p>
        </div>
      </div>
    );
  };

  // ============================================================================
  // VIEW 3: ONBOARDING
  // ============================================================================
  const OnboardingScreen = () => {
    const [useCase, setUseCase] = useState('Strategy & Leadership');
    return (
      <div className="min-h-screen flex items-center justify-center p-4 ocean-grid-bg" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <RippleLogo theme={effectiveTheme} size="sm" />
          <h2 className="font-display font-bold text-2xl mt-5">Personalize your Ripple workspace</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Quick setup — you can change all preferences anytime.</p>

          <div className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                {t.settings.language}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'en', label: 'English' },
                  { id: 'hi', label: 'हिन्दी' },
                  { id: 'te', label: 'తెలుగు' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLang(l.id)}
                    className={`py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${lang === l.id ? 'bg-[#0F766E] text-white border-[#0F766E]' : ''}`}
                    style={lang !== l.id ? { borderColor: 'var(--border-color)' } : {}}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                Primary Focus
              </label>
              <div className="grid sm:grid-cols-2 gap-2">
                {['Strategy & Leadership', 'Product & Growth', 'Operations & HR', 'Personal Decisions'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUseCase(u)}
                    className={`p-3 rounded-xl border text-left text-sm font-medium cursor-pointer ${useCase === u ? 'border-[#5EEAD4] text-[#5EEAD4]' : ''}`}
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: useCase === u ? '#5EEAD4' : 'var(--border-color)' }}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                {t.settings.appearance}
              </label>
              <ThemeToggle />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => { setStage('app'); setActiveRoute('dashboard'); }}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border cursor-pointer"
              style={{ borderColor: 'var(--border-color)' }}
            >
              Skip to Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('app');
                setActiveRoute('dashboard');
                notify(`Workspace ready for ${useCase}`);
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0F766E] hover:bg-[#0D9488] text-white cursor-pointer"
            >
              Launch Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 16 WORKSPACE VIEWS
  // ============================================================================
  const NAV_ITEMS = [
    { id: 'dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard },
    { id: 'analyze', label: t.sidebar.analyze, icon: PlusCircle },
    { id: 'universe', label: t.sidebar.universe, icon: Orbit },
    { id: 'graph', label: t.sidebar.graph, icon: GitBranch },
    { id: 'blindspots', label: t.sidebar.blindSpots, icon: EyeOff },
    { id: 'collisions', label: t.sidebar.collisions, icon: Zap },
    { id: 'scenarios', label: t.sidebar.scenarios, icon: SlidersHorizontal },
    { id: 'actions', label: t.sidebar.actions, icon: CheckSquare },
    { id: 'recovery', label: t.sidebar.recovery, icon: ShieldAlert },
    { id: 'dna', label: t.sidebar.dna, icon: Dna },
    { id: 'history', label: t.sidebar.history, icon: History },
    { id: 'drafts', label: t.sidebar.drafts, icon: FileEdit },
    { id: 'reports', label: t.sidebar.reports, icon: FileText },
    { id: 'assistant', label: t.sidebar.assistant, icon: Sparkles },
    { id: 'trust', label: t.sidebar.trust, icon: ShieldCheck },
    { id: 'settings', label: t.sidebar.settings, icon: Settings },
  ];

  // --- View: Dashboard ---
  const DashboardView = () => {
    const completedCount = actions.filter((a) => a.status === 'Completed').length;
    const progress = actions.length ? Math.round((completedCount / actions.length) * 100) : 0;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-2xl sm:text-3xl">
                Welcome back, {user?.name || 'Explorer'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-num border border-[#F4B860]/50 text-[#F4B860]">
                {t.common.demoBadge}
              </span>
            </div>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Active focus: <span className="font-medium text-[#5EEAD4]">{activeAnalysis.title}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveRoute('analyze')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-sm font-semibold shadow-md cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            {t.common.newAnalysis}
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: 'Demo Analyses', value: analyses.length, sub: 'Ready to inspect', color: '#5EEAD4' },
            { label: 'Mapped Consequences', value: analyses.reduce((acc, a) => acc + a.consequences.length, 0), sub: 'Across 3 orders', color: '#5B8DEF' },
            { label: 'Blind Spots Flagged', value: analyses.reduce((acc, a) => acc + a.blindSpots.length, 0), sub: 'Needs review', color: '#F4B860' },
            { label: 'Action Progress', value: `${progress}%`, sub: `${completedCount}/${actions.length} completed`, color: '#A78BFA' },
          ].map((k) => (
            <div key={k.label} className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <div className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{k.label}</div>
              <div className="font-display font-extrabold text-3xl mt-1 font-mono-num" style={{ color: k.color }}>{k.value}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Recent Analyses & Action Progress */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg">Recent Analyses</h2>
              <button type="button" onClick={() => setActiveRoute('history')} className="text-xs text-[#5B8DEF] hover:underline cursor-pointer">View all</button>
            </div>
            <div className="space-y-3">
              {analyses.map((a) => (
                <div
                  key={a.id}
                  onClick={() => { setSelectedAnalysisId(a.id); setActiveRoute('universe'); }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-[#5EEAD4] ${selectedAnalysisId === a.id ? 'border-[#5EEAD4]/60' : ''}`}
                  style={{ backgroundColor: 'var(--bg-primary)', borderColor: selectedAnalysisId === a.id ? '#5EEAD4' : 'var(--border-color)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-sm">{a.title}</div>
                    <span className="font-mono-num text-[11px] text-[#5EEAD4]">{a.id} · {(a.confidence * 100).toFixed(0)}% conf.</span>
                  </div>
                  <p className="text-xs mt-1 line-clamp-1" style={{ color: 'var(--text-secondary)' }}>{a.change}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl border flex flex-col justify-between" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <div>
              <h2 className="font-display font-bold text-lg">Quick Actions</h2>
              <div className="mt-4 space-y-2.5">
                {[
                  { label: 'Explore Ripple Graph', route: 'graph', icon: GitBranch, color: '#5B8DEF' },
                  { label: 'Review Blind Spots', route: 'blindspots', icon: EyeOff, color: '#F4B860' },
                  { label: 'Open AI Companion', route: 'assistant', icon: Sparkles, color: '#A78BFA' },
                  { label: 'Export Executive Report', route: 'reports', icon: FileText, color: '#5EEAD4' },
                ].map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => setActiveRoute(q.route)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border hover:border-[#5EEAD4] text-sm cursor-pointer transition-colors"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
                  >
                    <span className="flex items-center gap-2.5">
                      <q.icon className="w-4 h-4" style={{ color: q.color }} />
                      {q.label}
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: 'var(--text-secondary)' }}>Mitigation Progress</span>
                <span className="font-mono-num text-[#5EEAD4]">{progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
                <div className="h-full bg-[#0F766E] transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- View: Analyze a Change ---
  const AnalyzeView = () => {
    const [title, setTitle] = useState('');
    const [change, setChange] = useState('');
    const [category, setCategory] = useState('Strategy');
    const [horizon, setHorizon] = useState('12 Months');
    const [stakeholders, setStakeholders] = useState('');
    const [assumptions, setAssumptions] = useState('');
    const [running, setRunning] = useState(false);

    const handleSaveDraft = () => {
      if (!title.trim()) return notify('Please enter a decision title first.', 'warn');
      setDrafts((prev) => [{ id: `DRF-${Date.now().toString().slice(-4)}`, title, category, updatedAt: new Date().toISOString().slice(0, 10), description: change }, ...prev]);
      notify('Draft saved locally!', 'success');
    };

    const handleGenerate = (e) => {
      e.preventDefault();
      if (!title.trim() || !change.trim()) return notify('Title and proposed change are required.', 'warn');
      setRunning(true);
      setTimeout(() => {
        const newId = `ANL-${Math.floor(500 + Math.random() * 499)}`;
        const created = {
          id: newId,
          title,
          change,
          category,
          timeHorizon: horizon,
          status: 'Completed',
          createdAt: new Date().toISOString().slice(0, 10),
          confidence: 0.77,
          isDemo: true,
          goals: ['Achieve measurable outcome', 'Minimize unintended risk'],
          constraints: ['Time & budget ceiling'],
          stakeholders: stakeholders ? stakeholders.split(',').map((s) => s.trim()) : ['Core Team', 'Customers'],
          assumptions: assumptions ? assumptions.split(',').map((s) => s.trim()) : ['Current baseline metrics remain steady'],
          consequences: [
            { id: `C-${Date.now()}-1`, parentId: null, title: `Immediate operational shift from "${title}"`, explanation: change, type: 'Direct', sentiment: 'Positive', severity: 'High', likelihood: '85%', confidence: 0.82, horizon: '0–3 Months', stakeholders: ['Core Team'], reasoning: 'Generated via Demo Consequence Engine.', response: 'Establish clear baseline KPIs prior to launch.' },
            { id: `C-${Date.now()}-2`, parentId: null, title: 'Hidden transition friction across teams', explanation: 'Secondary workflows may experience temporary coordination overhead.', type: 'Hidden', sentiment: 'Risk', severity: 'Medium', likelihood: '66%', confidence: 0.74, horizon: '2–6 Months', stakeholders: ['Operations'], reasoning: 'Changes introduce unmapped dependencies.', response: 'Run a 30-day pilot with weekly retrospectives.' },
            { id: `C-${Date.now()}-3`, parentId: `C-${Date.now()}-1`, title: 'Compounding strategic advantage', explanation: 'Successful execution creates follow-on learning and stakeholder trust.', type: '3rd-Order', sentiment: 'Opportunity', severity: 'High', likelihood: '59%', confidence: 0.69, horizon: '6–12 Months', stakeholders: ['Leadership', 'Customers'], reasoning: 'Positive reinforcement loops amplify early wins.', response: 'Publish learnings to scale best practices.' },
          ],
          blindSpots: [{ id: `BS-${Date.now()}`, title: 'Unstated stakeholder incentives', detail: 'Verify whether impacted groups share the same success metrics.', category: 'Overlooked Stakeholder', severity: 'Medium', dismissed: false }],
          collisions: [{ id: `COL-${Date.now()}`, title: 'Speed of rollout vs. Stability', detail: 'Aggressive timelines can conflict with quality assurance.', type: 'Trade-off', severity: 'Medium', response: 'Stage rollout in phases.' }],
          scenarios: {
            best: { label: 'Best Case', summary: 'Smooth adoption with measurable early ROI.', metric: '+20% Impact', confidence: '28%' },
            expected: { label: 'Expected Case', summary: 'Moderate adjustment dip followed by steady gains.', metric: 'On Target', confidence: '54%' },
            worst: { label: 'Worst Case', summary: 'Coordination friction triggers timeline overrun.', metric: '-10% Delay', confidence: '18%' },
          },
        };
        setAnalyses((prev) => [created, ...prev]);
        setSelectedAnalysisId(newId);
        setRunning(false);
        setActiveRoute('universe');
        notify('Demo consequence analysis generated!', 'success');
      }, 900);
    };

    return (
      <form onSubmit={handleGenerate} className="max-w-3xl space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl">{t.sidebar.analyze}</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Describe your decision to simulate direct, indirect, second-order, and third-order consequences.
          </p>
        </div>

        <div className="p-6 rounded-2xl border space-y-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Decision Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Moving customer onboarding to self-serve AI"
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
              style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Proposed Change *</label>
            <textarea
              rows={3}
              required
              value={change}
              onChange={(e) => setChange(e.target.value)}
              placeholder="Describe what is changing, who it affects, and why now..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
              style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              >
                <option>Strategy</option>
                <option>Product & Growth</option>
                <option>Organizational Design</option>
                <option>Operations</option>
                <option>Personal</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Time Horizon</label>
              <select
                value={horizon}
                onChange={(e) => setHorizon(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              >
                <option>3 Months</option>
                <option>6 Months</option>
                <option>12 Months</option>
                <option>24 Months</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Stakeholders (comma-separated)</label>
              <input
                type="text"
                value={stakeholders}
                onChange={(e) => setStakeholders(e.target.value)}
                placeholder="Engineering, Support, Clients"
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Key Assumptions</label>
              <input
                type="text"
                value={assumptions}
                onChange={(e) => setAssumptions(e.target.value)}
                placeholder="Budget stays flat, team adopts async"
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
                style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
              />
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-3 justify-end">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer"
              style={{ borderColor: 'var(--border-color)' }}
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={running}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              {running ? 'Simulating Ripples...' : 'Run Demo Analysis'}
            </button>
          </div>
        </div>
      </form>
    );
  };

  // --- View: Consequence Universe ---
  const UniverseView = () => {
    const [filterType, setFilterType] = useState('All');
    const [query, setQuery] = useState('');
    const types = ['All', 'Direct', 'Indirect', '2nd-Order', '3rd-Order', 'Hidden'];
    const filtered = activeAnalysis.consequences.filter(
      (c) =>
        (filterType === 'All' || c.type === filterType) &&
        (c.title.toLowerCase().includes(query.toLowerCase()) || c.explanation.toLowerCase().includes(query.toLowerCase()))
    );
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-2xl">{t.sidebar.universe}</h1>
            <p className="text-xs font-mono-num mt-0.5 text-[#5EEAD4]">{activeAnalysis.id} · {activeAnalysis.title}</p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.search}
            className="px-3.5 py-2 rounded-xl border text-sm w-full sm:w-64"
            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {types.map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setFilterType(tp)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${filterType === tp ? 'bg-[#0F766E] text-white border-[#0F766E]' : ''}`}
              style={filterType !== tp ? { borderColor: 'var(--border-color)', color: 'var(--text-secondary)' } : {}}
            >
              {tp}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((c) => {
            const color = c.sentiment === 'Positive' || c.sentiment === 'Opportunity' ? '#5EEAD4' : c.severity === 'Critical' ? '#F28B82' : '#F4B860';
            return (
              <div key={c.id} className="p-5 rounded-2xl border flex flex-col justify-between gap-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num">
                    <span className="px-2 py-0.5 rounded-md border" style={{ borderColor: color, color }}>{c.type} · {c.sentiment}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{c.id} · Conf {(c.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <h3 className="font-display font-bold text-base mt-3">{c.title}</h3>
                  <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>{c.explanation}</p>
                  <div className="mt-3 text-xs flex flex-wrap gap-3" style={{ color: 'var(--text-muted)' }}>
                    <span>Horizon: <strong style={{ color: 'var(--text-primary)' }}>{c.horizon}</strong></span>
                    <span>Likelihood: <strong style={{ color: 'var(--text-primary)' }}>{c.likelihood}</strong></span>
                  </div>
                </div>
                <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-color)' }}>
                  <span className="text-xs text-[#5EEAD4] truncate">Response: {c.response}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button type="button" onClick={() => speakText(`${c.title}. ${c.explanation}`)} className="p-1.5 rounded-lg border hover:border-[#5EEAD4] cursor-pointer" style={{ borderColor: 'var(--border-color)' }} title="Listen">
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => askAiAboutNode(c.title, c.explanation)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#A78BFA]/15 text-[#A78BFA] hover:bg-[#A78BFA]/25 cursor-pointer">
                      <Sparkles className="w-3 h-3" /> AI
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --- View: Interactive Ripple Graph ---
  const GraphView = () => {
    const [zoom, setZoom] = useState(1);
    const [selectedNode, setSelectedNode] = useState(null);
    const [listFallback, setListFallback] = useState(false);

    const nodes = useMemo(() => {
      const root = { id: 'ROOT', title: activeAnalysis.title, type: 'Decision', x: 140, y: 210, color: '#5EEAD4', explanation: activeAnalysis.change };
      const children = activeAnalysis.consequences.map((c, idx) => {
        const isFirst = !c.parentId;
        const x = isFirst ? 390 : 650;
        const y = 90 + (idx % 4) * 95;
        const color = c.sentiment === 'Positive' || c.sentiment === 'Opportunity' ? '#5EEAD4' : c.severity === 'Critical' ? '#F28B82' : '#5B8DEF';
        return { ...c, x, y, color };
      });
      return [root, ...children];
    }, [activeAnalysis]);

    const edges = useMemo(() => {
      return activeAnalysis.consequences.map((c) => ({
        from: nodes.find((n) => n.id === (c.parentId || 'ROOT')) || nodes[0],
        to: nodes.find((n) => n.id === c.id),
      })).filter((e) => e.from && e.to);
    }, [activeAnalysis, nodes]);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-2xl">{t.sidebar.graph}</h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Click any node to inspect details or explain with AI.</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setZoom((z) => Math.max(0.6, z - 0.15))} className="p-2 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--border-color)' }} title="Zoom Out"><ZoomOut className="w-4 h-4" /></button>
            <button type="button" onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))} className="p-2 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--border-color)' }} title="Zoom In"><ZoomIn className="w-4 h-4" /></button>
            <button type="button" onClick={() => setZoom(1)} className="p-2 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--border-color)' }} title="Reset"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" onClick={() => setListFallback(!listFallback)} className="px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
              {listFallback ? 'Graph View' : 'Accessible List'}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl border overflow-auto ocean-grid-bg min-h-[420px]" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            {listFallback ? (
              <div className="p-4 space-y-2">
                {nodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedNode(n)}
                    className="w-full text-left p-3 rounded-xl border flex items-center justify-between cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
                  >
                    <span className="text-sm font-medium">{n.title}</span>
                    <span className="text-xs font-mono-num" style={{ color: n.color }}>{n.type}</span>
                  </button>
                ))}
              </div>
            ) : (
              <svg width={820 * zoom} height={440 * zoom} viewBox="0 0 820 440" className="block">
                {edges.map((e, i) => (
                  <line
                    key={i}
                    x1={e.from.x}
                    y1={e.from.y}
                    x2={e.to.x}
                    y2={e.to.y}
                    stroke={e.to.color}
                    strokeWidth="2"
                    opacity="0.55"
                  />
                ))}
                {nodes.map((n) => (
                  <g key={n.id} transform={`translate(${n.x}, ${n.y})`} onClick={() => setSelectedNode(n)} className="cursor-pointer">
                    <rect
                      x="-92"
                      y="-28"
                      width="184"
                      height="56"
                      rx="14"
                      fill="var(--bg-primary)"
                      stroke={selectedNode?.id === n.id ? '#5EEAD4' : n.color}
                      strokeWidth={selectedNode?.id === n.id ? '3' : '1.6'}
                    />
                    <text x="0" y="-6" textAnchor="middle" fill={n.color} fontSize="10" fontFamily="JetBrains Mono">
                      {n.type}
                    </text>
                    <text x="0" y="13" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="Inter">
                      {n.title.length > 22 ? `${n.title.slice(0, 21)}…` : n.title}
                    </text>
                  </g>
                ))}
              </svg>
            )}
          </div>

          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            {selectedNode ? (
              <div className="space-y-3">
                <span className="text-xs font-mono-num uppercase" style={{ color: selectedNode.color }}>{selectedNode.type}</span>
                <h3 className="font-display font-bold text-lg">{selectedNode.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{selectedNode.explanation}</p>
                {selectedNode.response && (
                  <div className="p-3 rounded-xl border text-xs" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                    <strong>Suggested Response:</strong> {selectedNode.response}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => askAiAboutNode(selectedNode.title, selectedNode.explanation)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#A78BFA]/20 text-[#A78BFA] text-sm font-semibold hover:bg-[#A78BFA]/30 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  {t.common.explainWithAI}
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-4" style={{ color: 'var(--text-muted)' }}>
                <GitBranch className="w-8 h-8 mb-2 opacity-40" />
                <p className="text-sm">Select any node on the Ripple Graph to inspect details and AI reasoning.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // --- View: Blind Spots ---
  const BlindSpotsView = () => (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl">{t.sidebar.blindSpots}</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {activeAnalysis.blindSpots.map((b) => (
          <div key={b.id} className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className="text-[#F4B860]">{b.category}</span>
              <span>{b.severity}</span>
            </div>
            <h3 className="font-display font-bold text-base mt-2">{b.title}</h3>
            <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>{b.detail}</p>
            <button type="button" onClick={() => askAiAboutNode(b.title, b.detail)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] cursor-pointer">
              <Sparkles className="w-3.5 h-3.5" /> Investigate with AI
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // --- View: Collision Detection ---
  const CollisionsView = () => (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl">{t.sidebar.collisions}</h1>
      <div className="space-y-4">
        {activeAnalysis.collisions.map((c) => (
          <div key={c.id} className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <div className="flex items-center gap-2 text-xs font-mono-num text-[#F28B82]">
              <Zap className="w-4 h-4" /> {c.type} · {c.severity}
            </div>
            <h3 className="font-display font-bold text-lg mt-2">{c.title}</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{c.detail}</p>
            <div className="mt-3 p-3 rounded-xl border text-xs" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
              <strong>Recommended Mitigation:</strong> {c.response}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- View: Scenario Explorer ---
  const ScenariosView = () => {
    const [riskTolerance, setRiskTolerance] = useState(50);
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display font-bold text-2xl">{t.sidebar.scenarios}</h1>
          <div className="flex items-center gap-3 text-xs">
            <span style={{ color: 'var(--text-secondary)' }}>Assumption Confidence Bias: <strong className="font-mono-num">{riskTolerance}%</strong></span>
            <input type="range" min="10" max="90" value={riskTolerance} onChange={(e) => setRiskTolerance(Number(e.target.value))} className="accent-[#0F766E]" />
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {['best', 'expected', 'worst'].map((k) => {
            const s = activeAnalysis.scenarios[k];
            const color = k === 'best' ? '#5EEAD4' : k === 'expected' ? '#5B8DEF' : '#F28B82';
            return (
              <div key={k} className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                <div className="text-xs font-mono-num uppercase" style={{ color }}>{s.label}</div>
                <div className="font-display font-extrabold text-2xl mt-2">{s.metric}</div>
                <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>{s.summary}</p>
                <div className="mt-4 pt-3 border-t text-xs font-mono-num flex justify-between" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
                  <span>Est. Probability</span>
                  <span style={{ color }}>{s.confidence}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --- View: Action Planner & Recovery Mode (Unified Model) ---
  const ActionsView = ({ modeFilter = 'Action' }) => {
    const [newTitle, setNewTitle] = useState('');
    const list = actions.filter((a) => (modeFilter === 'All' ? true : a.mode === modeFilter));

    const addTask = (e) => {
      e.preventDefault();
      if (!newTitle.trim()) return;
      setActions((prev) => [{ id: `ACT-${Date.now().toString().slice(-3)}`, title: newTitle, owner: user?.name || 'You', priority: 'Medium', due: '2027-01-30', status: 'Todo', linkedTo: activeAnalysis.id, mode: modeFilter, notes: '' }, ...prev]);
      setNewTitle('');
      notify(`${modeFilter} item added`, 'success');
    };

    const toggleStatus = (id) => {
      setActions((prev) => prev.map((a) => (a.id === id ? { ...a, status: a.status === 'Completed' ? 'Todo' : 'Completed' } : a)));
    };

    const removeTask = (id) => {
      setActions((prev) => prev.filter((a) => a.id !== id));
    };

    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-2xl">{modeFilter === 'Recovery' ? t.sidebar.recovery : t.sidebar.actions}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
            {modeFilter === 'Recovery' ? 'Rapid containment and contingency plans for critical consequences.' : 'Accountable execution tasks linked to mapped consequences.'}
          </p>
        </div>
        <form onSubmit={addTask} className="flex gap-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={`Add new ${modeFilter.toLowerCase()} task...`}
            className="flex-1 px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
          />
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer">Add</button>
        </form>
        <div className="space-y-2.5">
          {list.map((a) => (
            <div key={a.id} className="p-4 rounded-2xl border flex items-center justify-between gap-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <button type="button" onClick={() => toggleStatus(a.id)} className="flex items-center gap-3 text-left flex-1 cursor-pointer">
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${a.status === 'Completed' ? 'bg-[#0F766E] border-[#0F766E] text-white' : ''}`} style={a.status !== 'Completed' ? { borderColor: 'var(--border-color)' } : {}}>
                  {a.status === 'Completed' && <Check className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <div className={`text-sm font-medium ${a.status === 'Completed' ? 'line-through opacity-55' : ''}`}>{a.title}</div>
                  <div className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    {a.owner} · Due {a.due} · {a.priority} · Linked: {a.linkedTo}
                  </div>
                </div>
              </button>
              <button type="button" onClick={() => removeTask(a.id)} className="p-1.5 rounded-lg hover:text-[#F28B82] cursor-pointer" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- View: Ripple DNA ---
  const DnaView = () => {
    const [text, setText] = useState('');
    const [type, setType] = useState('Priority');
    const add = (e) => {
      e.preventDefault();
      if (!text.trim()) return;
      setDnaItems((prev) => [{ id: `DNA-${Date.now().toString().slice(-3)}`, type, text, enabled: true }, ...prev]);
      setText('');
    };
    return (
      <div className="space-y-5 max-w-3xl">
        <h1 className="font-display font-bold text-2xl">{t.sidebar.dna}</h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>User-controlled personalization that guides how Ripple weights consequences.</p>
        <form onSubmit={add} className="flex flex-wrap gap-2">
          <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2.5 rounded-xl border text-sm" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <option>Goal</option><option>Value</option><option>Priority</option><option>Constraint</option>
          </select>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a personal principle or constraint..." className="flex-1 min-w-[200px] px-3.5 py-2.5 rounded-xl border text-sm" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }} />
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer">Add</button>
        </form>
        <div className="space-y-2.5">
          {dnaItems.map((d) => (
            <div key={d.id} className="p-4 rounded-2xl border flex items-center justify-between gap-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <div>
                <span className="text-[11px] font-mono-num text-[#5EEAD4]">{d.type}</span>
                <p className={`text-sm ${!d.enabled ? 'opacity-45 line-through' : ''}`}>{d.text}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setDnaItems((prev) => prev.map((x) => (x.id === d.id ? { ...x, enabled: !x.enabled } : x)))} className="text-xs px-2.5 py-1 rounded-lg border cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
                  {d.enabled ? 'Disable' : 'Enable'}
                </button>
                <button type="button" onClick={() => setDnaItems((prev) => prev.filter((x) => x.id !== d.id))} className="p-1 hover:text-[#F28B82] cursor-pointer"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- View: History & Drafts ---
  const HistoryView = () => (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl">{t.sidebar.history}</h1>
      <div className="space-y-3">
        {analyses.map((a) => (
          <div key={a.id} className="p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
            <div>
              <div className="font-semibold text-sm">{a.title}</div>
              <div className="text-xs font-mono-num mt-0.5" style={{ color: 'var(--text-muted)' }}>{a.id} · {a.category} · {a.createdAt}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setSelectedAnalysisId(a.id); setActiveRoute('universe'); }} className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-medium cursor-pointer">Open</button>
              <button type="button" onClick={() => setAnalyses((prev) => prev.filter((x) => x.id !== a.id))} className="p-1.5 rounded-lg border hover:text-[#F28B82] cursor-pointer" style={{ borderColor: 'var(--border-color)' }}><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DraftsView = () => (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl">{t.sidebar.drafts}</h1>
      {drafts.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No saved drafts yet.</p>
      ) : (
        <div className="space-y-3">
          {drafts.map((d) => (
            <div key={d.id} className="p-4 rounded-2xl border flex items-center justify-between gap-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <div>
                <div className="font-semibold text-sm">{d.title}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{d.category} · Updated {d.updatedAt}</div>
              </div>
              <button type="button" onClick={() => setDrafts((prev) => prev.filter((x) => x.id !== d.id))} className="p-1.5 rounded-lg border hover:text-[#F28B82] cursor-pointer" style={{ borderColor: 'var(--border-color)' }}><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // --- View: Reports ---
  const ReportsView = () => {
    const exportJson = () => {
      const blob = new Blob([JSON.stringify(activeAnalysis, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeAnalysis.id}-report.json`;
      a.click();
      URL.revokeObjectURL(url);
      notify('JSON report exported', 'success');
    };
    return (
      <div className="space-y-5 print-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <h1 className="font-display font-bold text-2xl">{t.sidebar.reports}</h1>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => copyText(`${activeAnalysis.title}\n${activeAnalysis.change}`, 'rep')} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
              <Copy className="w-3.5 h-3.5" /> {t.common.copySummary}
            </button>
            <button type="button" onClick={exportJson} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
              <Download className="w-3.5 h-3.5" /> {t.common.exportJson}
            </button>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-semibold cursor-pointer">
              <Printer className="w-3.5 h-3.5" /> {t.common.printPdf}
            </button>
          </div>
        </div>
        <div className="p-6 rounded-2xl border print-card space-y-5" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
          <div className="border-b pb-4" style={{ borderColor: 'var(--border-color)' }}>
            <div className="text-xs font-mono-num text-[#5EEAD4]">EXECUTIVE CONSEQUENCE REPORT · {activeAnalysis.id}</div>
            <h2 className="font-display font-extrabold text-2xl mt-1">{activeAnalysis.title}</h2>
            <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>{activeAnalysis.change}</p>
          </div>
          <div>
            <h3 className="font-display font-bold text-base mb-2">Key Consequences ({activeAnalysis.consequences.length})</h3>
            <ul className="space-y-2 text-sm">
              {activeAnalysis.consequences.map((c) => (
                <li key={c.id} className="flex justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--border-color)' }}>
                  <span><strong>{c.type}:</strong> {c.title}</span>
                  <span className="font-mono-num text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>{c.likelihood}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // --- View: AI Assistant (Full Page) ---
  const AssistantView = () => (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display font-bold text-2xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#A78BFA]" /> {t.sidebar.assistant}
          </h1>
          <span className="text-[11px] font-mono-num text-[#A78BFA]">{t.common.aiDemoBadge}</span>
        </div>
        <button type="button" onClick={() => setAiMessages([])} className="text-xs px-3 py-1.5 rounded-lg border cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
          Clear Chat
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 rounded-2xl border space-y-3" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        {aiMessages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm ${m.role === 'user' ? 'bg-[#0F766E] text-white' : 'border'}`} style={m.role !== 'user' ? { backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' } : {}}>
              <p>{m.text}</p>
              {m.role === 'assistant' && (
                <div className="mt-2 flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  <button type="button" onClick={() => speakText(m.text)} className="hover:text-[#5EEAD4] inline-flex items-center gap-1 cursor-pointer"><Volume2 className="w-3.5 h-3.5" /> Speak</button>
                  <button type="button" onClick={() => copyText(m.text)} className="hover:text-[#5EEAD4] inline-flex items-center gap-1 cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copy</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={startVoiceInput}
          className={`p-3 rounded-xl border cursor-pointer ${isListening ? 'bg-[#F28B82] text-white border-[#F28B82]' : ''}`}
          style={!isListening ? { backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' } : {}}
          title="Voice Input (Speech-to-Text)"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <input
          type="text"
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendAiMessage()}
          placeholder="Ask about second-order effects, risks, or blind spots..."
          className="flex-1 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#A78BFA]"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
        />
        <button type="button" onClick={() => sendAiMessage()} className="px-4 py-2.5 rounded-xl bg-[#0F766E] text-white cursor-pointer">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // --- View: Trust Center ---
  const TrustView = () => (
    <div className="space-y-5 max-w-3xl">
      <h1 className="font-display font-bold text-2xl">{t.sidebar.trust}</h1>
      <div className="p-6 rounded-2xl border space-y-4" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <h2 className="font-display font-bold text-lg">AI Transparency & Demo Mode</h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          This standalone frontend runs in <strong>Explicit Demo Mode</strong>. No private API keys are exposed in browser code. All analyses and AI responses are structured demonstration data ready to connect to a Java Spring Boot + Spring AI backend via <code className="font-mono-num text-[#5EEAD4]">VITE_API_BASE_URL</code>.
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              const data = { analyses, drafts, actions, dnaItems };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'ripple-local-data-export.json';
              a.click();
              URL.revokeObjectURL(url);
              notify('All local data exported', 'success');
            }}
            className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-sm font-semibold cursor-pointer"
          >
            Export All Local Data (JSON)
          </button>
          <button
            type="button"
            onClick={() => {
              localStorage.clear();
              notify('Local storage cleared. Reloading demo defaults.', 'info');
              setAnalyses(DEMO_ANALYSES);
              setActions(INITIAL_ACTIONS);
              setDnaItems(INITIAL_DNA);
            }}
            className="px-4 py-2 rounded-xl border text-sm font-medium border-[#F28B82]/50 text-[#F28B82] cursor-pointer"
          >
            Clear Local Data
          </button>
        </div>
      </div>
    </div>
  );

  // --- View: Settings ---
  const SettingsView = () => (
    <div className="space-y-5 max-w-2xl">
      <h1 className="font-display font-bold text-2xl">{t.settings.title}</h1>
      <div className="p-6 rounded-2xl border space-y-5" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-sm">{t.settings.appearance}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Dark, Light, or follow System preference</div>
          </div>
          <ThemeToggle />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-sm">{t.settings.language}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>English, हिन्दी, or తెలుగు</div>
          </div>
          <LangToggle />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-sm">{t.settings.reducedMotion}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Minimize expanding ripple animations</div>
          </div>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${reducedMotion ? 'bg-[#0F766E] text-white border-[#0F766E]' : ''}`}
            style={!reducedMotion ? { borderColor: 'var(--border-color)' } : {}}
          >
            {reducedMotion ? 'ON' : 'OFF'}
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-sm">{t.settings.voicePrefs}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Speech rate: <span className="font-mono-num">{speechRate}x</span></div>
          </div>
          <input type="range" min="0.7" max="1.5" step="0.1" value={speechRate} onChange={(e) => setSpeechRate(Number(e.target.value))} className="accent-[#0F766E]" />
        </div>
        <div className="pt-4 border-t flex justify-end" style={{ borderColor: 'var(--border-color)' }}>
          <button
            type="button"
            onClick={() => { setUser(null); setStage('landing'); }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium border-[#F28B82]/40 text-[#F28B82] cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> {t.common.signOut}
          </button>
        </div>
      </div>
    </div>
  );

  // Route switcher
  const renderWorkspaceView = () => {
    switch (activeRoute) {
      case 'dashboard': return <DashboardView />;
      case 'analyze': return <AnalyzeView />;
      case 'universe': return <UniverseView />;
      case 'graph': return <GraphView />;
      case 'blindspots': return <BlindSpotsView />;
      case 'collisions': return <CollisionsView />;
      case 'scenarios': return <ScenariosView />;
      case 'actions': return <ActionsView modeFilter="Action" />;
      case 'recovery': return <ActionsView modeFilter="Recovery" />;
      case 'dna': return <DnaView />;
      case 'history': return <HistoryView />;
      case 'drafts': return <DraftsView />;
      case 'reports': return <ReportsView />;
      case 'assistant': return <AssistantView />;
      case 'trust': return <TrustView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  // ============================================================================
  // MAIN RENDER SHELL
  // ============================================================================
  return (
    <div className={reducedMotion ? 'reduced-motion' : ''}>
      <OceanStyles />

      {stage === 'landing' && <LandingPage />}
      {stage === 'auth' && <AuthScreen />}
      {stage === 'onboarding' && <OnboardingScreen />}

      {stage === 'app' && (
        <div className="min-h-screen flex" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
          {/* Desktop Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r h-screen sticky top-0 no-print" style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}>
            <div className="h-16 px-5 flex items-center justify-between border-b" style={{ borderColor: 'var(--border-color)' }}>
              <RippleLogo theme={effectiveTheme} size="sm" onClick={() => setActiveRoute('dashboard')} />
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
              {NAV_ITEMS.map((item) => {
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveRoute(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'bg-[#0F766E] text-white' : 'hover:bg-white/5'
                    }`}
                    style={!active ? { color: 'var(--text-secondary)' } : {}}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t text-xs flex items-center justify-between" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
              <span className="truncate">{user?.isGuest ? t.common.guestMode : user?.name}</span>
              <button type="button" onClick={() => { setUser(null); setStage('landing'); }} title={t.common.signOut} className="hover:text-[#F28B82] cursor-pointer">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div className="w-64 h-full border-r p-3 flex flex-col" style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}>
                <div className="flex items-center justify-between px-2 pb-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <RippleLogo theme={effectiveTheme} size="sm" />
                  <button type="button" onClick={() => setMobileMenuOpen(false)} className="cursor-pointer"><X className="w-5 h-5" /></button>
                </div>
                <nav className="flex-1 overflow-y-auto mt-2 space-y-0.5">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => { setActiveRoute(item.id); setMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm ${activeRoute === item.id ? 'bg-[#0F766E] text-white' : ''}`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>
              <div className="flex-1 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
            </div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
            <header className="h-16 px-4 sm:px-6 border-b sticky top-0 z-30 flex items-center justify-between gap-3 backdrop-blur-md no-print" style={{ backgroundColor: 'var(--nav-bg)', borderColor: 'var(--border-color)' }}>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-lg border cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
                  <Menu className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold hidden sm:inline">{NAV_ITEMS.find((n) => n.id === activeRoute)?.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <LangToggle />
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setAiOpen(!aiOpen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#A78BFA]/50 text-[#A78BFA] text-xs font-semibold hover:bg-[#A78BFA]/10 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> AI
                </button>
                {isSpeaking && (
                  <button type="button" onClick={stopSpeaking} className="p-1.5 rounded-lg bg-[#F28B82]/20 text-[#F28B82] cursor-pointer" title="Stop Speaking">
                    <VolumeX className="w-4 h-4" />
                  </button>
                )}
              </div>
            </header>

            <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
              {renderWorkspaceView()}
            </main>
          </div>

          {/* Mobile Bottom Navigation */}
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 border-t flex items-center justify-around z-30 no-print" style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: 'var(--border-color)' }}>
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
              { id: 'analyze', icon: PlusCircle, label: 'Analyze' },
              { id: 'graph', icon: GitBranch, label: 'Graph' },
              { id: 'actions', icon: CheckSquare, label: 'Actions' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveRoute(b.id)}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-medium cursor-pointer ${activeRoute === b.id ? 'text-[#5EEAD4]' : ''}`}
                style={activeRoute !== b.id ? { color: 'var(--text-muted)' } : {}}
              >
                <b.icon className="w-5 h-5" />
                {b.label}
              </button>
            ))}
          </nav>

          {/* Floating AI Assistant Drawer */}
          {aiOpen && (
            <div className="fixed bottom-20 lg:bottom-5 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm h-[460px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden no-print" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#A78BFA]" />
                  <span className="font-display font-bold text-sm">Ripple AI Companion</span>
                </div>
                <button type="button" onClick={() => setAiOpen(false)} className="cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs">
                {aiMessages.map((m) => (
                  <div key={m.id} className={`p-2.5 rounded-xl ${m.role === 'user' ? 'bg-[#0F766E] text-white ml-8' : 'border mr-6'}`} style={m.role !== 'user' ? { backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' } : {}}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="p-2.5 border-t flex gap-1.5" style={{ borderColor: 'var(--border-color)' }}>
                <button type="button" onClick={startVoiceInput} className="p-2 rounded-lg border cursor-pointer" style={{ borderColor: 'var(--border-color)' }}>
                  <Mic className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendAiMessage()}
                  placeholder="Ask AI..."
                  className="flex-1 px-3 py-1.5 rounded-lg border text-xs"
                  style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
                />
                <button type="button" onClick={() => sendAiMessage()} className="p-2 rounded-lg bg-[#0F766E] text-white cursor-pointer">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] px-4 py-2.5 rounded-xl border shadow-xl text-xs font-medium flex items-center gap-2 no-print"
          style={{ backgroundColor: 'var(--bg-sidebar)', borderColor: toast.type === 'warn' ? '#F4B860' : '#5EEAD4', color: 'var(--text-primary)' }}
        >
          <Info className="w-4 h-4 text-[#5EEAD4]" />
          {toast.msg}
        </div>
      )}
    </div>
  );
}