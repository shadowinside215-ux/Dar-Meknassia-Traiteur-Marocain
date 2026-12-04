import { FormEvent, useEffect, useState } from 'react';
import { Building2, CheckCircle2, Copy, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/businessInfo';
import { CORPORATE_SECTORS, UI_COPY, pickLang } from '../data/content';
import {
  FloatingLattice3D,
  LineReveal,
  PurpleRuleReveal,
  Reveal,
  ScrollDepth3D,
  TiltCard3D,
} from '../components/MotionPrimitives';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Language } from '../types';

interface CorporatePageProps {
  lang: Language;
}

interface CorporateFormState {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  serviceType: string;
  mealCount: string;
  frequency: string;
  message: string;
}

export function CorporatePage({ lang }: CorporatePageProps) {
  const copy = UI_COPY[lang];

  const serviceOptions =
    lang === 'ar'
      ? [
          'علب وجبات جاهزة (Boxes repas)',
          'استراحة قهوة وندوات',
          'غداء عمل واجتماعات',
          'تموين يومي للفرق',
          'حدث ومناسبة للمؤسسة',
        ]
      : lang === 'en'
      ? [
          'Takeaway Meal Boxes',
          'Coffee Break & Seminars',
          'Business Lunch & Meetings',
          'Daily Staff Catering',
          'Corporate Event',
        ]
      : [
          'Boxes repas à emporter',
          'Pause-café & séminaire',
          'Déjeuner d’affaires & réunion',
          'Restauration quotidienne pour équipes',
          'Événement d’entreprise',
        ];

  const frequencyOptions =
    lang === 'ar'
      ? ['مناسبة واحدة', 'يومي', 'أسبوعي', 'شهري']
      : lang === 'en'
      ? ['One-time', 'Daily', 'Weekly', 'Monthly']
      : ['Ponctuelle', 'Quotidienne', 'Hebdomadaire', 'Mensuelle'];

  const [form, setForm] = useState<CorporateFormState>({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    serviceType: serviceOptions[0],
    mealCount: '',
    frequency: frequencyOptions[0],
    message: '',
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceType: serviceOptions[0],
      frequency: frequencyOptions[0],
    }));
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const [errors, setErrors] = useState<Partial<Record<keyof CorporateFormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof CorporateFormState, string>> = {};
    const phoneDigits = form.phone.replace(/[\s\-().+]/g, '');

    if (!form.companyName.trim()) {
      nextErrors.companyName = pickLang(
        lang,
        "Veuillez indiquer le nom de l'entreprise.",
        'Please enter your company name.',
        'يرجى إدخال اسم الشركة.'
      );
    }
    if (!form.contactName.trim()) {
      nextErrors.contactName = pickLang(
        lang,
        'Veuillez indiquer le nom du responsable.',
        'Please enter the contact person name.',
        'يرجى إدخال اسم المسؤول.'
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
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = pickLang(
        lang,
        'Veuillez saisir une adresse e-mail valide.',
        'Please enter a valid email address.',
        'يرجى إدخال بريد إلكتروني صحيح.'
      );
    }
    if (!form.mealCount.trim() || Number(form.mealCount) <= 0) {
      nextErrors.mealCount = pickLang(
        lang,
        'Veuillez indiquer le nombre de repas souhaités.',
        'Please specify the desired number of meals.',
        'يرجى تحديد عدد الوجبات المطلوب.'
      );
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummary = () => {
    if (lang === 'ar') {
      return [
        'طلب عرض سعر مهني — دار مكناسية',
        form.companyName.trim() ? `الشركة / المؤسسة: ${form.companyName.trim()}` : '',
        form.contactName.trim() ? `اسم المسؤول: ${form.contactName.trim()}` : '',
        form.phone.trim() ? `الهاتف: ${form.phone.trim()}` : '',
        form.email.trim() ? `البريد الإلكتروني: ${form.email.trim()}` : '',
        `نوع الخدمة: ${form.serviceType}`,
        form.mealCount.trim() ? `عدد الوجبات: ${form.mealCount.trim()}` : '',
        `التكرار المطلوب: ${form.frequency}`,
        form.message.trim() ? `رسالة إضافية: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (lang === 'en') {
      return [
        'Corporate Quotation Request — Dar Meknassia Catering',
        form.companyName.trim() ? `Company: ${form.companyName.trim()}` : '',
        form.contactName.trim() ? `Contact Person: ${form.contactName.trim()}` : '',
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : '',
        form.email.trim() ? `Email: ${form.email.trim()}` : '',
        `Service Type: ${form.serviceType}`,
        form.mealCount.trim() ? `Number of Meals: ${form.mealCount.trim()}` : '',
        `Frequency: ${form.frequency}`,
        form.message.trim() ? `Additional Message: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Demande de devis professionnel — Traiteur Dar Meknassia',
      form.companyName.trim() ? `Entreprise : ${form.companyName.trim()}` : '',
      form.contactName.trim() ? `Responsable : ${form.contactName.trim()}` : '',
      form.phone.trim() ? `Téléphone : ${form.phone.trim()}` : '',
      form.email.trim() ? `E-mail : ${form.email.trim()}` : '',
      `Type de prestation : ${form.serviceType}`,
      form.mealCount.trim() ? `Nombre de repas souhaités : ${form.mealCount.trim()}` : '',
      `Fréquence souhaitée : ${form.frequency}`,
      form.message.trim() ? `Message complémentaire : ${form.message.trim()}` : '',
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

  return (
    <div className="pt-24 lg:pt-28 bg-[#1E0A36] text-white">
      <section className="relative py-16 lg:py-24 border-b border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal immediate>
              <div className="flex items-center gap-2.5 text-xs tracking-[0.24em] uppercase text-[#E5C76B] font-medium mb-4">
                <Building2 className="w-4 h-4" />
                <span>{copy.corporatePageKicker}</span>
              </div>
            </Reveal>
            <LineReveal immediate delay={0.05}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight [text-wrap:balance]">
                {copy.corporatePageTitle}
              </h1>
            </LineReveal>
            <PurpleRuleReveal immediate tone="lavender" delay={0.18} className="max-w-[200px] mt-6" />
            <Reveal immediate delay={0.14}>
              <p className="mt-6 text-base sm:text-lg text-[#E4DAF5] leading-relaxed max-w-2xl">
                {copy.corporatePageSubtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F2] text-[#220E3A] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-14">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#220E3A] [text-wrap:balance]">
              {copy.corporateApproachTitle}
            </h2>
            <PurpleRuleReveal tone="purple" className="max-w-[140px] mt-5" />
            <p className="mt-5 text-base sm:text-lg text-[#4D3866] leading-relaxed">
              {copy.corporateApproachText}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_SECTORS.map((sector, idx) => (
              <ScrollDepth3D key={sector.titleFr} depth="subtle" className="h-full">
                <TiltCard3D maxTilt={5} glareTone="gold" className="h-full">
                  <div className="h-full p-7 bg-white border border-[#DFD2EE] hover:border-[#D4AF37] shadow-[0_12px_32px_rgba(30,10,54,0.06)] transition-colors">
                    <span className="text-xs font-mono text-[#D4AF37] font-semibold tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl text-[#220E3A] mt-2">
                      {pickLang(lang, sector.titleFr, sector.titleEn, sector.titleAr)}
                    </h3>
                    <p className="mt-3 text-sm text-[#4D3866] leading-relaxed">
                      {pickLang(lang, sector.descFr, sector.descEn, sector.descAr)}
                    </p>
                  </div>
                </TiltCard3D>
              </ScrollDepth3D>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[#1E0A36] text-white py-20 lg:py-28 border-t border-[#D4AF37]/25 overflow-hidden">
        <FloatingLattice3D />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-[#E5C76B] mb-3">
              {copy.corporatePageKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white">
              {copy.corporateFormTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#E4DAF5]">
              {copy.corporateFormSubtitle}
            </p>
          </Reveal>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#2B104C]/95 border border-[#D4AF37]/35 shadow-[0_24px_60px_rgba(10,3,22,0.45)] p-6 sm:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                  {pickLang(
                    lang,
                    "Nom de l'entreprise *",
                    'Company Name *',
                    'اسم الشركة / المؤسسة *'
                  )}
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                />
                {errors.companyName && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.companyName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                  {pickLang(
                    lang,
                    'Nom du responsable *',
                    'Contact Person *',
                    'اسم المسؤول *'
                  )}
                </label>
                <input
                  type="text"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                />
                {errors.contactName && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.contactName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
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
                  className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                  {pickLang(
                    lang,
                    'Adresse e-mail *',
                    'Email Address *',
                    'البريد الإلكتروني المهني *'
                  )}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="contact@entreprise.ma"
                  className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                  {pickLang(
                    lang,
                    'Type de prestation *',
                    'Service Type *',
                    'نوع الخدمة المطلوبة *'
                  )}
                </label>
                <select
                  value={form.serviceType}
                  onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                  className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                    {pickLang(
                      lang,
                      'Nombre de repas *',
                      'Number of Meals *',
                      'عدد الوجبات *'
                    )}
                  </label>
                  <input
                    type="number"
                    min="1"
                    dir="ltr"
                    value={form.mealCount}
                    onChange={(e) => setForm({ ...form, mealCount: e.target.value })}
                    className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white tabular-nums focus:border-white focus:outline-none"
                  />
                  {errors.mealCount && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.mealCount}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                    {pickLang(
                      lang,
                      'Fréquence souhaitée',
                      'Desired Frequency',
                      'التكرار المطلوب'
                    )}
                  </label>
                  <select
                    value={form.frequency}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                    className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
                  >
                    {frequencyOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#E9DDFC] mb-2">
                {pickLang(
                  lang,
                  'Message complémentaire',
                  'Additional Message',
                  'رسالة إضافية'
                )}
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={pickLang(
                  lang,
                  'Précisez vos horaires, contraintes alimentaires ou lieu de livraison...',
                  'Share delivery hours, dietary preferences, or site location...',
                  'تفاصيل التوصيل، الأوقات المفضلة، أو أي متطلبات خاصة...'
                )}
                className="w-full px-4 py-3 bg-[#280F47] border border-[#C4A7F5]/35 text-base sm:text-sm text-white focus:border-white focus:outline-none"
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
                  className="btn-luxury-gold inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-semibold tracking-wide w-full sm:w-auto"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {pickLang(
                      lang,
                      'Préparer la demande de devis',
                      'Prepare Corporate Quote Request',
                      'إعداد طلب عرض السعر المهني'
                    )}
                  </span>
                </button>
              </div>

              <p className="text-xs text-[#E4DAF5]/75 leading-relaxed">
                {copy.submissionNotice}
              </p>
            </div>

            {submittedSummary && (
              <div className="mt-6 p-5 bg-[#280F47] border border-[#C4A7F5]/60 space-y-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#D8C3FF]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {pickLang(
                      lang,
                      'Votre demande professionnelle est enregistrée :',
                      'Your corporate inquiry summary is ready:',
                      'ملخص طلبكم المهني جاهز:'
                    )}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap text-xs text-[#E4DAF5] font-body leading-relaxed bg-[#34155A] p-4 border border-[#C4A7F5]/25">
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#280F47] text-xs font-semibold hover:bg-[#EFE8FF] transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? copy.copied : copy.copySummary}</span>
                  </button>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C4A7F5]/55 text-white text-xs font-semibold hover:border-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D8C3FF]" />
                    <span dir="ltr" className="tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
