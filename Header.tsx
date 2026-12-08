import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, Clock, MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BAKERY_INFO } from '../data/bakeryData';

interface HeaderProps {
  totalItems: number;
  onOpenOrder: () => void;
  onHomeClick?: () => void;
}

const NAV_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa', index: '01' },
  { href: '#menu', label: 'Menü', index: '02' },
  { href: '#tas-firin', label: 'Taş Fırın', index: '03' },
  { href: '#hakkimizda', label: 'Hakkımızda', index: '04' },
  { href: '#iletisim', label: 'İletişim', index: '05' },
];

export function Header({ totalItems, onOpenOrder, onHomeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [cartBump, setCartBump] = useState(0);
  const prevTotalRef = useRef(totalItems);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (prevTotalRef.current !== totalItems) {
      prevTotalRef.current = totalItems;
      if (!shouldReduceMotion) {
        setCartBump((n) => n + 1);
      }
    }
  }, [totalItems, shouldReduceMotion]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#120E0B]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-2.5 sm:px-5 md:px-[5%] h-[84px] sm:h-[96px] md:h-[112px] flex items-center justify-between gap-1.5 sm:gap-4 md:gap-8">
          <a
            href="#ana-sayfa"
            onClick={() => onHomeClick?.()}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4963A]"
            aria-label="Edhem Usta Anadolu Fırın Ana Sayfa"
          >
            {logoFailed ? (
              <span className="font-display text-xl font-semibold text-[#F7F3EC] whitespace-nowrap">
                Edhem Usta Anadolu Fırın
              </span>
            ) : (
              <span className="relative inline-flex items-center shrink-0">
                <img
                  src="/assets/aistudio/Elegant_golden_wheat_bakery_logo_eb921da3.png"
                  alt="Edhem Usta Anadolu Fırın - Lavaş, Pide, Lahmacun"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="logo-soft-glow h-[84px] sm:h-[96px] md:h-[110px] max-w-[63vw] sm:max-w-[60vw] md:max-w-none w-auto object-contain shrink-0 select-none"
                />
                <span
                  aria-hidden="true"
                  className="logo-shimmer-layer pointer-events-none absolute inset-0"
                />
              </span>
            )}
          </a>

          <nav
            aria-label="Ana gezinme"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E2D9CE]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={item.href === '#ana-sayfa' ? () => onHomeClick?.() : undefined}
                className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D92920] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4963A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <motion.button
              key={cartBump}
              type="button"
              onClick={onOpenOrder}
              initial={cartBump > 0 && !shouldReduceMotion ? { scale: 1.09 } : false}
              animate={{ scale: 1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="inline-flex items-center gap-1 md:gap-1.5 px-1.5 py-0.5 md:px-3.5 md:py-2 min-h-[26px] md:min-h-[38px] rounded md:rounded-lg bg-[#D92920] hover:bg-[#E8382C] text-white text-[10px] md:text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4963A]"
            >
              <ShoppingBag className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                {totalItems > 0 ? `Hızlı Sipariş (${totalItems})` : 'Hızlı Sipariş'}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Menüyü aç"
              className="md:hidden inline-flex items-center justify-center w-7 h-7 rounded border border-white/15 text-[#F7F3EC] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Slim Continuous Left-to-Right Red Announcement Strip */}
        <div
          aria-label="Fırın duyuruları"
          className="w-full bg-[#B91C1C] border-t border-white/15 overflow-hidden py-1"
        >
          <div className="ticker-track-ltr">
            {[0, 1].map((dupIdx) => (
              <div
                key={`ticker-${dupIdx}`}
                aria-hidden={dupIdx === 1}
                className="flex items-center gap-6 pr-6 text-[11px] sm:text-xs font-medium text-[#FFF8EE] whitespace-nowrap select-none"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C573]" aria-hidden="true" />
                  <span>
                    Aydın Cuma Mahallesi şubemize tüm mahalle sakinlerimizi bekleriz
                  </span>
                </span>
                <span className="text-[#F5C573]" aria-hidden="true">
                  ·
                </span>
                <span>Çalışma Saatlerimiz: Her Gün 08:00 – 20:00</span>
                <span className="text-[#F5C573]" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#FFE5B4]">
                  75 Metrelik Dünyanın En Uzun Lahmacunu · Guinness Dünya Rekoru Denememiz Aydın’da!
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Modern Pop-up Modal Navigation for Mobile */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] md:hidden flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label="Site gezinme menüsü"
              >
                <div
                  className="fixed inset-0"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full max-w-sm max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#18110D]/95 border border-white/15 shadow-2xl"
                >
                  <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
                    <span className="font-display text-lg font-semibold text-[#F7F3EC]">
                      Gezinme Menüsü
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Menüyü kapat"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#F7F3EC] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <nav aria-label="Mobil pop-up menü" className="p-3 space-y-1">
                    {NAV_LINKS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (item.href === '#ana-sayfa') {
                            onHomeClick?.();
                          }
                        }}
                        className="group flex items-center justify-between px-4 py-3.5 min-h-[48px] rounded-2xl text-[#EFE6DA] hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="text-xs font-semibold text-[#E5B057] tabular-nums">
                            {item.index}
                          </span>
                          <span className="font-display text-lg font-medium">{item.label}</span>
                        </span>
                        <ChevronRight
                          className="w-4 h-4 text-[#A99E93] group-hover:text-white group-hover:translate-x-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </nav>

                  <div className="px-6 py-4 bg-[#120C09]/90 border-t border-white/10 space-y-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenOrder();
                      }}
                      className="w-full py-3 px-4 min-h-[44px] rounded-full bg-[#D92920] hover:bg-[#E8382C] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {totalItems > 0 ? `Hızlı Sipariş (${totalItems})` : 'Hızlı Sipariş Ver'}
                      </span>
                    </button>

                    <div className="flex flex-col gap-1 text-[11px] text-[#BFB4A8] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#E5B057] shrink-0" aria-hidden="true" />
                        <span>Efeler / Aydın · Cuma Mahallesi</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#E5B057] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{BAKERY_INFO.hours}</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
