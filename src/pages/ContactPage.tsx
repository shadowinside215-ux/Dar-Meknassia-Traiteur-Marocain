import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getDefaultWhatsAppMessage,
} from '../config/businessInfo';
import { UI_COPY, pickLang } from '../data/content';
import {
  FloatingLattice3D,
  LineReveal,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
} from '../components/MotionPrimitives';
import { SocialLinks } from '../components/SocialLinks';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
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
        form.fullName.trim() ? `الاسم الكامل: ${form.fullName.trim()}` : '',
        form.phone.trim() ? `رقم الهاتف: ${form.phone.trim()}` : '',
        form.email.trim() ? `البريد الإلكتروني: ${form.email.trim()}` : '',
        `نوع المناسبة أو الطلب: ${form.eventType}`,
        form.desiredDate ? `التاريخ المطلوب: ${form.desiredDate}` : '',
        form.guests.trim() ? `عدد الضيوف التقريبي: ${form.guests.trim()}` : '',
        form.message.trim() ? `تفاصيل إضافية: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (lang === 'en') {
      return [
        'Quotation Request — Dar Meknassia Catering',
        form.fullName.trim() ? `Full Name: ${form.fullName.trim()}` : '',
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : '',
        form.email.trim() ? `Email: ${form.email.trim()}` : '',
        `Event or Order Type: ${form.eventType}`,
        form.desiredDate ? `Desired Date: ${form.desiredDate}` : '',
        form.guests.trim() ? `Number of Guests: ${form.guests.trim()}` : '',
        form.message.trim() ? `Message: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Demande de devis — Traiteur Dar Meknassia',
      form.fullName.trim() ? `Nom complet : ${form.fullName.trim()}` : '',
      form.phone.trim() ? `Téléphone : ${form.phone.trim()}` : '',
      form.email.trim() ? `E-mail : ${form.email.trim()}` : '',
      `Type d'événement ou de commande : ${form.eventType}`,
      form.desiredDate ? `Date souhaitée : ${form.desiredDate}` : '',
      form.guests.trim() ? `Nombre de convives : ${form.guests.trim()}` : '',
      form.message.trim() ? `Message : ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const liveWhatsAppHref = buildWhatsAppUrl(buildSummary());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const summary = buildSummary();
    setSubmittedSummary(summary);
    setCopied(false);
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
    <div className="pt-24 lg:pt-28 bg-[#1E0A36] text-white">
      <section className="relative py-16 lg:py-24 border-b border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <p className="text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-4">
                {brandFull}
              </p>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight [text-wrap:balance]">
                {copy.contactPageTitle}
              </h1>
            </LineReveal>
            <PurpleRuleReveal immediate tone="lavender" delay={0.18} className="max-w-[200px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#E4DAF5] leading-relaxed">
                {copy.contactPageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F2] text-[#220E3A] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-8">
              <ScrollDepth3D depth="subtle">
                <div className="p-7 sm:p-8 bg-white border border-[#DFD2EE] shadow-[0_14px_38px_rgba(30,10,54,0.06)] space-y-6">
                <h2 className="font-display text-3xl text-[#24103B]">
                  {copy.contactInfoTitle}
                </h2>

                <div className="space-y-5 text-sm text-[#4D3866]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] mb-1">
                      {copy.phoneLabel}
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneTel}`}
                      className="inline-flex items-center gap-2.5 text-lg font-semibold text-[#24103B] hover:text-[#6D28D9] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#6D28D9]" />
                      <span dir="ltr" className="tabular-nums">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] mb-1">
                      {copy.addressLabel}
                    </p>
                    <div className="flex items-start gap-2.5 text-base text-[#24103B]">
                      <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0 mt-1" />
                      <div>
                        <span>{addressFull}</span>
                        <span dir="ltr" className="block text-xs text-[#6D28D9] font-medium mt-1">
                          {BUSINESS_INFO.plusCode}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] mb-2">
                      {copy.socialLabel}
                    </p>
                    <SocialLinks theme="white" showLabels lang={lang} />
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <a
                    href={buildWhatsAppUrl(getDefaultWhatsAppMessage(lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 bg-[#187A42] hover:bg-[#146436] text-white border border-[#D4AF37]/60 text-xs sm:text-sm font-semibold tracking-wide transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>
                      {pickLang(
                        lang,
                        'Commander sur WhatsApp',
                        'Order on WhatsApp',
                        'اطلبوا عبر واتساب'
                      )}
                    </span>
                  </a>

                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    className="btn-luxury-purple inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide"
                  >
                    <Phone className="w-4 h-4 text-[#E5C76B]" />
                    <span>{copy.callUsBtn}</span>
                  </a>
                </div>
                </div>
              </ScrollDepth3D>

              <ScrollDepth3D depth="subtle">
                <div className="p-7 bg-[#280F47] text-white border border-[#D4AF37]/40 space-y-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E5C76B]">
                    <Building2 className="w-4 h-4" />
                    <span>{copy.corporateBannerKicker}</span>
                  </div>
                  <h3 className="font-display text-2xl text-white">
                    {copy.corporateBannerTitle}
                  </h3>
                  <p className="text-sm text-[#E4DAF5] leading-relaxed">
                    {copy.corporateBannerText}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('corporate')}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C76B] hover:text-white"
                  >
                    <span>{copy.corporateBannerCta}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </ScrollDepth3D>

              <ScrollDepth3D depth="subtle">
                <div className="bg-white border border-[#DFD2EE] shadow-[0_12px_32px_rgba(30,10,54,0.06)]">
                <div className="p-4 flex items-center justify-between border-b border-[#DDD0F0]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#24103B]">
                    {copy.mapTitle}
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6D28D9] hover:underline"
                  >
                    <span>{copy.openInMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="aspect-[16/11] w-full bg-[#EFE8FA]">
                  <iframe
                    title={copy.mapTitle}
                    src={BUSINESS_INFO.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
                </div>
              </ScrollDepth3D>
            </div>

            <ScrollDepth3D depth="subtle" className="lg:col-span-7">
              <div className="bg-white border border-[#DFD2EE] shadow-[0_18px_50px_rgba(30,10,54,0.07)] p-6 sm:p-10">
                <h2 className="font-display text-3xl sm:text-4xl text-[#24103B]">
                  {copy.contactFormTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4D3866]">
                  {copy.contactFormSubtitle}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
                        {pickLang(lang, 'Nom complet *', 'Full Name *', 'الاسم الكامل *')}
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                      >
                        {eventOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                      />
                      {errors.desiredDate && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.desiredDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                        className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] tabular-nums focus:border-[#6D28D9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#24103B] mb-2">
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
                      className="w-full px-4 py-3 bg-white border border-[#D4C3EE] text-base sm:text-sm text-[#24103B] focus:border-[#6D28D9] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 space-y-4">
                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                      <a
                        href={liveWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#187A42] hover:bg-[#146436] text-white border border-[#D4AF37]/65 text-sm font-semibold tracking-wide transition-colors w-full sm:w-auto"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>
                          {pickLang(
                            lang,
                            'Commander sur WhatsApp',
                            'Order via WhatsApp',
                            'إرسال الطلب عبر واتساب'
                          )}
                        </span>
                      </a>

                      <button
                        type="submit"
                        className="btn-luxury-purple inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-semibold tracking-wide w-full sm:w-auto"
                      >
                        <Send className="w-4 h-4" />
                        <span>
                          {pickLang(
                            lang,
                            'Préparer ma demande',
                            'Prepare My Request',
                            'إعداد طلبي'
                          )}
                        </span>
                      </button>
                    </div>

                    <p className="text-xs text-[#4D3866] leading-relaxed">
                      {copy.submissionNotice}
                    </p>
                  </div>

                  {submittedSummary && (
                    <div className="mt-6 p-5 bg-white border border-[#6D28D9] space-y-4">
                      <div className="flex items-center gap-2.5 text-sm font-semibold text-[#24103B]">
                        <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0" />
                        <span>
                          {pickLang(
                            lang,
                            'Votre récapitulatif de demande est prêt :',
                            'Your request summary is ready:',
                            'ملخص طلبكم جاهز:'
                          )}
                        </span>
                      </div>
                      <pre className="whitespace-pre-wrap text-xs text-[#4D3866] font-body leading-relaxed bg-[#F7F3FD] p-4 border border-[#DDD0F0]">
                        {submittedSummary}
                      </pre>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppUrl(submittedSummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#187A42] text-white text-xs font-semibold hover:bg-[#146436] transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {pickLang(
                              lang,
                              'Envoyer sur WhatsApp',
                              'Send on WhatsApp',
                              'إرسال عبر واتساب'
                            )}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copied ? copy.copied : copy.copySummary}</span>
                        </button>
                        <a
                          href={`tel:${BUSINESS_INFO.phoneTel}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#5B21B6] bg-white text-[#5B21B6] text-xs font-semibold hover:bg-[#5B21B6] hover:text-white transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span dir="ltr" className="tabular-nums">
                            {BUSINESS_INFO.phoneDisplay}
                          </span>
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </ScrollDepth3D>
          </div>
        </div>
      </section>
    </div>
  );
}
