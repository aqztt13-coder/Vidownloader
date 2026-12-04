import { useState } from 'react';
import {
  ChevronDown,
  ClipboardCheck,
  Copy,
  Download,
  Film,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { PlatformId } from '../types/video';
import { SUPPORTED_PLATFORMS } from '../utils/urlParser';
import { PlatformIcon } from './PlatformIcon';

interface LandingSectionsProps {
  onSelectPlatformSample: (platformId: PlatformId) => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'انسخ الرابط',
    description: 'افتح تطبيق أو موقع المنصة التي تشاهد عليها المقطع وانسخ رابط المشاركة الخاص بالفيديو.',
    icon: Copy,
  },
  {
    number: '02',
    title: 'الصق الرابط',
    description: 'اضغط على زر "لصق" في شريط التحميل بالأعلى ليتعرف Vidownloader على المنصة تلقائياً.',
    icon: ClipboardCheck,
  },
  {
    number: '03',
    title: 'اختر الجودة وحمّل',
    description: 'اختر الدقة المناسبة لك من 360p حتى 4K أو استخرج الصوت بصيغة MP3 واضغط تنزيل.',
    icon: Download,
  },
];

const GRID_PLATFORM_IDS: ReadonlySet<PlatformId> = new Set([
  'youtube',
  'tiktok',
  'instagram',
  'facebook',
  'twitter',
  'pinterest',
  'reddit',
  'vimeo',
]);

const FEATURES = [
  {
    title: 'سرعة فائقة',
    description: 'معالجة فورية للروابط وتجهيز ملفات الفيديو والصوت في ثوانٍ معدودة دون انتظار.',
    icon: Zap,
    accentClass: 'text-cyan-500 dark:text-cyan-400',
  },
  {
    title: 'جودة 4K وصوت MP3',
    description: 'تحميل الفيديو بدقة تصل إلى 4K Ultra HD أو استخراج الصوت بصيغة MP3 حتى 320kbps.',
    icon: Film,
    accentClass: 'text-indigo-500 dark:text-indigo-400',
  },
  {
    title: 'بدون علامة مائية',
    description: 'حفظ مقاطع TikTok وInstagram Reels صافية تماماً بدون شعارات أو علامات مزعجة.',
    icon: Sparkles,
    accentClass: 'text-emerald-600 dark:text-[#4EDEA3]',
  },
  {
    title: 'آمن على جميع الأجهزة',
    description: 'مجاني بالكامل دون تسجيل دخول، ويعمل بسلاسة على الهواتف والأجهزة اللوحية والحواسيب.',
    icon: ShieldCheck,
    accentClass: 'text-indigo-500 dark:text-cyan-400',
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'هل استخدام Vidownloader مجاني بالكامل؟',
    answer:
      'نعم، الخدمة مجانية 100% دون أي رسوم خفية أو اشتراكات شهرية، ويمكنك تحميل عدد غير محدود من الفيديوهات يومياً.',
  },
  {
    id: 'faq-2',
    question: 'هل يضيف الموقع علامة مائية على فيديوهات TikTok أو Instagram؟',
    answer:
      'لا، يقوم Vidownloader بجلب النسخة الأصلية النظيفة من الفيديو بدون أي علامة مائية أو شعار للتطبيق.',
  },
  {
    id: 'faq-3',
    question: 'ما هي الجودات والصيغ المدعومة للتحميل؟',
    answer:
      'ندعم صيغة MP4 للفيديو بدقات متعددة تشمل 4K Ultra HD و1080p و720p و480p و360p، بالإضافة إلى استخراج الصوت بصيغة MP3 بجودات 320kbps و192kbps و128kbps.',
  },
  {
    id: 'faq-4',
    question: 'هل أحتاج إلى تثبيت تطبيق أو إضافة للمتصفح؟',
    answer:
      'لا تحتاج لتثبيت أي برامج أو إضافات. يعمل Vidownloader مباشرة من متصفح الويب على الهواتف الذكية وأجهزة الكمبيوتر.',
  },
  {
    id: 'faq-5',
    question: 'أين يتم حفظ الفيديوهات بعد تنزيلها؟',
    answer:
      'تُحفظ الملفات تلقائياً في مجلد "التنزيلات" (Downloads) الافتراضي على جهازك، كما يمكنك مراجعة آخر عمليات التحميل من نافذة "سجل التنزيلات" في الأعلى.',
  },
];

