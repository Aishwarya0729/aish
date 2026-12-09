import { type TouchEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  Heart,
  Instagram,
  Layers,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Music,
  Phone,
  Sparkles,
  Trophy,
  User,
  UtensilsCrossed,
  Cpu,
  Wrench,
  X,
} from 'lucide-react';
import { RevealLayer } from './components/RevealLayer';
import { builtWebsites, instagramHandles, RESUME_DATA } from './data/resume';

const SPOTLIGHT_R = 260;

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'My Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const INTEREST_ICONS = [Cpu, Music, Sparkles, UtensilsCrossed];

export default function App() {
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState<'instagram' | 'websites' | null>(null);
  const [selectedWebsiteIdx, setSelectedWebsiteIdx] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [mobileSkillTab, setMobileSkillTab] = useState<'skills' | 'tools' | 'credentials'>('skills');

  const openModal = (modal: 'instagram' | 'websites') => {
    if (modal === 'websites') {
      const targetSite = builtWebsites[selectedWebsiteIdx] ?? builtWebsites[0];
      setIframeLoading(Boolean(targetSite?.embeddable));
    }
    setActiveModal(modal);
  };

  // Mouse + smooth RAF spotlight tracking
  useEffect(() => {
    const updatePointer = (clientX: number, clientY: number) => {
      mouse.current = { x: clientX, y: clientY };
      if (smooth.current.x === -999 && smooth.current.y === -999) {
        smooth.current = { x: clientX, y: clientY };
        setCursorPos({ x: clientX, y: clientY });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animate = () => {
      if (mouse.current.x !== -999 && mouse.current.y !== -999) {
        smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
        smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;

        const dx = Math.abs(mouse.current.x - smooth.current.x);
        const dy = Math.abs(mouse.current.y - smooth.current.y);
        if (dx > 0.05 || dy > 0.05) {
          setCursorPos({ x: smooth.current.x, y: smooth.current.y });
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Adaptive navbar scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = Math.max(window.innerHeight * 0.72, 320);
      setIsScrolled(window.scrollY > heroThreshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Lock background scroll & support Escape key when modal is open
  useEffect(() => {
    if (!activeModal) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal]);

  const handleHeroTouch = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    mouse.current = { x: touch.clientX, y: touch.clientY };
    if (smooth.current.x === -999 && smooth.current.y === -999) {
      smooth.current = { x: touch.clientX, y: touch.clientY };
      setCursorPos({ x: touch.clientX, y: touch.clientY });
    }
  };

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FFFDFD] text-zinc-900 tracking-[-0.02em] overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Adaptive Glassmorphic Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5 transition-all duration-300">
        {/* Left: SVG Logo + Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-white/85 backdrop-blur-lg border border-pink-200/80 shadow-sm text-zinc-900'
              : 'text-white hover:opacity-90'
          }`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 256 256"
            fill={isScrolled ? '#DB2777' : '#ffffff'}
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="transition-colors duration-300"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-base sm:text-lg font-semibold tracking-tight">
            Aishwarya<span className={isScrolled ? 'text-pink-600' : 'text-pink-200'}>.co</span>
          </span>
        </a>

        {/* Center Pill (Desktop) */}
        <div
          className={`hidden md:flex absolute left-1/2 -translate-x-1/2 rounded-full px-2 py-2 items-center gap-1 transition-all duration-300 ${
            isScrolled
              ? 'bg-white/85 backdrop-blur-lg border border-pink-200/80 text-zinc-900 shadow-sm'
              : 'bg-white/20 backdrop-blur-md border border-white/30 text-white'
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isScrolled
                  ? 'text-zinc-700 hover:text-pink-700 hover:bg-pink-50'
                  : 'text-white/90 hover:text-white hover:bg-white/15'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right (Desktop CTA) */}
        <button
          type="button"
          onClick={() => scrollToSection('#contact')}
          className={`hidden md:block text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-md shadow-pink-500/25 hover:from-pink-700 hover:to-rose-600'
              : 'bg-white text-zinc-900 hover:bg-pink-50 shadow-sm'
          }`}
        >
          Let&apos;s talk
        </button>

        {/* Right (Mobile Hamburger) */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`md:hidden p-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'text-zinc-900 bg-white/85 backdrop-blur-lg border border-pink-200/80 shadow-sm hover:bg-pink-50'
              : 'text-white bg-white/15 backdrop-blur-md border border-white/25 hover:bg-white/25'
          }`}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Dropdown Menu (Sleek White & Blush-Pink Frosted Drawer) */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[74px] left-4 right-4 bg-white/95 backdrop-blur-xl border border-pink-200/80 rounded-2xl p-4 shadow-2xl shadow-pink-500/15 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="px-4 py-3 rounded-xl text-base font-medium text-zinc-800 hover:text-pink-700 hover:bg-pink-50 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="mt-2 w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-md shadow-pink-500/25 hover:from-pink-700 hover:to-rose-600 transition-all"
            >
              Let&apos;s Talk
            </button>
          </div>
        )}
      </nav>

      {/* Full-Screen Hero Section */}
      <section
        id="top"
        onTouchStart={handleHeroTouch}
        onTouchMove={handleHeroTouch}
        className="relative w-full overflow-hidden h-screen bg-black touch-pan-y"
        style={{ height: '100dvh' }}
      >
        {/* 1. Base Image (z-10) */}
        <div
          className="absolute inset-0 z-10 bg-[center_18%] sm:bg-center bg-cover bg-no-repeat hero-zoom"
          style={{ backgroundImage: "url('./images/base_image1.jpeg')" }}
        />

        {/* 2. Reveal Layer (z-30) */}
        <RevealLayer
          image="./images/reveal_image1.jpeg"
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
          radius={SPOTLIGHT_R}
        />

        {/* 2b. Subtle Dark-Rose Gradient Scrim for Mobile & White-Blazer Legibility (z-40) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-40 pointer-events-none bg-gradient-to-t from-black/80 via-black/35 to-black/20 sm:from-black/50 sm:via-transparent sm:to-transparent"
        />

        {/* 3. Hero Heading (z-50) */}
        <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-start text-left pointer-events-none left-5 right-5 sm:left-[48px] sm:right-auto lg:left-[80px] z-50">
          <h1 className="text-white leading-[0.95] drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)]">
            <span
              className="block font-playfair italic font-normal text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl hero-anim hero-reveal"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              I&apos;m
            </span>
            <span
              className="block font-normal text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl -mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              {RESUME_DATA.firstNameUpper}
            </span>
          </h1>
          <p
            className="font-playfair italic text-pink-50 text-base sm:text-lg md:text-xl mt-3 sm:mt-4 hero-anim hero-reveal drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
            style={{ letterSpacing: '-0.02em', animationDelay: '0.58s' }}
          >
            {RESUME_DATA.title}
          </p>
        </div>

        {/* 4. Bottom-Left Paragraph (z-50) */}
        <div
          className="hidden sm:block absolute bottom-12 lg:bottom-14 max-w-[270px] sm:left-[48px] lg:left-[100px] hero-anim hero-fade z-50 pointer-events-none"
          style={{ animationDelay: '0.7s' }}
        >
          <p className="text-sm text-white/90 leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]">
            {RESUME_DATA.heroLeftCopy}
          </p>
        </div>

        {/* 5. Bottom-Right Block (z-50) */}
        <div
          className="absolute bottom-8 sm:bottom-14 lg:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[270px] flex flex-col items-start gap-3 sm:gap-5 hero-anim hero-fade z-50 pointer-events-none"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-sm text-white/90 leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)]">
            {RESUME_DATA.heroRightCopy}
          </p>
        </div>
      </section>

      {/* Main Portfolio Content — Crisp White (#FFFDFD) alternating with Soft Blush (#FFF5F8) */}
      <main className="relative z-20">
        {/* Toast Feedback for Copy-to-Clipboard */}
        {copiedField && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-[110] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-zinc-900 text-white text-xs sm:text-sm font-medium shadow-xl shadow-pink-500/20 border border-pink-400/40"
          >
            <Check className="w-4 h-4 text-pink-400" />
            <span>Copied {copiedField} to clipboard</span>
          </div>
        )}

        {/* 1. About & Personal Strengths (#about) — Warm Crisp White */}
        <section
          id="about"
          className="relative overflow-hidden bg-[#FFFDFD] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-100"
        >
          <div
            aria-hidden="true"
            className="absolute -top-20 right-0 w-80 h-80 rounded-full blur-3xl bg-pink-500/10 pointer-events-none"
          />

          <div className="max-w-6xl mx-auto relative">
            {/* Quick-Jump CTA Button Right Above About Me */}
            <div className="flex justify-center mb-8 sm:mb-12">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-pink-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Explore Client Work</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5 mb-6 sm:mb-12">
              <div>
                <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                  <User className="w-3.5 h-3.5" />
                  01 / Profile Overview
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                  <span className="font-playfair italic font-normal text-pink-600">About</span> Me
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-pink-50 border border-pink-200/80 text-xs sm:text-sm text-pink-800 w-fit">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-600 shrink-0" />
                <span>{RESUME_DATA.location}</span>
              </div>
            </div>

            {/* Mobile & Tablet Unified Compact Bento Card (< lg) */}
            <div className="lg:hidden rounded-2xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">
                  {RESUME_DATA.name}
                </h3>
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white">
                  {RESUME_DATA.title}
                </span>
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed">{RESUME_DATA.summary}</p>

              <div className="grid grid-cols-3 gap-2 py-3 border-y border-pink-100 text-center">
                <div>
                  <p className="text-xl font-bold text-pink-600">35+</p>
                  <p className="text-[11px] text-zinc-600">AI Tools</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-zinc-900">8.19</p>
                  <p className="text-[11px] text-zinc-600">BCA CGPA</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-rose-500">2025</p>
                  <p className="text-[11px] text-zinc-600">3 Certs</p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-pink-700 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Personal Skills &amp; Strengths
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {RESUME_DATA.personalStrengths.map((strength) => (
                    <span
                      key={strength}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-50 text-pink-800 border border-pink-200 text-xs font-medium"
                    >
                      <Check className="w-3 h-3 text-pink-600 shrink-0" />
                      <span>{strength}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-pink-700 mb-2 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" />
                  Interests
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {RESUME_DATA.interests.map((interest, idx) => {
                    const IconComponent = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                    return (
                      <span
                        key={interest}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF5F8] border border-pink-200/70 text-xs font-medium text-zinc-800"
                      >
                        <IconComponent className="w-3 h-3 text-pink-600 shrink-0" />
                        <span>{interest}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Desktop Two-Column Bento Layout (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6">
              {/* Left Column: Summary Card + Soft Pink Highlight Quote */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <h3 className="text-2xl font-semibold text-zinc-900">{RESUME_DATA.name}</h3>
                    <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-sm shadow-pink-500/20">
                      {RESUME_DATA.title}
                    </span>
                  </div>

                  <p className="text-base text-zinc-600 leading-relaxed">{RESUME_DATA.summary}</p>

                  {/* Soft Pink Highlight Quote */}
                  <blockquote className="mt-6 rounded-2xl bg-pink-50/80 border border-pink-200/70 p-4 sm:p-5">
                    <p className="font-playfair italic text-base sm:text-lg text-pink-800 leading-relaxed">
                      &ldquo;Combining data-driven Meta &amp; Google Ads, high-converting WordPress
                      &amp; Shopify builds, and 35+ AI workflows to accelerate brand growth.&rdquo;
                    </p>
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-pink-100 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-pink-600">35+</p>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">AI Tools</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-zinc-900">8.19</p>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">BCA CGPA</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-rose-500">2025</p>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">3 Certifications</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Personal Strengths & Interests */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900">
                      Personal Skills &amp; Strengths
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {RESUME_DATA.personalStrengths.map((strength) => (
                      <span
                        key={strength}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-pink-50 text-pink-800 border border-pink-200 text-sm font-medium"
                      >
                        <Check className="w-3.5 h-3.5 text-pink-600 shrink-0" />
                        <span>{strength}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-7 flex-1">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                      <Heart className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900">Interests</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {RESUME_DATA.interests.map((interest, idx) => {
                      const IconComponent = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                      return (
                        <div
                          key={interest}
                          className="flex items-center gap-3 px-3.5 py-3 rounded-2xl bg-[#FFF5F8] border border-pink-200/60 text-sm font-medium text-zinc-800"
                        >
                          <IconComponent className="w-4 h-4 text-pink-600 shrink-0" />
                          <span>{interest}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Work Experience (#experience) — Soft Blush Tint */}
        <section
          id="experience"
          className="relative overflow-hidden bg-[#FFF5F8] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-200/60"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full blur-3xl bg-pink-500/15 pointer-events-none"
          />

          <div className="max-w-6xl mx-auto relative">
            <div className="mb-6 sm:mb-12">
              <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                <Briefcase className="w-3.5 h-3.5" />
                02 / Career History
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                <span className="font-playfair italic font-normal text-pink-600">Work</span>{' '}
                Experience
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {RESUME_DATA.experience.map((exp) => (
                <article
                  key={`${exp.company}-${exp.duration}`}
                  className="rounded-2xl sm:rounded-3xl bg-white border border-pink-200/70 border-l-4 border-l-pink-600 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-4 sm:p-6 lg:p-10"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-pink-100">
                    <div>
                      <h3 className="text-lg sm:text-2xl font-semibold text-zinc-900">
                        {exp.role}
                      </h3>
                      <div className="mt-1.5 sm:mt-2 inline-flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-xs sm:text-sm font-semibold text-pink-700">
                          {exp.company}, {exp.location}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-pink-500/20 w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <div className="mt-4 sm:mt-6">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-pink-700 mb-3 sm:mb-4">
                      Key Responsibilities &amp; Impact
                    </p>
                    <ul className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-4">
                      {exp.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl sm:rounded-2xl bg-[#FFFDFD] border border-pink-200/60 p-3 sm:p-5 text-xs sm:text-base text-zinc-700 leading-relaxed flex items-start gap-2.5 sm:gap-3"
                        >
                          <span className="mt-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. My Client Work (#projects) — Warm Crisp White */}
        <section
          id="projects"
          className="relative overflow-hidden bg-[#FFFDFD] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-100"
        >
          <div
            aria-hidden="true"
            className="absolute top-12 right-10 w-72 h-72 rounded-full blur-3xl bg-rose-400/15 pointer-events-none"
          />

          <div className="max-w-6xl mx-auto relative">
            <div className="mb-6 sm:mb-12">
              <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                <Layers className="w-3.5 h-3.5" />
                03 / PROVEN TRACK RECORD
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                <span className="font-playfair italic font-normal text-pink-600">My Client</span>{' '}
                Work
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {RESUME_DATA.projects.map((project, index) => {
                const isInteractive = Boolean(project.modalType);
                return (
                  <article
                    key={project.id}
                    role={isInteractive ? 'button' : undefined}
                    tabIndex={isInteractive ? 0 : undefined}
                    onClick={() => {
                      if (project.modalType) {
                        openModal(project.modalType);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (project.modalType && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        openModal(project.modalType);
                      }
                    }}
                    className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-4 sm:p-6 lg:p-7 flex flex-col justify-between ${
                      isInteractive
                        ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2'
                        : ''
                    }`}
                  >
                    {/* Soft Pink Top Gradient Accent Border */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-400"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 mt-1 mb-3 sm:mb-5">
                        <span className="text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-pink-700">
                          {project.category}
                        </span>
                        <span className="font-playfair italic text-lg sm:text-xl font-semibold text-pink-500">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-xl font-semibold text-zinc-900 leading-snug mb-2.5 sm:mb-4">
                        {project.title}
                      </h3>

                      {project.techStack && (
                        <div className="mb-3 sm:mb-4 rounded-xl sm:rounded-2xl bg-[#FFF5F8] border border-pink-200/70 p-3 sm:p-3.5 text-xs sm:text-sm text-zinc-700 space-y-1">
                          <p>
                            <span className="font-semibold text-pink-700">Backend:</span>{' '}
                            {project.techStack.backend}
                          </p>
                          <p>
                            <span className="font-semibold text-pink-700">Frontend:</span>{' '}
                            {project.techStack.frontend}
                          </p>
                          <p>
                            <span className="font-semibold text-pink-700">Database:</span>{' '}
                            {project.techStack.database}
                          </p>
                        </div>
                      )}

                      <ul className="space-y-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
                        {project.summary.map((line, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-pink-100 flex flex-col gap-3 sm:gap-4">
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 sm:py-1 rounded-full bg-pink-50 border border-pink-200/80 text-[11px] sm:text-xs font-medium text-pink-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.actionLabel && (
                        <div>
                          <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-pink-500/20 hover:from-pink-700 hover:to-rose-600 transition-all cursor-pointer">
                            {project.modalType === 'instagram' ? (
                              <Instagram className="w-4 h-4 shrink-0" />
                            ) : (
                              <Globe className="w-4 h-4 shrink-0" />
                            )}
                            <span>{project.actionLabel}</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Skills, Tools, Courses & Achievements (#skills) — Soft Blush Tint */}
        <section
          id="skills"
          className="relative overflow-hidden bg-[#FFF5F8] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-200/60"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-3xl bg-pink-500/15 pointer-events-none"
          />

          <div className="max-w-6xl mx-auto relative">
            <div className="mb-5 sm:mb-12">
              <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                <Wrench className="w-3.5 h-3.5" />
                04 / Capabilities &amp; Credentials
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                <span className="font-playfair italic font-normal text-pink-600">Skills &amp;</span>{' '}
                Credentials
              </h2>
            </div>

            {/* Mobile Category Switcher Pill Bar (< md) */}
            <div className="md:hidden mb-4">
              <div
                role="tablist"
                aria-label="Skills and credentials categories"
                className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white border border-pink-200/80 shadow-sm mb-4"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mobileSkillTab === 'skills'}
                  onClick={() => setMobileSkillTab('skills')}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all ${
                    mobileSkillTab === 'skills'
                      ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-sm'
                      : 'text-zinc-700 hover:bg-pink-50'
                  }`}
                >
                  Skills
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mobileSkillTab === 'tools'}
                  onClick={() => setMobileSkillTab('tools')}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all ${
                    mobileSkillTab === 'tools'
                      ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-sm'
                      : 'text-zinc-700 hover:bg-pink-50'
                  }`}
                >
                  Tools
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mobileSkillTab === 'credentials'}
                  onClick={() => setMobileSkillTab('credentials')}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-semibold transition-all truncate ${
                    mobileSkillTab === 'credentials'
                      ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-sm'
                      : 'text-zinc-700 hover:bg-pink-50'
                  }`}
                >
                  Courses &amp; Awards
                </button>
              </div>

              {mobileSkillTab === 'skills' && (
                <div className="rounded-2xl bg-white border border-pink-200/70 shadow-sm p-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2.5">
                      Digital Marketing Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skills.digitalMarketing.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-pink-50 text-pink-800 border border-pink-200 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-pink-100">
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2.5 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-pink-600" />
                      Programming &amp; Web Technologies
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skills.programmingAndWeb.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-pink-50 text-pink-800 border border-pink-200 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {mobileSkillTab === 'tools' && (
                <div className="rounded-2xl bg-white border border-pink-200/70 shadow-sm p-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-pink-600" />
                      Tools &amp; AI Platforms
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-[11px] font-semibold">
                      35+ AI Tools
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RESUME_DATA.skills.tools.map((tool) => {
                      const isAITools = tool === '35+ AI Tools';
                      return (
                        <span
                          key={tool}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                            isAITools
                              ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white'
                              : 'bg-pink-50 text-pink-800 border border-pink-200'
                          }`}
                        >
                          {tool}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {mobileSkillTab === 'credentials' && (
                <div className="rounded-2xl bg-white border border-pink-200/70 shadow-sm p-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2.5 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-pink-600" />
                      Courses Completed (2025)
                    </h3>
                    <ul className="space-y-2">
                      {RESUME_DATA.skills.courses.map((course) => (
                        <li
                          key={course}
                          className="rounded-xl bg-[#FFFDFD] border border-pink-200/70 p-2.5 text-xs text-zinc-700 flex items-start gap-2"
                        >
                          <Award className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-pink-100">
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2.5 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-pink-600" />
                      Achievements
                    </h3>
                    <ul className="space-y-2">
                      {RESUME_DATA.skills.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="rounded-xl bg-[#FFFDFD] border border-pink-200/70 p-2.5 text-xs text-zinc-700 flex items-start gap-2"
                        >
                          <Trophy className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Desktop & Tablet Full Grid (md+) */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-12 gap-6">
              {/* Digital Marketing Skills */}
              <div className="md:col-span-2 lg:col-span-7 rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-zinc-900 mb-5">
                  Digital Marketing Skills
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {RESUME_DATA.skills.digitalMarketing.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-full bg-pink-50 text-pink-800 border border-pink-200 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-colors text-xs sm:text-sm font-medium cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Programming & Tools */}
              <div className="md:col-span-2 lg:col-span-5 flex flex-col gap-6">
                <div className="rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 mb-4">
                    <Code2 className="w-4 h-4 text-pink-600" />
                    <h3 className="text-lg font-semibold text-zinc-900">
                      Programming &amp; Web Technologies
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RESUME_DATA.skills.programmingAndWeb.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full bg-pink-50 text-pink-800 border border-pink-200 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-colors text-xs sm:text-sm font-medium cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="w-4 h-4 text-pink-600" />
                      <h3 className="text-lg font-semibold text-zinc-900">Tools</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs font-semibold shadow-sm shadow-pink-500/20">
                      35+ AI Tools
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RESUME_DATA.skills.tools.map((tool) => {
                      const isAITools = tool === '35+ AI Tools';
                      return (
                        <span
                          key={tool}
                          className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-default ${
                            isAITools
                              ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-sm shadow-pink-500/25'
                              : 'bg-pink-50 text-pink-800 border border-pink-200 hover:bg-pink-600 hover:text-white hover:border-pink-600'
                          }`}
                        >
                          {tool}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Courses Completed (2025) */}
              <div className="lg:col-span-5 rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900">Courses Completed (2025)</h3>
                </div>
                <ul className="space-y-3.5">
                  {RESUME_DATA.skills.courses.map((course) => (
                    <li
                      key={course}
                      className="rounded-2xl bg-[#FFFDFD] border border-pink-200/70 p-4 text-base text-zinc-700 flex items-start gap-3"
                    >
                      <Award className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900">Achievements</h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {RESUME_DATA.skills.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="rounded-2xl bg-[#FFFDFD] border border-pink-200/70 p-4 text-base text-zinc-700 leading-relaxed flex items-start gap-3"
                    >
                      <Trophy className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Academic Journey (#education) — Warm Crisp White */}
        <section
          id="education"
          className="relative overflow-hidden bg-[#FFFDFD] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-100"
        >
          <div className="max-w-6xl mx-auto relative">
            <div className="mb-6 sm:mb-12">
              <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                <GraduationCap className="w-3.5 h-3.5" />
                05 / Education Timeline
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                <span className="font-playfair italic font-normal text-pink-600">Academic</span>{' '}
                Journey
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {RESUME_DATA.education.map((edu, index) => (
                <article
                  key={edu.degree}
                  className="rounded-2xl sm:rounded-3xl bg-white border border-pink-200/70 shadow-[0_10px_40px_-15px_rgba(219,39,119,0.12)] hover:-translate-y-1 hover:border-pink-400 transition-all duration-300 p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-4 sm:gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                      <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-pink-700 bg-pink-50 border border-pink-200 px-2.5 sm:px-3 py-1 rounded-full">
                        {edu.period}
                      </span>
                      <span className="font-playfair italic text-base sm:text-lg font-semibold text-pink-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-xl font-semibold text-zinc-900 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-base text-zinc-600 mt-1.5 sm:mt-2 leading-relaxed">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-pink-100">
                    <span className="inline-flex items-center px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-pink-500/20">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact (#contact) — Soft Blush Tint */}
        <section
          id="contact"
          className="relative overflow-hidden bg-[#FFF5F8] scroll-mt-20 sm:scroll-mt-24 py-10 px-4 sm:py-20 sm:px-8 border-t border-pink-200/60"
        >
          <div className="max-w-6xl mx-auto relative">
            <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-pink-50 via-rose-50 to-white border border-pink-200 shadow-[0_16px_50px_-18px_rgba(219,39,119,0.18)] p-4 sm:p-8 lg:p-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-5 sm:mb-10">
                <div>
                  <span className="inline-flex items-center gap-2 bg-pink-100/80 text-pink-700 border border-pink-200 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4">
                    <Mail className="w-3.5 h-3.5" />
                    06 / Get In Touch
                  </span>
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
                    <span className="font-playfair italic font-normal text-pink-600">
                      Let&apos;s
                    </span>{' '}
                    Connect
                  </h2>
                </div>
                <p className="text-xs sm:text-base text-zinc-600 max-w-md leading-relaxed">
                  Open to Digital Marketing Specialist, Performance Marketing, SEO, and Growth
                  opportunities. Connect directly below.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
                {/* Phone */}
                <div className="rounded-xl sm:rounded-2xl bg-white border border-pink-200/80 p-3 sm:p-6 flex flex-col justify-between gap-3 sm:gap-5 shadow-sm hover:-translate-y-1 hover:border-pink-400 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone number', RESUME_DATA.contact.phoneDisplay)}
                        aria-label="Copy phone number"
                        className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-pink-50 text-[11px] sm:text-xs font-medium text-pink-700 hover:bg-pink-100 transition-colors"
                      >
                        {copiedField === 'phone number' ? (
                          <>
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-0.5 sm:mb-1">
                      Phone
                    </p>
                    <a
                      href={RESUME_DATA.contact.phoneHref}
                      className="text-xs sm:text-base font-semibold text-zinc-900 hover:text-pink-600 transition-colors break-all"
                    >
                      {RESUME_DATA.contact.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={RESUME_DATA.contact.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-[11px] sm:text-sm font-semibold hover:from-pink-700 hover:to-rose-600 transition-all"
                  >
                    <span>Call</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                </div>

                {/* Email */}
                <div className="rounded-xl sm:rounded-2xl bg-white border border-pink-200/80 p-3 sm:p-6 flex flex-col justify-between gap-3 sm:gap-5 shadow-sm hover:-translate-y-1 hover:border-pink-400 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                        <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', RESUME_DATA.contact.email)}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-pink-50 text-[11px] sm:text-xs font-medium text-pink-700 hover:bg-pink-100 transition-colors"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-0.5 sm:mb-1">
                      Email
                    </p>
                    <a
                      href={RESUME_DATA.contact.emailHref}
                      className="text-xs sm:text-base font-semibold text-zinc-900 hover:text-pink-600 transition-colors break-all"
                    >
                      {RESUME_DATA.contact.email}
                    </a>
                  </div>
                  <a
                    href={RESUME_DATA.contact.emailHref}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-[11px] sm:text-sm font-semibold hover:from-pink-700 hover:to-rose-600 transition-all"
                  >
                    <span>Email</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="rounded-xl sm:rounded-2xl bg-white border border-pink-200/80 p-3 sm:p-6 flex flex-col justify-between gap-3 sm:gap-5 shadow-sm hover:-translate-y-1 hover:border-pink-400 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                        <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('LinkedIn URL', RESUME_DATA.contact.linkedinUrl)}
                        aria-label="Copy LinkedIn URL"
                        className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-pink-50 text-[11px] sm:text-xs font-medium text-pink-700 hover:bg-pink-100 transition-colors"
                      >
                        {copiedField === 'LinkedIn URL' ? (
                          <>
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-0.5 sm:mb-1">
                      LinkedIn
                    </p>
                    <a
                      href={RESUME_DATA.contact.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] sm:text-sm font-semibold text-zinc-900 hover:text-pink-600 transition-colors break-all"
                    >
                      {RESUME_DATA.contact.linkedinLabel}
                    </a>
                  </div>
                  <a
                    href={RESUME_DATA.contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-[11px] sm:text-sm font-semibold hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all"
                  >
                    <span>Profile</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                </div>

                {/* Location */}
                <div className="rounded-xl sm:rounded-2xl bg-white border border-pink-200/80 p-3 sm:p-6 flex flex-col justify-between gap-3 sm:gap-5 shadow-sm hover:-translate-y-1 hover:border-pink-400 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('location', RESUME_DATA.contact.location)}
                        aria-label="Copy location"
                        className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-pink-50 text-[11px] sm:text-xs font-medium text-pink-700 hover:bg-pink-100 transition-colors"
                      >
                        {copiedField === 'location' ? (
                          <>
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-0.5 sm:mb-1">
                      Location
                    </p>
                    <p className="text-[11px] sm:text-sm font-semibold text-zinc-900 leading-snug sm:leading-relaxed">
                      {RESUME_DATA.contact.location}
                    </p>
                  </div>
                  <span className="w-full text-center px-2 py-2 sm:px-4 sm:py-2.5 rounded-full bg-pink-50/70 border border-pink-200/70 text-[11px] sm:text-sm font-medium text-pink-800">
                    Karnataka, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Client Work Popup Modal (Instagram Showcase & Smart Website Viewer) */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="client-work-modal-title"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-[120] bg-zinc-950/60 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-[94vw] sm:w-full ${
              activeModal === 'websites' ? 'max-w-5xl' : 'max-w-4xl'
            } max-h-[88vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-pink-200/80 shadow-2xl shadow-pink-500/20 p-4 sm:p-6 relative`}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-4 sm:pb-5 border-b border-pink-100">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-pink-600 to-rose-500 text-white flex items-center justify-center shadow-md shadow-pink-500/20 shrink-0">
                  {activeModal === 'instagram' ? (
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-pink-700 block truncate">
                    {activeModal === 'instagram'
                      ? 'Social Media Portfolio'
                      : 'Client Website Showcase'}
                  </span>
                  <h3
                    id="client-work-modal-title"
                    className="text-lg sm:text-2xl font-semibold text-zinc-900 truncate"
                  >
                    {activeModal === 'instagram'
                      ? 'Managed Instagram Pages'
                      : 'Websites Built & Delivered'}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-full bg-pink-50 border border-pink-200 text-zinc-700 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            {activeModal === 'instagram' ? (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {instagramHandles.map((item) => (
                  <div
                    key={item.handle}
                    className="rounded-2xl bg-[#FFFDFD] border border-pink-200/80 p-4 sm:p-5 flex flex-col justify-between gap-5 shadow-sm hover:border-pink-400 transition-colors"
                  >
                    <div>
                      {/* Verified-style Instagram Avatar Ring + Category Badge */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="p-[2.5px] rounded-full bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-400 shrink-0">
                          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-pink-600">
                            <Instagram className="w-5 h-5" />
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-pink-50 border border-pink-200 text-[11px] font-semibold text-pink-800 text-right">
                          {item.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mb-1">
                        <h4 className="text-base font-semibold text-zinc-900 leading-snug">
                          {item.brandName}
                        </h4>
                        <BadgeCheck className="w-4 h-4 text-pink-600 shrink-0" />
                      </div>

                      <p className="text-sm font-semibold text-pink-700 break-all mb-3">
                        {item.handle}
                      </p>

                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed rounded-xl bg-[#FFF5F8] border border-pink-100 p-3">
                        {item.highlights}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <a
                        href={item.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-pink-500/20 hover:from-pink-700 hover:to-rose-600 transition-all"
                      >
                        <Instagram className="w-4 h-4 shrink-0" />
                        <span>View Live Instagram Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.handle, item.handle)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-xs font-semibold hover:bg-pink-100 transition-colors"
                      >
                        {copiedField === item.handle ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Handle Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Handle</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              (() => {
                const selectedSite = builtWebsites[selectedWebsiteIdx] ?? builtWebsites[0];
                return (
                  <div className="mt-4 sm:mt-5 space-y-4">
                    {/* Top Switcher Tabs (Horizontally scrollable on narrow mobile, wrapped on sm+) */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                      {builtWebsites.map((site, idx) => {
                        const isActive = idx === selectedWebsiteIdx;
                        return (
                          <button
                            key={site.liveUrl}
                            type="button"
                            onClick={() => {
                              if (idx !== selectedWebsiteIdx) {
                                setSelectedWebsiteIdx(idx);
                                setIframeLoading(site.embeddable);
                              }
                            }}
                            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                              isActive
                                ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-md shadow-pink-500/20'
                                : 'bg-pink-50 text-pink-800 border border-pink-200 hover:bg-pink-100'
                            }`}
                          >
                            {site.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Website Details Strip */}
                    <div className="rounded-2xl bg-[#FFF5F8] border border-pink-200/70 p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4 className="text-base font-semibold text-zinc-900">
                            {selectedSite.name}
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full bg-white border border-pink-200 text-[11px] font-semibold text-pink-700">
                            {selectedSite.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                          {selectedSite.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {selectedSite.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-white border border-pink-200 text-[11px] font-medium text-pink-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Browser Frame Container */}
                    <div className="rounded-2xl border border-pink-200 overflow-hidden bg-white shadow-sm">
                      {/* Realistic Browser Top Header Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 bg-zinc-50 border-b border-pink-100">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-pink-200/70 text-xs text-zinc-700 truncate min-w-0 flex-1 sm:max-w-md">
                            <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span className="truncate font-medium">{selectedSite.liveUrl}</span>
                          </div>
                          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700 shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Live Production Site</span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                          <span className="inline-flex md:hidden items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Live Production Site</span>
                          </span>
                          <a
                            href={selectedSite.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs font-semibold shadow-sm shadow-pink-500/20 hover:from-pink-700 hover:to-rose-600 transition-all shrink-0"
                          >
                            <span>Launch Live Website</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Smart Preview Area: Live Iframe when embeddable, Executive Showcase Card otherwise */}
                      {selectedSite.embeddable ? (
                        <div className="relative w-full h-[55vh] sm:h-[64vh] bg-[#FFFDFD]">
                          {iframeLoading && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#FFFDFD]/90 backdrop-blur-sm">
                              <Loader2 className="w-7 h-7 text-pink-600 animate-spin" />
                              <p className="text-xs sm:text-sm font-medium text-zinc-600">
                                Loading {selectedSite.name}...
                              </p>
                            </div>
                          )}
                          <iframe
                            key={selectedSite.liveUrl}
                            src={selectedSite.liveUrl}
                            title={`${selectedSite.name} live preview`}
                            loading="eager"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            onLoad={() => setIframeLoading(false)}
                            className="w-full h-full border-0 bg-white"
                          />
                        </div>
                      ) : (
                        <div className="relative overflow-hidden bg-gradient-to-br from-[#FFF5F8] via-white to-pink-50/80 p-5 sm:p-8 md:p-10">
                          <div
                            aria-hidden="true"
                            className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl bg-pink-400/20 pointer-events-none"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full blur-3xl bg-rose-400/15 pointer-events-none"
                          />

                          <div className="relative max-w-2xl mx-auto rounded-2xl bg-white/95 backdrop-blur-sm border border-pink-200/80 shadow-[0_14px_45px_-18px_rgba(219,39,119,0.2)] p-5 sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100/80 border border-pink-200 text-xs font-semibold text-pink-700">
                                <Sparkles className="w-3.5 h-3.5" />
                                {selectedSite.category}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                                SSL Secured Production Build
                              </span>
                            </div>

                            <h5 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 mb-2">
                              {selectedSite.name}
                            </h5>
                            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
                              {selectedSite.description}
                            </p>

                            <div className="rounded-2xl bg-[#FFFDFD] border border-pink-100 p-4 sm:p-5 mb-6">
                              <p className="text-xs font-semibold uppercase tracking-wider text-pink-700 mb-3">
                                Key Deliverables &amp; UX / SEO Highlights
                              </p>
                              <ul className="space-y-2.5">
                                {selectedSite.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                              {selectedSite.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-xs font-semibold text-pink-800"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <div className="flex justify-center">
                              <a
                                href={selectedSite.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-sm font-semibold shadow-lg shadow-pink-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                              >
                                <span>Open Live Website in Full Screen</span>
                                <ArrowUpRight className="w-4 h-4 shrink-0" />
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-pink-200/70 bg-[#FFFDFD] px-5 sm:px-8 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 256 256"
              fill="#DB2777"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
            </svg>
            <span className="text-sm font-semibold text-zinc-900">
              Aishwarya<span className="text-pink-600">.co</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 text-center sm:text-right">
            © {new Date().getFullYear()} {RESUME_DATA.name} · {RESUME_DATA.brand}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
