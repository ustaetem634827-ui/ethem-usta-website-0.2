import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { MenuItem } from '../data/bakeryData';
import { DishIllustration } from './CulinaryArt';

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
  variant?: 'dark' | 'light';
}

export function MenuCard({
  item,
  quantity,
  onAdd,
  onRemove,
  variant = 'dark',
}: MenuCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [pulseState, setPulseState] = useState<'add' | 'remove' | null>(null);
  const prevQtyRef = useRef(quantity);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const prev = prevQtyRef.current;
    prevQtyRef.current = quantity;
    if (prev === quantity || shouldReduceMotion) return;

    setPulseState(quantity > prev ? 'add' : 'remove');
    const timer = window.setTimeout(() => setPulseState(null), 320);
    return () => window.clearTimeout(timer);
  }, [quantity, shouldReduceMotion]);

  const showImage = Boolean(item.image) && !imgFailed;
  const isLight = variant === 'light';

  const ringClass =
    pulseState === 'add'
      ? isLight
        ? 'ring-2 ring-[#A6241B]/35 border-[#A6241B]/60'
        : 'ring-2 ring-[#F5C573]/40 border-[#F5C573]/55'
      : pulseState === 'remove'
      ? isLight
        ? 'ring-2 ring-[#1A1410]/15 border-[#B5A89B]'
        : 'ring-2 ring-white/20 border-white/30'
      : isLight
      ? 'border-[#E5DDD2] hover:border-[#C9BCAF]'
      : 'border-white/12 hover:border-white/25';

  return (
    <motion.article
      animate={
        pulseState && !shouldReduceMotion
          ? { scale: pulseState === 'add' ? [1, 1.015, 1] : [1, 0.99, 1] }
          : { scale: 1 }
      }
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className={`group rounded-2xl overflow-hidden flex flex-col justify-between border transition-all duration-200 ${
        isLight ? 'bg-white' : 'bg-[#1B1511]/88 backdrop-blur-sm'
      } ${ringClass}`}
    >
      <div>
        {/* Top Rectangular Food Image / Placeholder Slot */}
        <div
          className={`relative w-full aspect-[4/3] overflow-hidden border-b ${
            isLight ? 'bg-[#F5EFE6] border-[#EDE5DA]' : 'bg-[#140E0B] border-white/10'
          }`}
        >
          {showImage ? (
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] select-none"
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
                isLight
                  ? 'bg-gradient-to-br from-[#F7F1E8] via-[#EFE7DB] to-[#E9DFD0]'
                  : 'bg-gradient-to-br from-[#261B15] via-[#1B130F] to-[#120C09]'
              }`}
            >
              <div
                className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-2.5 ${
                  isLight ? 'bg-white border-[#E4DACB]' : 'bg-white/5 border-white/10'
                }`}
              >
                <DishIllustration type={item.art} />
              </div>
              <span
                className={`text-xs font-medium tracking-wide ${
                  isLight ? 'text-[#6E6358]' : 'text-[#C8BEB2]'
                }`}
              >
                {item.category} · Görsel Hazırlanıyor
              </span>
            </div>
          )}
        </div>

        <div className="p-5 pb-0">
          <div
            className={`flex flex-wrap items-center gap-2 text-xs ${
              isLight ? 'text-[#6E645A]' : 'text-[#BFB4A8]'
            }`}
          >
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.weight}</span>
            <span aria-hidden="true">·</span>
            <span>{item.ovenNote}</span>
          </div>

          <h3
            className={`mt-1.5 font-display text-xl font-semibold leading-snug ${
              isLight ? 'text-[#1A1410]' : 'text-white'
            }`}
          >
            {item.name}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              isLight ? 'text-[#595047]' : 'text-[#D6CCC2]'
            }`}
          >
            {item.description}
          </p>

          <p
            className={`mt-3 text-xs font-medium ${
              isLight ? 'text-[#7C7166]' : 'text-[#A99E93]'
            }`}
          >
            {item.dietary.join(' / ')}
          </p>
        </div>
      </div>

      {/* Bottom Row: Price on the left, Order Controls on the right */}
      {isLight ? (
        <div className="p-5 pt-4 mt-4 border-t border-[#F0EAE1] flex items-center justify-between gap-3">
          <span className="text-xl font-semibold tabular-nums text-[#A6241B]">
            {item.price.toLocaleString('tr-TR')} ₺
          </span>

          <AnimatePresence mode="wait" initial={false}>
            {quantity === 0 ? (
              <motion.button
                key="add-btn"
                type="button"
                onClick={onAdd}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg border border-[#D8CFC3] hover:border-[#A6241B] hover:bg-[#A6241B] text-[#1A1410] hover:text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6241B]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Siparişe Ekle</span>
              </motion.button>
            ) : (
              <motion.div
                key="qty-stepper"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-1 border rounded-lg p-1 bg-[#F4EFE8] border-[#E2D9CC]"
              >
                <motion.button
                  type="button"
                  onClick={onRemove}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                  aria-label={`${item.name} adedini azalt`}
                  className="w-8 h-8 rounded-md flex items-center justify-center transition-colors cursor-pointer text-[#1A1410] hover:bg-white"
                >
                  <Minus className="w-4 h-4" />
                </motion.button>

                <div className="w-8 h-6 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={quantity}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: -7, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 7, scale: 0.8 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="text-sm font-semibold tabular-nums text-[#1A1410]"
                    >
                      {quantity}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <motion.button
                  type="button"
                  onClick={onAdd}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                  aria-label={`${item.name} adedini artır`}
                  className="w-8 h-8 rounded-md flex items-center justify-center bg-[#A6241B] text-white hover:bg-[#8B1C14] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="relative m-4 mt-4 rounded-xl p-[1.5px] overflow-hidden bg-white/10 shadow-[0_0_18px_rgba(245,197,115,0.14)]">
          <span aria-hidden="true" className="border-orbit-glow pointer-events-none" />
          <div className="relative z-10 rounded-[10.5px] bg-[#140E0B] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
            <span className="text-xl font-semibold tabular-nums text-[#F5C573]">
              {item.price.toLocaleString('tr-TR')} ₺
            </span>

            <AnimatePresence mode="wait" initial={false}>
              {quantity === 0 ? (
                <motion.button
                  key="add-btn"
                  type="button"
                  onClick={onAdd}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg border border-white/20 hover:border-[#A6241B] hover:bg-[#A6241B] text-[#F7F3EC] hover:text-white text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Siparişe Ekle</span>
                </motion.button>
              ) : (
                <motion.div
                  key="qty-stepper"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-1 border rounded-lg p-1 bg-[#1B130F] border-white/15"
                >
                  <motion.button
                    type="button"
                    onClick={onRemove}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                    aria-label={`${item.name} adedini azalt`}
                    className="w-8 h-8 rounded-md flex items-center justify-center transition-colors cursor-pointer text-[#F7F3EC] hover:bg-white/10"
                  >
                    <Minus className="w-4 h-4" />
                  </motion.button>

                  <div className="w-7 h-6 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={quantity}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -7, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 7, scale: 0.8 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="text-sm font-semibold tabular-nums text-white"
                      >
                        {quantity}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <motion.button
                    type="button"
                    onClick={onAdd}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                    aria-label={`${item.name} adedini artır`}
                    className="w-8 h-8 rounded-md flex items-center justify-center bg-[#A6241B] text-white hover:bg-[#8B1C14] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.article>
  );
}