export function LandingSections({ onSelectPlatformSample }: LandingSectionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const gridPlatforms = SUPPORTED_PLATFORMS.filter((p) => GRID_PLATFORM_IDS.has(p.id));

  return (
    <>
      {/* Supported Platforms Grid */}
      <section
        id="platforms"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-200 dark:border-[#1F2937]"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#EEF0FE] mb-2.5">
            المنصات المدعومة
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A8ABB7]">
            اختر أي منصة لتجربة رابط فوري أو الصق رابطك الخاص في الأعلى
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {gridPlatforms.map((platform) => (
            <button
              key={platform.id}
              type="button"
              onClick={() => onSelectPlatformSample(platform.id)}
              className="group h-full min-w-0 text-start flex flex-col items-start justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] hover:border-indigo-400 dark:hover:border-cyan-500/60 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <div className="w-full flex items-center justify-between gap-2 min-w-0">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-100 dark:bg-[#161E31] border border-slate-200 dark:border-[#2C303A] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
                  style={{ color: platform.accentHex }}
                >
                  <PlatformIcon platform={platform.id} className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-400 dark:text-[#7E869B] group-hover:text-indigo-500 dark:group-hover:text-cyan-400 whitespace-nowrap shrink-0">
                  جرّب الآن
                </span>
              </div>
              <div className="w-full min-w-0">
                <span className="block text-sm sm:text-base font-bold text-slate-900 dark:text-[#EEF0FE] group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                  {platform.name}
                </span>
                <p className="text-xs text-slate-600 dark:text-[#A8ABB7] mt-0.5 line-clamp-2 break-words">
                  {platform.arLabel}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-200 dark:border-[#1F2937]"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#EEF0FE] mb-2.5">
            كيفية الاستخدام
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A8ABB7]">
            ثلاث خطوات بسيطة تفصلك عن حفظ أي فيديو على جهازك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {HOW_IT_WORKS_STEPS.map((step) => {
            const StepIcon = step.icon;
            return (
              <article
                key={step.number}
                className="h-full min-w-0 rounded-2xl bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-l from-indigo-600 to-cyan-600 flex items-center justify-center text-white font-mono text-sm font-bold tabular-nums shadow-md shadow-indigo-500/20 shrink-0">
                    {step.number}
                  </span>
                  <StepIcon className="w-5 h-5 text-slate-400 dark:text-[#7E869B] shrink-0" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5 min-w-0">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#EEF0FE] break-words">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-[#A8ABB7] leading-relaxed break-words">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why Vidownloader? Features */}
      <section
        id="features"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-200 dark:border-[#1F2937]"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#EEF0FE] mb-2.5">
            لماذا Vidownloader؟
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A8ABB7]">
            أداء موثوق وتجربة استخدام مصممة لتكون الأسرع والأكثر أماناً
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="h-full min-w-0 rounded-2xl bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] p-6 flex flex-col gap-3"
              >
                <div className={`w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#161E31] border border-slate-200 dark:border-[#2C303A] flex items-center justify-center shrink-0 ${feature.accentClass}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#EEF0FE] break-words">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#A8ABB7] leading-relaxed break-words">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-200 dark:border-[#1F2937]"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#EEF0FE] mb-2.5">
            الأسئلة الشائعة
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A8ABB7]">
            إجابات سريعة على أكثر الاستفسارات شيوعاً حول التحميل والصيغ المتاحة
          </p>
        </div>

        <div className="w-full max-w-3xl mx-auto flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] overflow-hidden transition-colors min-w-0"
              >
                <button
                  type="button"
                  id={`${item.id}-btn`}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start text-sm sm:text-base font-bold text-slate-900 dark:text-[#EEF0FE] hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-500 min-w-0"
                >
                  <span className="min-w-0 break-words">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-500 dark:text-cyan-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`${item.id}-panel`}
                  role="region"
                  aria-labelledby={`${item.id}-btn`}
                  hidden={!isOpen}
                  className="px-5 pb-4 text-sm text-slate-600 dark:text-[#A8ABB7] leading-relaxed border-t border-slate-100 dark:border-[#1F2937]/70 pt-3 break-words"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-[#1F2937] bg-white/70 dark:bg-[#131A2A]/50">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-l from-indigo-500 to-cyan-500 flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-white" aria-hidden="true" />
              </span>
              <span className="text-base font-extrabold text-slate-900 dark:text-[#EEF0FE]">Vidownloader</span>
            </div>

            <nav aria-label="روابط سريعة" className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-600 dark:text-[#A8ABB7]">
              <a href="#top" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap">
                الرئيسية
              </a>
              <a href="#platforms" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap">
                المنصات المدعومة
              </a>
              <a href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap">
                كيفية الاستخدام
              </a>
              <a href="#faq" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap">
                الأسئلة الشائعة
              </a>
            </nav>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-[#9AA3B8] text-center md:text-end">
              © 2026 Vidownloader. جميع الحقوق محفوظة.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#1F2937] text-center">
            <p className="text-xs text-slate-500 dark:text-[#7E869B] leading-relaxed max-w-3xl mx-auto break-words">
              إخلاء مسؤولية: هذا التطبيق مخصص للاستخدام الشخصي والتعليمي فقط. يرجى احترام حقوق الملكية الفكرية وقوانين النشر الخاصة بكل منصة وعدم إعادة توزيع المحتوى المحمي دون إذن أصحابه.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
