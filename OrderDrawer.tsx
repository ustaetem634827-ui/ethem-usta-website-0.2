import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BAKERY_INFO, MENU_ITEMS } from '../data/bakeryData';

interface OrderDrawerProps {
  open: boolean;
  cart: Record<string, number>;
  onClose: () => void;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOpenFullMenu: () => void;
}

export function OrderDrawer({
  open,
  cart,
  onClose,
  onAddItem,
  onRemoveItem,
  onClearCart,
  onOpenFullMenu,
}: OrderDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<'delivery' | 'pickup'>('delivery');
  const [neighborhood, setNeighborhood] = useState(BAKERY_INFO.neighborhoods[0]);
  const [addressDetail, setAddressDetail] = useState('');
  const [addressError, setAddressError] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);
  const addressInputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const cartItems = useMemo(
    () =>
      MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
        item,
        qty: cart[item.id],
      })),
    [cart]
  );

  const subtotal = cartItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  const whatsappMessage = useMemo(() => {
    if (cartItems.length === 0) {
      return `Merhaba Anadolu Fırın, Aydın Efeler şubenizden sipariş vermek istiyorum.`;
    }
    const lines = cartItems.map(
      ({ item, qty }) => `• ${qty}x ${item.name} (${(item.price * qty).toLocaleString('tr-TR')} ₺)`
    );
    const deliveryLine =
      deliveryMode === 'delivery'
        ? `Teslimat: ${neighborhood}${addressDetail.trim() ? `, ${addressDetail.trim()}` : ''}`
        : 'Teslimat: Fırından Gel-Al';
    const noteLine = customerNote.trim() ? `\nNot: ${customerNote.trim()}` : '';
    return `Merhaba Anadolu Fırın, yeni siparişim:\n\n${lines.join('\n')}\n\nToplam Tutar: ${subtotal.toLocaleString('tr-TR')} ₺\n${deliveryLine}${noteLine}`;
  }, [cartItems, deliveryMode, neighborhood, addressDetail, customerNote, subtotal]);

  const whatsappHref = `https://wa.me/${BAKERY_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const needsAddress = cartItems.length > 0 && deliveryMode === 'delivery' && !addressDetail.trim();

  const triggerAddressRequiredError = () => {
    setAddressError('Lütfen teslimat için sokak, bina ve daire no bilgisini girin.');
    addressInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    addressInputRef.current?.focus();
  };

  const handleWhatsappClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (needsAddress) {
      e.preventDefault();
      triggerAddressRequiredError();
    }
  };

  const handleCopy = async () => {
    if (needsAddress) {
      triggerAddressRequiredError();
      return;
    }
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleGoToFullMenu = () => {
    onClose();
    onOpenFullMenu();
  };

  const drawerContentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.04,
      },
    },
  };

  const drawerItemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
      y: 12,
      filter: 'blur(3px)',
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        stiffness: 320,
        damping: 26,
        mass: 0.85,
      },
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-drawer-title"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 0.94, y: 16, filter: 'blur(4px)' }
            }
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 10, filter: 'blur(3px)' }
            }
            transition={{ type: 'spring', stiffness: 320, damping: 27, mass: 0.85 }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E0D7CA] shadow-2xl origin-center sm:origin-right"
          >
            <div className="px-6 py-5 bg-[#120E0B] text-[#F7F3EC] flex items-center justify-between border-b border-white/10">
              <div>
                <h2 id="order-drawer-title" className="font-display text-xl font-semibold">
                  Sipariş Özeti
                </h2>
                <p className="text-xs text-[#C8BEB2] mt-0.5">
                  Aydın Efeler · Ortalama hazırlık {BAKERY_INFO.deliveryTime}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Sipariş çekmecesini kapat"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-[#F7F3EC] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <motion.div
              variants={drawerContentVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              animate="visible"
              className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
            >
              {/* Top "Tüm Menüyü Gör" button at the very beginning */}
              <motion.button
                variants={drawerItemVariants}
                type="button"
                onClick={handleGoToFullMenu}
                className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 min-h-[46px] rounded-xl bg-[#18110D] hover:bg-[#2A1E17] text-[#F7F3EC] text-sm font-semibold shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6241B]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <UtensilsCrossed className="w-4 h-4 text-[#E5B057]" aria-hidden="true" />
                  <span>Tüm Menüyü Gör</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#E5B057]" aria-hidden="true" />
              </motion.button>

              {cartItems.length === 0 ? (
                <motion.div
                  variants={drawerItemVariants}
                  className="bg-white border border-[#E5DDD2] rounded-2xl p-8 text-center"
                >
                  <ShoppingBag className="w-8 h-8 text-[#A6241B] mx-auto mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-[#1A1410]">
                    Sipariş listeniz henüz boş
                  </p>
                  <p className="text-sm text-[#6B6157] mt-1">
                    Menüden çıtır lahmacun, pide veya yayık ayran ekleyerek WhatsApp siparişinizi
                    hazırlayabilirsiniz.
                  </p>
                  <button
                    type="button"
                    onClick={handleGoToFullMenu}
                    className="inline-flex items-center justify-center gap-2 mt-5 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#A6241B] hover:bg-[#8B1C14] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Menüye Git</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </motion.div>
              ) : (
                <>
                  <motion.div variants={drawerItemVariants} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6E645A]">
                        Seçilen Ürünler ({cartItems.reduce((s, e) => s + e.qty, 0)})
                      </span>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A6241B] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Listeyi Temizle</span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {cartItems.map(({ item, qty }) => (
                        <motion.div
                          key={item.id}
                          layout={!shouldReduceMotion}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, x: 24, scale: 0.95 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="bg-white border border-[#E5DDD2] rounded-xl p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1A1410] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#6E645A] tabular-nums mt-0.5">
                              {item.price.toLocaleString('tr-TR')} ₺ · Toplam{' '}
                              {(item.price * qty).toLocaleString('tr-TR')} ₺
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-1 bg-[#F4EFE8] border border-[#E2D9CC] rounded-lg p-1 shrink-0">
                            <motion.button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                              aria-label={`${item.name} azalt`}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-[#1A1410] hover:bg-white cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </motion.button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#1A1410]">
                              {qty}
                            </span>
                            <motion.button
                              type="button"
                              onClick={() => onAddItem(item.id)}
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.86 }}
                              aria-label={`${item.name} artır`}
                              className="w-7 h-7 rounded-md flex items-center justify-center bg-[#A6241B] text-white hover:bg-[#8B1C14] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {/* Delivery Mode */}
                  <motion.div
                    variants={drawerItemVariants}
                    className="space-y-3 pt-2 border-t border-[#E5DDD2]"
                  >
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#6E645A]">
                      Teslimat Tercihi
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFE9DF] rounded-xl">
                      <button
                        type="button"
                        onClick={() => setDeliveryMode('delivery')}
                        className={`py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          deliveryMode === 'delivery'
                            ? 'bg-white text-[#1A1410] shadow-xs'
                            : 'text-[#5C5248] hover:text-[#1A1410]'
                        }`}
                      >
                        Adrese Teslim
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryMode('pickup');
                          setAddressError('');
                        }}
                        className={`py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          deliveryMode === 'pickup'
                            ? 'bg-white text-[#1A1410] shadow-xs'
                            : 'text-[#5C5248] hover:text-[#1A1410]'
                        }`}
                      >
                        Fırından Gel-Al
                      </button>
                    </div>

                    {deliveryMode === 'delivery' && (
                      <div className="space-y-3">
                        <div>
                          <label
                            htmlFor="neighborhood-select"
                            className="block text-xs font-medium text-[#595047] mb-1"
                          >
                            Mahalle (Efeler)
                          </label>
                          <select
                            id="neighborhood-select"
                            value={neighborhood}
                            onChange={(e) => setNeighborhood(e.target.value)}
                            className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-white border border-[#DED5C8] text-sm text-[#1A1410] focus:outline-none focus:border-[#A6241B]"
                          >
                            {BAKERY_INFO.neighborhoods.map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="address-detail"
                            className="flex items-center justify-between text-xs font-medium text-[#595047] mb-1"
                          >
                            <span>
                              Sokak, Bina ve Daire No{' '}
                              <span className="text-[#A6241B]" aria-hidden="true">
                                *
                              </span>
                            </span>
                            <span className="text-[11px] font-semibold text-[#A6241B]">
                              Zorunlu
                            </span>
                          </label>
                          <input
                            ref={addressInputRef}
                            id="address-detail"
                            type="text"
                            required
                            value={addressDetail}
                            onChange={(e) => {
                              const next = e.target.value;
                              setAddressDetail(next);
                              if (next.trim() && addressError) {
                                setAddressError('');
                              }
                            }}
                            aria-invalid={Boolean(addressError)}
                            aria-describedby={addressError ? 'address-detail-error' : undefined}
                            placeholder="Örn: 205. Sok. No: 12 D: 4"
                            className={`w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-white border text-sm text-[#1A1410] placeholder:text-[#8A7F74] focus:outline-none ${
                              addressError
                                ? 'border-[#D92920] ring-2 ring-[#D92920]/20'
                                : 'border-[#DED5C8] focus:border-[#A6241B]'
                            }`}
                          />
                          {addressError && (
                            <p
                              id="address-detail-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-[#A6241B]"
                            >
                              {addressError}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="order-note"
                        className="block text-xs font-medium text-[#595047] mb-1"
                      >
                        Fırın Notu (İsteğe Bağlı)
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        placeholder="Örn: Bol limonlu, lahmacunlar çok çıtır olsun"
                        className="w-full px-3 py-2.5 min-h-[42px] rounded-xl bg-white border border-[#DED5C8] text-sm text-[#1A1410] placeholder:text-[#8A7F74] focus:outline-none focus-visible:border-[#A6241B] focus:border-[#A6241B]"
                      />
                    </div>
                  </motion.div>
                </>
              )}
            </motion.div>

            <div className="px-6 py-5 bg-white border-t border-[#E5DDD2] space-y-3">
              <div className="flex items-center justify-between text-base font-semibold text-[#1A1410]">
                <span>Toplam Tutar</span>
                <span className="tabular-nums text-lg">{subtotal.toLocaleString('tr-TR')} ₺</span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={needsAddress ? '#address-detail' : whatsappHref}
                  target={needsAddress ? undefined : '_blank'}
                  rel={needsAddress ? undefined : 'noopener noreferrer'}
                  onClick={handleWhatsappClick}
                  aria-disabled={needsAddress}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] rounded-xl text-white text-sm font-semibold transition-colors whitespace-nowrap ${
                    needsAddress
                      ? 'bg-[#167942]/70 hover:bg-[#167942]/85 cursor-pointer'
                      : 'bg-[#167942] hover:bg-[#126235]'
                  }`}
                >
                  <span>WhatsApp ile Gönder</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Sipariş metnini kopyala"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 min-h-[46px] rounded-xl border border-[#D8CFC3] hover:bg-[#F4EFE8] text-[#1A1410] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#167942]" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
