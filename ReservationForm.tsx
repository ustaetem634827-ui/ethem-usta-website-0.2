import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

type InquiryType = 'Masa Rezervasyonu' | 'Toplu Lahmacun / Pide' | 'Kurumsal İkram';

interface FormErrors {
  fullName?: string;
  phone?: string;
  guestCount?: string;
}

export function ReservationForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Masa Rezervasyonu');
  const [guestCount, setGuestCount] = useState('4 Kişi');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    phone: string;
    inquiryType: InquiryType;
    guestCount: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Lütfen adınızı ve soyadınızı girin.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      nextErrors.phone = 'Geçerli bir telefon numarası girin (ör. 0532 214 38 90).';
    }
    if (guestCount.trim().length === 0) {
      nextErrors.guestCount = 'Lütfen kişi veya porsiyon sayısı belirtin.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({
      fullName: fullName.trim(),
      phone: phone.trim(),
      inquiryType,
      guestCount: guestCount.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFullName('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  if (submittedRecord) {
    return (
      <div className="bg-[#1B1511]/90 backdrop-blur-sm border border-white/12 rounded-2xl p-8 text-[#F7F3EC]">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#167942]/25 text-[#4ADE80] mb-4">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-white">
          Talebiniz Fırın Ekibimize İletildi
        </h3>
        <p className="mt-2 text-sm text-[#D6CCC2] leading-relaxed">
          Sayın <span className="font-semibold text-white">{submittedRecord.fullName}</span>,{' '}
          <span className="font-semibold text-white">{submittedRecord.inquiryType}</span> ({submittedRecord.guestCount}) talebiniz alındı. Fırın sorumlumuz{' '}
          <span className="tabular-nums font-medium text-white">{submittedRecord.phone}</span>{' '}
          numarasından 15 dakika içinde teyit için dönüş yapacaktır.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 px-5 py-2.5 min-h-[42px] rounded-xl border border-white/20 hover:bg-white/10 text-sm font-medium text-white transition-colors cursor-pointer"
        >
          Yeni Talep Oluştur
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#1B1511]/90 backdrop-blur-sm border border-white/12 rounded-2xl p-6 sm:p-8 space-y-5 text-[#F7F3EC]"
    >
      <div>
        <h3 className="font-display text-2xl font-semibold text-white">
          Masa Ayırtma & Toplu Fırın Talebi
        </h3>
        <p className="text-sm text-[#C8BEB2] mt-1">
          Aile yemekleri, öğle toplantıları ve toplu pide/lahmacun siparişleri için ön talep bırakın.
        </p>
      </div>

      <div>
        <span className="block text-xs font-medium text-[#D6CCC2] mb-2">Talep Türü</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(['Masa Rezervasyonu', 'Toplu Lahmacun / Pide', 'Kurumsal İkram'] as InquiryType[]).map(
            (type) => {
              const active = inquiryType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setInquiryType(type)}
                  className={`px-3 py-2.5 min-h-[42px] rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#A6241B] border-[#A6241B] text-white'
                      : 'bg-[#120E0B]/80 border-white/15 text-[#D6CCC2] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              );
            }
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="res-name" className="block text-xs font-medium text-[#D6CCC2] mb-1.5">
            Ad Soyad
          </label>
          <input
            id="res-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Örn: Kemal Kaya"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#120E0B]/90 border border-white/15 text-sm text-white placeholder:text-[#8E8277] focus:outline-none focus:border-[#E5B057]"
          />
          {errors.fullName && (
            <p role="alert" className="text-xs text-[#FCA5A5] mt-1">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-phone" className="block text-xs font-medium text-[#D6CCC2] mb-1.5">
            Telefon Numarası
          </label>
          <input
            id="res-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XX XXX XX XX"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#120E0B]/90 border border-white/15 text-sm text-white placeholder:text-[#8E8277] focus:outline-none focus:border-[#E5B057] tabular-nums"
          />
          {errors.phone && (
            <p role="alert" className="text-xs text-[#FCA5A5] mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="res-count" className="block text-xs font-medium text-[#D6CCC2] mb-1.5">
          Kişi Sayısı veya Tahmini Adet
        </label>
        <input
          id="res-count"
          type="text"
          value={guestCount}
          onChange={(e) => setGuestCount(e.target.value)}
          placeholder="Örn: 6 kişi, saat 19:30 veya 30 adet lahmacun"
          aria-invalid={Boolean(errors.guestCount)}
          className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#120E0B]/90 border border-white/15 text-sm text-white placeholder:text-[#8E8277] focus:outline-none focus:border-[#E5B057]"
        />
        {errors.guestCount && (
          <p role="alert" className="text-xs text-[#FCA5A5] mt-1">
            {errors.guestCount}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="res-notes" className="block text-xs font-medium text-[#D6CCC2] mb-1.5">
          Ek Notlar (İsteğe Bağlı)
        </label>
        <textarea
          id="res-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tarih, saat veya özel harç tercihlerinizi paylaşabilirsiniz."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0B]/90 border border-white/15 text-sm text-white placeholder:text-[#8E8277] focus:outline-none focus:border-[#E5B057] resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 px-6 min-h-[46px] rounded-xl bg-[#A6241B] hover:bg-[#8B1C14] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B057]"
      >
        Talep Gönder
      </button>
    </form>
  );
}
