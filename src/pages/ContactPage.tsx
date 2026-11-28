import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import { UI_COPY, pickLang } from '../data/content';
import { GoldRuleReveal, LineReveal, Reveal } from '../components/MotionPrimitives';
import { SocialLinks } from '../components/SocialLinks';
import { Language, PageId } from '../types';

interface ContactPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  desiredDate: string;
  guests: string;
  message: string;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const eventOptions =
    lang === 'ar'
      ? [
          'حفل زفاف',
          'حفل خطوبة',
          'عقيقة',
          'عيد ميلاد',
          'مناسبة عزاء',
          'بوفيه مناقشة أطروحة',
          'طلب خاص مع التوصيل',
          'تموين شركة أو مؤسسة',
        ]
      : lang === 'en'
      ? [
          'Wedding',
          'Engagement',
          'Akika',
          'Birthday',
          'Mourning Ceremony',
          'Thesis Defense Buffet',
          'Special Order & Delivery',
          'Corporate Catering',
        ]
      : [
          'Mariage',
          'Fiançailles',
          'Akika',
          'Anniversaire',
          'Cérémonie de deuil',
          'Buffet de soutenance',
          'Commande spéciale & livraison',
          'Prestation entreprise',
        ];

  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    phone: '',
    email: '',
    eventType: eventOptions[0],
    desiredDate: '',
    guests: '',
    message: '',
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, eventType: eventOptions[0] }));
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    const phoneDigits = form.phone.replace(/[\s\-().+]/g, '');

    if (!form.fullName.trim()) {
      nextErrors.fullName = pickLang(
        lang,
        'Veuillez saisir votre nom complet.',
        'Please enter your full name.',
        'يرجى إدخال الاسم الكامل.'
      );
    }
    if (!phoneDigits || phoneDigits.length < 9) {
      nextErrors.phone = pickLang(
        lang,
        'Veuillez saisir un numéro de téléphone valide.',
        'Please enter a valid phone number.',
        'يرجى إدخال رقم هاتف صحيح.'
      );
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = pickLang(
        lang,
        "Le format de l'adresse e-mail est invalide.",
        'Invalid email address format.',
        'صيغة البريد الإلكتروني غير صحيحة.'
      );
    }
    if (!form.desiredDate) {
      nextErrors.desiredDate = pickLang(
        lang,
        'Veuillez sélectionner la date souhaitée.',
        'Please select your desired date.',
        'يرجى تحديد التاريخ المطلوب.'
      );
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummary = () => {
    if (lang === 'ar') {
      return [
        'طلب عرض سعر / تواصل — دار مكناسية',
        `الاسم الكامل: ${form.fullName.trim()}`,
        `رقم الهاتف: ${form.phone.trim()}`,
        form.email.trim() ? `البريد الإلكتروني: ${form.email.trim()}` : '',
        `نوع المناسبة أو الطلب: ${form.eventType}`,
        `التاريخ المطلوب: ${form.desiredDate}`,
        form.guests.trim() ? `عدد الضيوف التقريبي: ${form.guests.trim()}` : '',
        form.message.trim() ? `تفاصيل إضافية: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (lang === 'en') {
      return [
        'Quotation Request — Dar Meknassia Catering',
        `Full Name: ${form.fullName.trim()}`,
        `Phone: ${form.phone.trim()}`,
        form.email.trim() ? `Email: ${form.email.trim()}` : '',
        `Event or Order Type: ${form.eventType}`,
        `Desired Date: ${form.desiredDate}`,
        form.guests.trim() ? `Number of Guests: ${form.guests.trim()}` : '',
        form.message.trim() ? `Message: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Demande de devis — Traiteur Dar Meknassia',
      `Nom complet : ${form.fullName.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
      form.email.trim() ? `E-mail : ${form.email.trim()}` : '',
      `Type d'événement ou de commande : ${form.eventType}`,
      `Date souhaitée : ${form.desiredDate}`,
      form.guests.trim() ? `Nombre de convives : ${form.guests.trim()}` : '',
      form.message.trim() ? `Message : ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const summary = buildSummary();
    setSubmittedSummary(summary);
    setCopied(false);

    window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const defaultWhatsappHref = buildWhatsAppUrl(getDefaultWhatsAppMessage(lang));
  const brandFull = pickLang(
    lang,
    BUSINESS_INFO.brandNameFr,
    BUSINESS_INFO.brandNameEn,
    BUSINESS_INFO.brandNameAr
  );
  const addressFull = pickLang(
    lang,
    BUSINESS_INFO.addressFr,
    BUSINESS_INFO.addressEn,
    BUSINESS_INFO.addressAr
  );

  return (
    <div className="pt-24 lg:pt-28 bg-[#080808] text-[#F5F2EB]">
      <section className="py-16 lg:py-24 border-b border-[#DCC477]/20 moroccan-lattice-dark">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.22em] uppercase text-[#DCC477] font-medium mb-4">
                {brandFull}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F2EB] leading-tight [text-wrap:balance]">
                {copy.contactPageTitle}
              </h1>
            </LineReveal>
            <GoldRuleReveal immediate delay={0.18} className="max-w-[180px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#F5F2EB]/75 leading-relaxed">
                {copy.contactPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F2E8] text-[#171410] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-8">
              <Reveal className="p-7 sm:p-8 bg-[#EFE8DA] border border-[#C7B795]/55 space-y-6">
                <h2 className="font-display text-3xl text-[#171410]">
                  {copy.contactInfoTitle}
                </h2>

                <div className="space-y-5 text-sm text-[#4B4337]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8C702B] mb-1">
                      {copy.phoneLabel}
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneTel}`}
                      className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#171410] hover:text-[#8C702B] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#8C702B]" />
                      <span dir="ltr" className="tabular-nums">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8C702B] mb-1">
                      {copy.addressLabel}
                    </p>
                    <div className="flex items-start gap-2.5 text-base text-[#171410]">
                      <MapPin className="w-4 h-4 text-[#8C702B] shrink-0 mt-1" />
                      <div>
                        <span>{addressFull}</span>
                        <span dir="ltr" className="block text-xs text-[#8C702B] font-medium mt-1">
                          {BUSINESS_INFO.plusCode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8C702B] mb-2">
                      {copy.socialLabel}
                    </p>
                    <SocialLinks theme="ivory" showLabels />
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={defaultWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 bg-[#171410] text-[#F5F2EB] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#8C702B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DCC477]" />
                    <span>{copy.finalCtaWhatsapp}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal
                delay={0.08}
                className="p-7 bg-[#080808] text-[#F5F2EB] border border-[#DCC477]/35 space-y-4"
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#DCC477]">
                  <Building2 className="w-4 h-4" />
                  <span>{copy.corporateBannerKicker}</span>
                </div>
                <h3 className="font-display text-2xl text-[#F5F2EB]">
                  {copy.corporateBannerTitle}
                </h3>
                <p className="text-sm text-[#F5F2EB]/75 leading-relaxed">
                  {copy.corporateBannerText}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#DCC477] hover:text-[#F3E5B9]"
                >
                  <span>{copy.corporateBannerCta}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </Reveal>

              <Reveal delay={0.12} className="bg-[#EFE8DA] border border-[#C7B795]/55">
                <div className="p-4 flex items-center justify-between border-b border-[#C7B795]/45">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#171410]">
                    {copy.mapTitle}
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C702B] hover:underline"
                  >
                    <span>{copy.openInMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="aspect-[16/11] w-full bg-[#E5DBC7]">
                  <iframe
                    title={copy.mapTitle}
                    src={BUSINESS_INFO.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="bg-[#EFE8DA] border border-[#C7B795]/55 p-6 sm:p-10">
                <h2 className="font-display text-3xl sm:text-4xl text-[#171410]">
                  {copy.contactFormTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4B4337]">
                  {copy.contactFormSubtitle}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(lang, 'Nom complet *', 'Full Name *', 'الاسم الكامل *')}
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(
                          lang,
                          'Numéro de téléphone *',
                          'Phone Number *',
                          'رقم الهاتف *'
                        )}
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="06 00 00 00 00"
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(
                          lang,
                          'Adresse e-mail (optionnel)',
                          'Email Address (optional)',
                          'البريد الإلكتروني (اختياري)'
                        )}
                      </label>
                      <input
                        type="email"
                        dir="ltr"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(
                          lang,
                          "Type d'événement ou de commande *",
                          'Type of Event or Order *',
                          'نوع المناسبة أو الطلب *'
                        )}
                      </label>
                      <select
                        value={form.eventType}
                        onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                      >
                        {eventOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(
                          lang,
                          'Date souhaitée *',
                          'Desired Date *',
                          'التاريخ المطلوب *'
                        )}
                      </label>
                      <input
                        type="date"
                        dir="ltr"
                        value={form.desiredDate}
                        onChange={(e) => setForm({ ...form, desiredDate: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                      />
                      {errors.desiredDate && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.desiredDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#171410] mb-2">
                        {pickLang(
                          lang,
                          'Nombre de convives (optionnel)',
                          'Number of Guests (optional)',
                          'عدد الضيوف (اختياري)'
                        )}
                      </label>
                      <input
                        type="number"
                        min="1"
                        dir="ltr"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] tabular-nums focus:border-[#8C702B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#171410] mb-2">
                      {pickLang(
                        lang,
                        'Message complémentaire',
                        'Additional Message',
                        'رسالة إضافية'
                      )}
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={pickLang(
                        lang,
                        'Précisez vos souhaits de menu, le lieu de réception ou toute question...',
                        'Specify your preferred dishes, reception venue, or any questions...',
                        'اذكروا الأطباق أو الحلويات المرغوبة، مكان الاستقبال أو أي تفاصيل أخرى...'
                      )}
                      className="w-full px-4 py-3 bg-[#F7F2E8] border border-[#C7B795] text-base sm:text-sm text-[#171410] focus:border-[#8C702B] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 space-y-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#171410] text-[#F5F2EB] text-sm font-semibold tracking-wide hover:bg-[#8C702B] transition-colors w-full sm:w-auto"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DCC477]" />
                      <span>
                        {pickLang(
                          lang,
                          'Envoyer la demande via WhatsApp',
                          'Send Request via WhatsApp',
                          'إرسال الطلب عبر واتساب'
                        )}
                      </span>
                    </button>

                    <p className="text-xs text-[#5A5144] leading-relaxed">
                      {copy.submissionNotice}
                    </p>
                  </div>

                  {submittedSummary && (
                    <div className="mt-6 p-5 bg-[#F7F2E8] border border-[#8C702B] space-y-4">
                      <div className="flex items-center gap-2.5 text-sm font-semibold text-[#171410]">
                        <CheckCircle2 className="w-4 h-4 text-[#8C702B] shrink-0" />
                        <span>
                          {pickLang(
                            lang,
                            'Votre demande est prête pour WhatsApp :',
                            'Your request is ready for WhatsApp:',
                            'ملخص طلبكم جاهز للإرسال عبر واتساب:'
                          )}
                        </span>
                      </div>
                      <pre className="whitespace-pre-wrap text-xs text-[#3C352B] font-body leading-relaxed bg-[#EFE8DA] p-4 border border-[#C7B795]/60">
                        {submittedSummary}
                      </pre>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppUrl(submittedSummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171410] text-[#F5F2EB] text-xs font-semibold hover:bg-[#8C702B] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#DCC477]" />
                          <span>{copy.openWhatsappNow}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#171410]/40 text-[#171410] text-xs font-medium hover:border-[#171410] transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copied ? copy.copied : copy.copySummary}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
