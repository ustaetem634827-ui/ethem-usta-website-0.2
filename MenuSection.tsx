import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Expand, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MENU_ITEMS } from '../data/bakeryData';
import { MenuCard } from './MenuCard';

interface MenuSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onOpenOrder: () => void;
  onOpenFullMenu: () => void;
}

export function MenuSection({
  cart,
  onAddItem,
  onRemoveItem,
  onOpenOrder,
  onOpenFullMenu,
}: MenuSectionProps) {
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [cartBump, setCartBump] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const popularItems = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);
  const totalCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = MENU_ITEMS.reduce(
    (sum, item) => sum + (cart[item.id] ?? 0) * item.price,
    0
  );
  const prevCountRef = useRef(totalCount);

  useEffect(() => {
    if (prevCountRef.current !== totalCount) {
      prevCountRef.current = totalCount;
      if (!shouldReduceMotion) {
        setCartBump((n) => n + 1);
      }
    }
  }, [totalCount, shouldReduceMotion]);

  useEffect(() => {
    if (!photoModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhotoModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photoModalOpen]);

  return (
    <section id="menu" className="text-[#F7F3EC] border-b border-white/10">
      {/* Top Band: Warm Light Brown — ONLY for "Fırından Çıkan Taze Lezzetler" */}
      <div className="bg-gradient-to-br from-[#5A3D2A] via-[#4D3323] to-[#402A1C] border-b border-white/12 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-row items-center justify-between gap-4 sm:gap-8">
            <div className="min-w-0 flex-1 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C573] mb-2">
                Günlük Taş Fırın Menüsü
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                Fırından Çıkan Taze Lezzetler
              </h2>
              <p className="hidden sm:block mt-3 text-base text-[#EFE5D8] leading-relaxed">
                Tüm ürünlerimiz sipariş anında açılır ve meşe odunu taş fırınında pişirilir.
                Menüden seçim yapıp tek tıkla WhatsApp sipariş mesajınızı oluşturabilirsiniz.
              </p>

              <AnimatePresence>
                {totalCount > 0 && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden sm:block mt-5"
                  >
                    <motion.button
                      key={cartBump}
                      type="button"
                      onClick={onOpenOrder}
                      initial={cartBump > 0 && !shouldReduceMotion ? { scale: 1.04 } : false}
                      animate={{ scale: 1 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="inline-flex items-center justify-between gap-4 px-5 py-3 min-h-[46px] rounded-xl bg-[#A6241B] hover:bg-[#8B1C14] text-white transition-colors duration-150 cursor-pointer shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                    >
                      <span className="inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap">
                        <ShoppingBag className="w-4 h-4 text-[#F5C573]" aria-hidden="true" />
                        <span>Sepeti Tamamla ({totalCount} ürün)</span>
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-[#FFE2AC] whitespace-nowrap">
                        {totalPrice.toLocaleString('tr-TR')} ₺
                      </span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clickable Photo on the Right (Mobile & Desktop) */}
            <button
              type="button"
              onClick={() => setPhotoModalOpen(true)}
              aria-label="Edhem Usta taş fırın fotoğrafını büyüt"
              className="group relative w-[112px] sm:w-[156px] md:w-[196px] aspect-[1158/1358] shrink-0 rounded-2xl overflow-hidden border border-white/25 hover:border-[#F5C573] bg-[#2B1C13] shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
            >
              <img
                src="/assets/daily-menu-photo.png"
                alt="Edhem Usta ve taş fırından yeni çıkmış taze lahmacunlar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105 select-none"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110"
              >
                <Expand className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          <p className="sm:hidden mt-3 text-sm text-[#EFE5D8] leading-relaxed">
            Tüm ürünlerimiz sipariş anında açılır ve meşe odunu taş fırınında pişirilir. Menüden
            seçim yapıp tek tıkla WhatsApp sipariş mesajınızı oluşturabilirsiniz.
          </p>

          <AnimatePresence>
            {totalCount > 0 && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="sm:hidden mt-4"
              >
                <motion.button
                  key={cartBump}
                  type="button"
                  onClick={onOpenOrder}
                  initial={cartBump > 0 && !shouldReduceMotion ? { scale: 1.03 } : false}
                  animate={{ scale: 1 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="w-full inline-flex items-center justify-between gap-4 px-4 py-3 min-h-[46px] rounded-xl bg-[#A6241B] hover:bg-[#8B1C14] text-white transition-colors duration-150 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap">
                    <ShoppingBag className="w-4 h-4 text-[#F5C573]" aria-hidden="true" />
                    <span>Sepeti Tamamla ({totalCount} ürün)</span>
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-[#FFE2AC] whitespace-nowrap">
                    {totalPrice.toLocaleString('tr-TR')} ₺
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Band: Original Dark Background Preserved for "Popüler Menüler" */}
      <div className="bg-[#120E0B]/75 backdrop-blur-[2px] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Popular Menus Heading */}
          <div className="pb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Popüler Menüler
            </h3>
          </div>

          {/* 4 Popular Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                quantity={cart[item.id] ?? 0}
                onAdd={() => onAddItem(item.id)}
                onRemove={() => onRemoveItem(item.id)}
                variant="dark"
              />
            ))}
          </div>

          {/* View Full Menu CTA Button below the 4th card */}
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onOpenFullMenu}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-full bg-white hover:bg-[#F7EFE2] text-[#140D09] text-sm sm:text-base font-semibold shadow-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
            >
              <span>Tüm Menüyü İncele</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Pop-up Lightbox Modal mounted to document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {photoModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label="Edhem Usta taş fırın fotoğrafı"
              >
                <div
                  className="fixed inset-0"
                  onClick={() => setPhotoModalOpen(false)}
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
                    onClick={() => setPhotoModalOpen(false)}
                    aria-label="Fotoğraf penceresini kapat"
                    className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="overflow-hidden rounded-2xl bg-[#120E0B] flex items-center justify-center min-h-0">
                    <img
                      src="/assets/daily-menu-photo.png"
                      alt="Edhem Usta ve taş fırından yeni çıkmış taze lahmacunlar"
                      referrerPolicy="no-referrer"
                      className="max-h-[70dvh] w-full object-contain select-none"
                    />
                  </div>

                  <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#D6CCC2] shrink-0">
                    <span className="font-medium text-white">
                      Edhem Usta · Günlük Taş Fırın Hazırlığı
                    </span>
                    <span className="text-[#E5B057] shrink-0">Aydın Efeler</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
