import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BAKERY_INFO,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
} from '../data/bakeryData';
import { MenuCard } from './MenuCard';

interface FullMenuPageProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onOpenOrder: () => void;
  onBackHome: () => void;
}

const CATEGORIES: MenuCategory[] = ['Tümü', 'Lahmacun', 'Pide', 'Lavaş & Dürüm', 'İçecek & Tatlı'];
const DIETARY_FILTERS: ('Hepsi' | DietaryTag)[] = ['Hepsi', 'Acısız', 'Acılı', 'Vejetaryen'];

export function FullMenuPage({
  cart,
  onAddItem,
  onRemoveItem,
  onOpenOrder,
  onBackHome,
}: FullMenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Tümü');
  const [selectedDietary, setSelectedDietary] = useState<'Hepsi' | DietaryTag>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesDietary =
        selectedDietary === 'Hepsi' || item.dietary.includes(selectedDietary);
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.name.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
        item.description.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
      return matchesCategory && matchesDietary && matchesQuery;
    });
  }, [selectedCategory, selectedDietary, searchQuery]);

  const [cartBump, setCartBump] = useState(0);
  const shouldReduceMotion = useReducedMotion();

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

  const resetFilters = () => {
    setSelectedCategory('Tümü');
    setSelectedDietary('Hepsi');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1410]">
      {/* Sticky Clean Light Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E0D6]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border border-[#E2D9CC] hover:bg-[#F7F3EC] text-sm font-medium text-[#1A1410] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6241B]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ana Sayfa</span>
          </button>

          <span className="hidden sm:inline-block font-display text-lg font-semibold text-[#1A1410] whitespace-nowrap truncate">
            {BAKERY_INFO.brand}
          </span>

          <motion.button
            key={cartBump}
            type="button"
            onClick={onOpenOrder}
            initial={cartBump > 0 && !shouldReduceMotion ? { scale: 1.07 } : false}
            animate={{ scale: 1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#D92920] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6241B]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {totalCount > 0
                ? `Sepet (${totalCount}) · ${totalPrice.toLocaleString('tr-TR')} ₺`
                : 'Hızlı Sipariş'}
            </span>
          </motion.button>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A6241B] mb-2">
              {BAKERY_INFO.brand} · {BAKERY_INFO.city} {BAKERY_INFO.district}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1A1410] tracking-tight text-balance">
              Tüm Taş Fırın Menüsü
            </h1>
            <p className="mt-3 text-base text-[#595047] leading-relaxed">
              Kategori, acı tercihi veya arama yaparak dilediğiniz ürünü seçin ve sepetinize
              ekleyin.
            </p>
          </div>

          {/* Filtering Controls (Moved here onto the white full menu page) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E7E0D6]">
            <div
              role="tablist"
              aria-label="Menü kategorileri"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EEE6] rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#1A1410] shadow-xs'
                        : 'text-[#5C5248] hover:text-[#1A1410]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-1 p-1 bg-[#F3EEE6] rounded-xl">
                {DIETARY_FILTERS.map((tag) => {
                  const active = selectedDietary === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedDietary(tag)}
                      className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1A1410] text-white'
                          : 'text-[#5C5248] hover:text-[#1A1410]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="relative min-w-[230px]">
                <Search
                  className="w-4 h-4 text-[#786E64] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Lahmacun, pide veya harç ara..."
                  aria-label="Menüde ürün ara"
                  className="w-full pl-9 pr-9 py-2 min-h-[42px] rounded-xl bg-[#FAF8F5] border border-[#DED5C8] text-sm text-[#1A1410] placeholder:text-[#8A7F74] focus:outline-none focus:border-[#A6241B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Aramayı temizle"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#786E64] hover:text-[#1A1410] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredItems.length === 0 ? (
            <div className="bg-[#FAF8F5] border border-[#E7E0D6] rounded-2xl p-10 text-center">
              <p className="font-display text-xl text-[#1A1410]">
                Aradığınız kritere uygun ürün bulunamadı.
              </p>
              <p className="text-sm text-[#6B6157] mt-1">
                Farklı bir kategori seçebilir veya filtreleri sıfırlayabilirsiniz.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#A6241B] hover:bg-[#8B1C14] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  quantity={cart[item.id] ?? 0}
                  onAdd={() => onAddItem(item.id)}
                  onRemove={() => onRemoveItem(item.id)}
                  variant="light"
                />
              ))}
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-[#E7E0D6] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl border border-[#D8CFC3] hover:bg-[#F7F3EC] text-sm font-medium text-[#1A1410] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Ana Sayfaya Dön</span>
            </button>

            <AnimatePresence>
              {totalCount > 0 && (
                <motion.button
                  key="bottom-order-btn"
                  type="button"
                  onClick={onOpenOrder}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-3 px-6 py-3 min-h-[46px] rounded-xl bg-[#A6241B] hover:bg-[#8B1C14] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Siparişi Tamamla ({totalCount} ürün · {totalPrice.toLocaleString('tr-TR')} ₺)
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
