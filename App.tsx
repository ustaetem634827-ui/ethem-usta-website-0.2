import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BAKERY_INFO,
  CRAFT_PILLARS,
  GALLERY_SPOTLIGHTS,
  TESTIMONIALS,
  type CraftPillar,
  type GallerySpotlight,
  type Testimonial,
} from './data/bakeryData';
import { FullMenuPage } from './components/FullMenuPage';
import { Header } from './components/Header';
import { MenuSection } from './components/MenuSection';
import { OrderDrawer } from './components/OrderDrawer';
import { ReservationForm } from './components/ReservationForm';

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({
    'lahmacun-klasik': 2,
    'icecek-bakir-ayran': 2,
  });
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [activeHeroSlide, setActiveHeroSlide] = useState<0 | 1>(0);
  const [guinnessModalOpen, setGuinnessModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'home' | 'full-menu'>('home');
  const [heroAnimKey, setHeroAnimKey] = useState(0);
  const [openCraftIds, setOpenCraftIds] = useState<Record<string, boolean>>({ '01': true });
  const [activeCraftModal, setActiveCraftModal] = useState<CraftPillar | null>(null);
  const [activeGalleryModal, setActiveGalleryModal] = useState<GallerySpotlight | null>(null);
  const [activeReviewModal, setActiveReviewModal] = useState<Testimonial | null>(null);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleCraft = (number: string) => {
    setOpenCraftIds((prev) => ({
      ...prev,
      [number]: !prev[number],
    }));
  };

  const openFullMenuPage = () => {
    setViewMode('full-menu');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToHomePage = () => {
    setViewMode('home');
    setHeroAnimKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const replayHeroEntrance = () => {
    if (activeHeroSlide !== 0) {
      scrollToHeroSlide(0);
    }
    setHeroAnimKey((k) => k + 1);
  };

  // Sync active slide indicator when user swipes horizontally
  const handleHeroScroll = () => {
    const track = heroTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth) === 1 ? 1 : 0;
    if (index !== activeHeroSlide) {
      setActiveHeroSlide(index);
    }
  };

  const scrollToHeroSlide = (index: 0 | 1) => {
    if (window.scrollY > 2) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const track = heroTrackRef.current;
    if (track) {
      track.scrollTo({
        left: index * track.clientWidth,
        behavior: 'smooth',
      });
    }
    setActiveHeroSlide(index);
  };

  // Close Guinness, Craft, Gallery, or Review modal on Escape
  useEffect(() => {
    if (!guinnessModalOpen && !activeCraftModal && !activeGalleryModal && !activeReviewModal) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGuinnessModalOpen(false);
        setActiveCraftModal(null);
        setActiveGalleryModal(null);
        setActiveReviewModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guinnessModalOpen, activeCraftModal, activeGalleryModal, activeReviewModal]);

  const handleAddItem = (id: string) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const topGalleryItems = GALLERY_SPOTLIGHTS.filter((g) => g.row === 'top');
  const bottomGalleryItems = GALLERY_SPOTLIGHTS.filter((g) => g.row === 'bottom');

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Cuma Mahallesi, 205. Sk. No:6/A, 09000 Efeler/Aydın'
  )}`;

  if (viewMode === 'full-menu') {
    return (
      <>
        <FullMenuPage
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onOpenOrder={() => setOrderDrawerOpen(true)}
          onBackHome={backToHomePage}
        />
        <OrderDrawer
          open={orderDrawerOpen}
          cart={cart}
          onClose={() => setOrderDrawerOpen(false)}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onOpenFullMenu={openFullMenuPage}
        />
      </>
    );
  }

  const heroContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: 0.03,
      },
    },
  };

  const heroItemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      y: 14,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        stiffness: 310,
        damping: 26,
        mass: 0.85,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#120E0B] text-[#F7F3EC] overflow-x-clip">
      <Header
        totalItems={totalItems}
        onOpenOrder={() => setOrderDrawerOpen(true)}
        onHomeClick={replayHeroEntrance}
      />

      <main className="flex-1">
        {/* Hero Section — Native iOS-style horizontal swipeable pages, static to hero */}
        <section
          id="ana-sayfa"
          aria-label="Karşılama Slaytları"
          className="relative w-full overflow-hidden border-b border-white/10"
        >
          <div
            ref={heroTrackRef}
            onScroll={handleHeroScroll}
            className="no-scrollbar flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x"
          >
            {/* Panel 1: Main Stone-Oven & Lahmacun Hero */}
            <div className="relative w-full shrink-0 snap-center snap-always min-h-[600px] md:min-h-[calc(100vh-8.125rem)] flex items-start overflow-hidden">
              <img
                src="/assets/hero-bg.png"
                alt="Taş fırın ve kırmızı-beyaz kareli masa örtülü ahşap masa üzerinde taze lahmacun"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#120B07]/45 md:bg-transparent md:bg-gradient-to-r md:from-[#120B07]/75 md:via-[#120B07]/30 md:to-transparent"
              />

              <div className="relative z-10 w-full px-5 md:pl-[6.5%] lg:pl-[7.5%] md:pr-8 pt-6 sm:pt-7 md:pt-8 pb-20 md:pb-24">
                <motion.div
                  key={heroAnimKey}
                  variants={heroContainerVariants}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  className="max-w-[780px] mx-auto md:mx-0 text-center md:text-left"
                >
                  {/* Red textured brush-stroke label */}
                  <motion.div
                    variants={heroItemVariants}
                    className="relative inline-block -rotate-[2.4deg] mb-3.5 md:mb-4"
                  >
                    <svg
                      viewBox="0 0 420 68"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -inset-x-4 -inset-y-1.5 w-[calc(100%+2rem)] h-[calc(100%+0.75rem)] pointer-events-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
                    >
                      <path
                        d="M18 14 C95 9, 240 6, 398 11 L414 14 L396 19 L418 24 L401 30 L416 37 L399 43 L412 50 L394 55 C280 59, 130 61, 24 57 L6 53 L20 46 L3 40 L19 33 L4 26 L21 20 Z"
                        fill="#B91C1C"
                      />
                      <path
                        d="M28 18 C140 13, 270 12, 386 16 L396 27 L389 48 C275 52, 145 53, 28 49 L19 34 Z"
                        fill="#CE2420"
                        opacity="0.72"
                      />
                    </svg>
                    <span className="relative z-10 inline-block px-4 py-1 font-display font-bold italic text-white text-[clamp(1.1rem,3.6vw,1.65rem)] leading-tight tracking-[-0.01em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
                      Mahallenizin Sıcak Fırını
                    </span>
                  </motion.div>

                  {/* Two-line main editorial italic serif headline */}
                  <motion.h1
                    variants={heroItemVariants}
                    className="font-display font-bold italic text-[#F6EFE2] text-[clamp(2.45rem,8.4vw,4.95rem)] leading-[1.04] tracking-[-0.015em] drop-shadow-[0_3px_14px_rgba(0,0,0,0.7)]"
                  >
                    <span className="block md:whitespace-nowrap">Aydın’ın Taze</span>
                    <span className="block md:whitespace-nowrap">Lahmacun ve Pidecisi</span>
                  </motion.h1>

                  {/* Hand-drawn upward-curving golden-yellow brush underline */}
                  <motion.div
                    variants={heroItemVariants}
                    className="mt-2 mb-4 md:mb-5 w-[clamp(230px,65vw,490px)] max-w-[90%] mx-auto md:mx-0 md:pl-[6%]"
                  >
                    <svg
                      viewBox="0 0 400 22"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="w-full h-3.5 md:h-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                    >
                      <path
                        d="M4 16 C110 6, 265 4, 394 12 C270 9, 115 11, 8 18 Z"
                        fill="#E8A21A"
                      />
                      <path
                        d="M14 15.5 C120 7, 260 5.5, 382 11.5"
                        stroke="#F2B42D"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>

                  {/* Three-line sans-serif supporting copy */}
                  <motion.p
                    variants={heroItemVariants}
                    className="font-sans font-normal text-[#F3EFEA] text-[1.12rem] sm:text-[1.2rem] md:text-[1.22rem] lg:text-[1.28rem] leading-[1.5] tracking-[0.005em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                  >
                    <span className="md:block">Günlük taze hamur, özenle seçilen </span>
                    <span className="md:block">malzemeler ve ustalıkla hazırlanan </span>
                    <span className="md:block">geleneksel lezzetler.</span>
                  </motion.p>

                  {/* Three action buttons + compact Google 5-star review under Konum Al */}
                  <motion.div
                    variants={heroItemVariants}
                    className="mt-6 md:mt-8 flex flex-col md:flex-row items-stretch md:items-start gap-2.5 md:gap-4 w-full max-w-[235px] md:max-w-none mx-auto md:mx-0"
                  >
                    <button
                      type="button"
                      onClick={openFullMenuPage}
                      className="cta-glow-red inline-flex items-center justify-center gap-2 md:gap-2.5 px-5 py-2.5 md:px-8 md:py-4 min-h-[44px] md:min-h-[54px] rounded-full bg-[#D92920] hover:bg-[#EA382E] text-white text-sm md:text-[17px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                    >
                      <UtensilsCrossed className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                      <span>Menüyü Gör</span>
                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderDrawerOpen(true)}
                      className="cta-glow-green inline-flex items-center justify-center gap-2 md:gap-2.5 px-5 py-2.5 md:px-7 md:py-4 min-h-[44px] md:min-h-[54px] rounded-full bg-[#1EA858] hover:bg-[#24BE65] text-white text-sm md:text-[17px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                    >
                      <MessageCircle className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp Sipariş</span>
                    </button>

                    <div className="flex flex-col items-center md:items-start gap-2 pt-0.5 md:pt-0">
                      <a
                        href="#iletisim"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 md:px-5 md:py-2.5 min-h-[36px] md:min-h-[42px] rounded-full bg-[#F7EFE2] hover:bg-white text-[#1A1410] text-xs md:text-sm font-semibold shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92920]"
                      >
                        <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D92920] shrink-0" aria-hidden="true" />
                        <span>Konum Al</span>
                      </a>

                      {/* 5-Star Google Review Badge */}
                      <a
                        href="#hakkimizda"
                        aria-label="Google Yorumları 4.9 yıldız, 640 ve üzeri yerel değerlendirme"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#120B07]/72 hover:bg-[#120B07]/88 backdrop-blur-md border border-white/15 shadow-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="w-3.5 h-3.5 shrink-0"
                        >
                          <path
                            fill="#4285F4"
                            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.545-5.17 3.545-8.97z"
                          />
                          <path
                            fill="#34A853"
                            d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96h-3.98v3.14C3.515 21.3 7.565 24 12.255 24z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.535 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62h-3.98C.575 8.24 0 10.06 0 12s.575 3.76 1.555 5.38l3.98-3.14z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0 7.565 0 3.515 2.7 1.555 6.62l3.98 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                          />
                        </svg>
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {[0, 1, 2, 3, 4].map((idx) => (
                            <Star
                              key={idx}
                              className="w-3 h-3 fill-[#FBBC05] text-[#FBBC05]"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-[#F7F3EC] tabular-nums">
                          <strong className="font-semibold text-white">4.9</strong> · 640+ Yorum
                        </span>
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Panel 2: Guinness World Record Video Hero */}
            <div className="relative w-full shrink-0 snap-center snap-always min-h-[600px] md:min-h-[calc(100vh-8.125rem)] flex items-start overflow-hidden">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/assets/guinness-poster.jpg"
                className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
              >
                <source src="/assets/guinness-lahmacun.mp4" type="video/mp4" />
              </video>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#120B07]/55 md:bg-gradient-to-r md:from-[#0F0906]/85 md:via-[#0F0906]/50 md:to-[#0F0906]/25"
              />

              <div className="relative z-10 w-full px-5 md:pl-[6.5%] lg:pl-[7.5%] md:pr-8 pt-10 sm:pt-12 md:pt-14 pb-20 md:pb-24">
                <div className="max-w-[820px] mx-auto md:mx-0 text-center md:text-left">
                  <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#F2B42D] mb-3.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    Aydın Efeler · Tarihi Buluşma
                  </p>

                  <h2 className="font-display font-bold italic text-[#FAF3E6] text-[clamp(2.55rem,8.8vw,5rem)] leading-[1.05] tracking-[-0.015em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] text-balance">
                    Guinness Dünya Rekoru Denememiz
                  </h2>

                  <div className="mt-2.5 mb-5 w-[clamp(220px,58vw,440px)] max-w-[86%] mx-auto md:mx-0">
                    <svg
                      viewBox="0 0 400 22"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="w-full h-3.5 md:h-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                    >
                      <path
                        d="M4 16 C110 6, 265 4, 394 12 C270 9, 115 11, 8 18 Z"
                        fill="#E8A21A"
                      />
                      <path
                        d="M14 15.5 C120 7, 260 5.5, 382 11.5"
                        stroke="#F2B42D"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="font-sans font-normal text-[#F3EFEA] text-[1.18rem] sm:text-[1.35rem] md:text-[1.5rem] leading-[1.45] max-w-2xl mx-auto md:mx-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    75 metrelik dünyanın en uzun lahmacununu Aydın’da açıyoruz!
                  </p>

                  <div className="mt-7 md:mt-9 flex justify-center md:justify-start">
                    <button
                      type="button"
                      onClick={() => setGuinnessModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 md:px-8 md:py-4 min-h-[48px] md:min-h-[54px] rounded-full bg-white hover:bg-[#F7EFE2] text-[#140D09] text-sm md:text-[17px] font-semibold shadow-[0_0_26px_rgba(255,255,255,0.32)] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                    >
                      <span>Daha Fazla Bilgi</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact iPhone-Style Bottom Pill Switcher & Swipe CTA */}
          <div className="pointer-events-none absolute bottom-5 inset-x-0 z-20 flex justify-center px-4">
            <div className="pointer-events-auto inline-flex items-center gap-2 p-1.5 rounded-full bg-[#140D09]/75 backdrop-blur-md border border-white/15 shadow-xl">
              <div className="flex items-center gap-1.5 pl-2 pr-1" aria-hidden="true">
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeHeroSlide === 0 ? 'w-5 bg-[#F2B42D]' : 'w-1.5 bg-white/40'
                  }`}
                />
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeHeroSlide === 1 ? 'w-5 bg-[#F2B42D]' : 'w-1.5 bg-white/40'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => scrollToHeroSlide(activeHeroSlide === 0 ? 1 : 0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full bg-white/10 hover:bg-white/20 text-[#F7F3EC] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
              >
                {activeHeroSlide === 0 ? (
                  <>
                    <span>75m Rekor Denememiz</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#F2B42D]" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <ChevronLeft className="w-3.5 h-3.5 text-[#F2B42D]" aria-hidden="true" />
                    <span>Taş Fırın Ana Sayfa</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Popular Menu Section */}
        <MenuSection
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onOpenOrder={() => setOrderDrawerOpen(true)}
          onOpenFullMenu={openFullMenuPage}
        />

        {/* Stone Oven Craft Bento Section */}
        <section id="tas-firin" className="py-20 bg-[#16110D] border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B057] mb-2">
                  Taş Fırın Zanaatı
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                  Lezzeti Belirleyen Dört Temel Fırın Kuralımız
                </h2>
              </div>
              <p className="text-sm text-[#D6CCC2] max-w-md leading-relaxed">
                Geleneksel fırın ustalığını aceleye getirmeden, her sabah aynı sıcaklık ve hamur
                dengesiyle sürdürüyoruz.
              </p>
            </div>

            <div className="space-y-4">
              {CRAFT_PILLARS.map((pillar) => {
                const isOpen = Boolean(openCraftIds[pillar.number]);
                return (
                  <article
                    key={pillar.number}
                    className="bg-[#1E1712] border border-white/10 hover:border-white/20 rounded-2xl p-4 sm:p-6 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 sm:gap-6">
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => toggleCraft(pillar.number)}
                          aria-expanded={isOpen}
                          className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5B057]"
                        >
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C8BEB2]">
                            <span className="font-semibold text-[#E5B057] tabular-nums">
                              {pillar.number}. {pillar.subtitle}
                            </span>
                            <span className="hidden sm:inline tabular-nums text-[#BFB4A8]">
                              · {pillar.metricLabel}: {pillar.metricValue}
                            </span>
                          </div>

                          <div className="mt-1.5 flex items-center justify-between gap-3">
                            <h3 className="font-display text-lg sm:text-2xl font-semibold text-white group-hover:text-[#F5C573] transition-colors leading-snug">
                              {pillar.title}
                            </h3>
                            <span
                              aria-hidden="true"
                              className="w-8 h-8 rounded-full bg-white/8 group-hover:bg-white/15 border border-white/12 flex items-center justify-center shrink-0 transition-colors"
                            >
                              <ChevronDown
                                className={`w-4 h-4 text-[#E5B057] transition-transform duration-200 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={
                                shouldReduceMotion ? false : { height: 0, opacity: 0 }
                              }
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={
                                shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
                              }
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="pt-3 text-sm sm:text-base text-[#D6CCC2] leading-relaxed">
                                {pillar.description}
                              </p>
                              <p className="sm:hidden mt-2 text-xs font-medium text-[#E5B057] tabular-nums">
                                {pillar.metricLabel}: {pillar.metricValue}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Right-side clickable photo */}
                      <button
                        type="button"
                        onClick={() => setActiveCraftModal(pillar)}
                        aria-label={`${pillar.title} fotoğrafını büyüt`}
                        className="group relative w-[96px] sm:w-[152px] md:w-[184px] aspect-[4/3] shrink-0 rounded-xl overflow-hidden border border-white/20 hover:border-[#F5C573] bg-[#120E0B] shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                      >
                        <img
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 select-none"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
                        >
                          <Expand className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 2-Row Opposite-Scrolling Placeholder Gallery ("Fırından Kareler") */}
            <div className="mt-10 bg-[#1E1712] border border-white/10 rounded-2xl py-7 sm:py-8 overflow-hidden">
              <div className="px-6 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B057]">
                    Fırından Kareler
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    Günlük Hazırlık ve Pişirim Anları
                  </h3>
                </div>
                <p className="text-xs text-[#BFB4A8]">
                  İncelemek istediğiniz karenin üzerine dokunun
                </p>
              </div>

              <div className="space-y-4">
                {/* Row 1: 3 Real Photos moving continuously Left -> Right */}
                <div className="relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#1E1712] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#1E1712] to-transparent"
                  />
                  <div
                    className={`marquee-track-ltr ${activeGalleryModal ? 'marquee-paused' : ''}`}
                  >
                    {[0, 1].map((dupIdx) => (
                      <div
                        key={`top-group-${dupIdx}`}
                        aria-hidden={dupIdx === 1}
                        className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5"
                      >
                        {topGalleryItems.map((item) => (
                          <button
                            key={`top-${dupIdx}-${item.id}`}
                            type="button"
                            onClick={() => setActiveGalleryModal(item)}
                            tabIndex={dupIdx === 1 ? -1 : undefined}
                            aria-label={`${item.title} fotoğrafını büyüt`}
                            className="group relative w-[250px] sm:w-[320px] md:w-[380px] aspect-[4/3] shrink-0 rounded-xl overflow-hidden border border-white/20 hover:border-[#F5C573] bg-[#120C09] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                          >
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 select-none"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
                            >
                              <Expand className="w-3.5 h-3.5" />
                            </span>
                            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                              <p className="font-display text-sm sm:text-base font-semibold text-white truncate">
                                {item.number}. {item.title}
                              </p>
                              <p className="text-[11px] text-[#E5B057] truncate mt-0.5">
                                {item.detail}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Row 2: 3 Real Photos moving continuously Right -> Left */}
                <div className="relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#1E1712] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#1E1712] to-transparent"
                  />
                  <div
                    className={`marquee-track-rtl ${activeGalleryModal ? 'marquee-paused' : ''}`}
                  >
                    {[0, 1].map((dupIdx) => (
                      <div
                        key={`bottom-group-${dupIdx}`}
                        aria-hidden={dupIdx === 1}
                        className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5"
                      >
                        {bottomGalleryItems.map((item) => (
                          <button
                            key={`bottom-${dupIdx}-${item.id}`}
                            type="button"
                            onClick={() => setActiveGalleryModal(item)}
                            tabIndex={dupIdx === 1 ? -1 : undefined}
                            aria-label={`${item.title} fotoğrafını büyüt`}
                            className="group relative w-[250px] sm:w-[320px] md:w-[380px] aspect-[4/3] shrink-0 rounded-xl overflow-hidden border border-white/20 hover:border-[#F5C573] bg-[#120C09] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                          >
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 select-none"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
                            >
                              <Expand className="w-3.5 h-3.5" />
                            </span>
                            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                              <p className="font-display text-sm sm:text-base font-semibold text-white truncate">
                                {item.number}. {item.title}
                              </p>
                              <p className="text-[11px] text-[#E5B057] truncate mt-0.5">
                                {item.detail}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Heritage & Local Proof Section */}
        <section id="hakkimizda" className="py-20 bg-[#120E0B] border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B057] mb-2">
                  2014’ten Beri Aydın Efeler’de
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                  Aynı Mahalle, Aynı Taş Fırın Geleneği
                </h2>
                <p className="mt-4 text-base text-[#D6CCC2] leading-relaxed">
                  Edhem Usta Anadolu Fırın, 2014 yılında Cuma Mahallesi’nde tek bir kubbe taş
                  fırınla kuruldu. Bugün hala her sabah hamuru elde yoğuruyor, müşterilerimizi açık
                  fırın tezgahının sıcaklığıyla ağırlıyoruz.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                  <div>
                    <p className="font-display text-2xl font-semibold text-white tabular-nums">
                      12.400+
                    </p>
                    <p className="text-xs text-[#C8BEB2] mt-1">Aylık porsiyon</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-white tabular-nums">
                      18 dk
                    </p>
                    <p className="text-xs text-[#C8BEB2] mt-1">Ortalama çıkış</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-white tabular-nums">
                      4.9 / 5
                    </p>
                    <p className="text-xs text-[#C8BEB2] mt-1">640+ yerel yorum</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-5">
                {TESTIMONIALS.map((review) => (
                  <article
                    key={review.id}
                    className="bg-[#1B1511] border border-white/12 rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-5">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BFB4A8]">
                          <span>{review.neighborhood}</span>
                          <span>Tercih: {review.dishOrdered}</span>
                        </div>
                        <p className="mt-3 text-base text-white leading-relaxed">
                          “{review.quote}”
                        </p>
                        <p className="mt-4 text-sm font-semibold text-[#F5C573]">
                          {review.name}{' '}
                          <span className="font-normal text-[#C8BEB2]">· {review.role}</span>
                        </p>
                      </div>

                      {review.image && (
                        <button
                          type="button"
                          onClick={() => setActiveReviewModal(review)}
                          aria-label={`${review.name} yorum fotoğrafını büyüt`}
                          className="group relative w-full sm:w-[164px] md:w-[176px] aspect-[10/9] sm:aspect-[9/10] shrink-0 rounded-xl overflow-hidden border border-white/20 hover:border-[#F5C573] bg-[#120E0B] shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                        >
                          <img
                            src={review.image}
                            alt={review.imageAlt ?? `${review.name} müşteri fotoğrafı`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 select-none"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact, Location & Reservation Section */}
        <section id="iletisim" className="py-20 bg-[#16110D]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5B057] mb-2">
                    Ziyaret & Sipariş Hattı
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                    Fırınımıza Bekleriz
                  </h2>
                  <p className="mt-3 text-base text-[#D6CCC2] leading-relaxed">
                    Cuma Mahallesi 205. Sokak üzerindeki salonumuzda sıcak servis alabilir veya Efeler
                    geneline hızlı paket sipariş verebilirsiniz.
                  </p>
                </div>

                <div className="bg-[#1B1511] border border-white/12 rounded-2xl p-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-[#E5B057] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#BFB4A8]">Adres</p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {BAKERY_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="w-5 h-5 text-[#E5B057] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#BFB4A8]">Çalışma Saatleri</p>
                      <p className="text-sm font-semibold text-white mt-0.5 tabular-nums">
                        {BAKERY_INFO.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-5 h-5 text-[#E5B057] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#BFB4A8]">Telefon Sipariş Hattı</p>
                      <a
                        href={BAKERY_INFO.phoneHref}
                        className="text-sm font-semibold text-white hover:text-[#E5B057] transition-colors mt-0.5 inline-block tabular-nums"
                      >
                        {BAKERY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#A6241B] hover:bg-[#8B1C14] text-white text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <MapPin className="w-4 h-4 text-[#F5C573]" aria-hidden="true" />
                      <span>Haritada Yol Tarifi Al</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setOrderDrawerOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                      <span>WhatsApp Sipariş Oluştur</span>
                    </button>
                  </div>
                </div>

                <div className="text-xs text-[#C8BEB2] leading-relaxed">
                  <span className="font-semibold text-white">Hızlı Paket Servis Bölgeleri:</span>{' '}
                  {BAKERY_INFO.neighborhoods.join(' · ')}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ReservationForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#0E0A08] text-[#C8BEB2] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <img
              src="/assets/aistudio/Elegant_golden_wheat_bakery_logo_eb921da3.png"
              alt={BAKERY_INFO.brand}
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
            <p className="text-xs text-[#9C9185] mt-2">{BAKERY_INFO.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#BFB4A8]">
            <a href="#ana-sayfa" className="hover:text-white transition-colors whitespace-nowrap">
              Ana Sayfa
            </a>
            <a href="#menu" className="hover:text-white transition-colors whitespace-nowrap">
              Menü
            </a>
            <a href="#tas-firin" className="hover:text-white transition-colors whitespace-nowrap">
              Taş Fırın
            </a>
            <a
              href="#hakkimizda"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Hakkımızda
            </a>
            <a href="#iletisim" className="hover:text-white transition-colors whitespace-nowrap">
              İletişim
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8D8277]">
            <span>© 2026 {BAKERY_INFO.brand}. Tüm hakları saklıdır.</span>
            <span>{BAKERY_INFO.hours}</span>
          </div>
        </div>
      </footer>

      {/* Guinness World Record Info Modal */}
      <AnimatePresence>
        {guinnessModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guinness-modal-title"
          >
            <div
              className="fixed inset-0"
              onClick={() => setGuinnessModalOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg rounded-3xl bg-[#18110D] border border-white/15 p-6 sm:p-8 text-[#F7F3EC] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 text-[#F2B42D]">
                  <Award className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    Guinness Rekor Denemesi
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setGuinnessModalOpen(false)}
                  aria-label="Bilgi penceresini kapat"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#F7F3EC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                id="guinness-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-bold italic text-white"
              >
                75 Metrelik Dünyanın En Uzun Lahmacunu
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#D6CCC2] leading-relaxed">
                Edhem Usta Anadolu Fırın ustaları olarak, Aydın Efeler’de özel inşa edilen modüler
                meşe odunlu taş fırın tünelimizde tek parça halinde 75 metre uzunluğunda lahmacun
                hazırlayıp pişiriyoruz.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-y border-white/10 text-sm">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#F2B42D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#BFB4A8]">Etkinlik Ölçeği</p>
                    <p className="font-semibold text-white tabular-nums mt-0.5">
                      75 Metre · 12 Usta
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F2B42D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#BFB4A8]">Buluşma Noktası</p>
                    <p className="font-semibold text-white mt-0.5">Efeler · Cuma Mahallesi</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#iletisim"
                  onClick={() => setGuinnessModalOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white hover:bg-[#F7EFE2] text-[#140D09] text-sm font-semibold transition-colors"
                >
                  <span>Katılım & İletişim Bilgisi Al</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setGuinnessModalOpen(false)}
                  className="px-5 py-3 min-h-[44px] rounded-full border border-white/20 hover:bg-white/10 text-sm font-medium text-[#E2D9CE] transition-colors cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Craft Photo Pop-up Lightbox Modal mounted to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCraftModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={activeCraftModal.title}
              >
                <div
                  className="fixed inset-0"
                  onClick={() => setActiveCraftModal(null)}
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-w-2xl w-full max-h-[88dvh] flex flex-col rounded-3xl bg-[#18110D] border border-white/15 p-3 sm:p-4 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCraftModal(null)}
                    aria-label="Fotoğraf penceresini kapat"
                    className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="overflow-hidden rounded-2xl bg-[#120E0B] flex items-center justify-center min-h-0">
                    <img
                      src={activeCraftModal.image}
                      alt={activeCraftModal.imageAlt}
                      referrerPolicy="no-referrer"
                      className="max-h-[70dvh] w-full object-contain select-none"
                    />
                  </div>

                  <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#D6CCC2] shrink-0">
                    <span className="font-medium text-white">
                      {activeCraftModal.number}. {activeCraftModal.title}
                    </span>
                    <span className="text-[#E5B057] tabular-nums shrink-0">
                      {activeCraftModal.metricLabel}: {activeCraftModal.metricValue}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Fırından Kareler Pop-up Modal (pauses marquee while open, resumes when closed) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeGalleryModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={activeGalleryModal.title}
              >
                <div
                  className="fixed inset-0"
                  onClick={() => setActiveGalleryModal(null)}
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-w-2xl w-full max-h-[88dvh] flex flex-col rounded-3xl bg-[#18110D] border border-white/15 p-3 sm:p-4 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveGalleryModal(null)}
                    aria-label="Görsel penceresini kapat"
                    className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="overflow-hidden rounded-2xl bg-[#120E0B] flex items-center justify-center min-h-0">
                    <img
                      src={activeGalleryModal.image}
                      alt={activeGalleryModal.imageAlt}
                      referrerPolicy="no-referrer"
                      className="max-h-[70dvh] w-full object-contain select-none"
                    />
                  </div>

                  <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#D6CCC2] shrink-0">
                    <span className="font-medium text-white">
                      {activeGalleryModal.number}. {activeGalleryModal.title}
                    </span>
                    <span className="text-[#E5B057] shrink-0">{activeGalleryModal.detail}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Customer Review Photo Lightbox Modal mounted to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeReviewModal && activeReviewModal.image && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={`${activeReviewModal.name} yorum fotoğrafı`}
              >
                <div
                  className="fixed inset-0"
                  onClick={() => setActiveReviewModal(null)}
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-w-2xl w-full max-h-[88dvh] flex flex-col rounded-3xl bg-[#18110D] border border-white/15 p-3 sm:p-4 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveReviewModal(null)}
                    aria-label="Fotoğraf penceresini kapat"
                    className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="overflow-hidden rounded-2xl bg-[#120E0B] flex items-center justify-center min-h-0">
                    <img
                      src={activeReviewModal.image}
                      alt={activeReviewModal.imageAlt ?? `${activeReviewModal.name} yorum fotoğrafı`}
                      referrerPolicy="no-referrer"
                      className="max-h-[70dvh] w-full object-contain select-none"
                    />
                  </div>

                  <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#D6CCC2] shrink-0">
                    <span className="font-medium text-white">
                      {activeReviewModal.name} · {activeReviewModal.role}
                    </span>
                    <span className="text-[#E5B057] shrink-0">
                      {activeReviewModal.dishOrdered}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <OrderDrawer
        open={orderDrawerOpen}
        cart={cart}
        onClose={() => setOrderDrawerOpen(false)}
        onAddItem={handleAddItem}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOpenFullMenu={openFullMenuPage}
      />
    </div>
  );
}
