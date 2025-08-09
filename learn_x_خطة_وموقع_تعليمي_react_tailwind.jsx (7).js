import React, { useEffect, useCallback } from 'react';

const FEATURES = [
  'دروس مدتها 3-7 دقائق',
  'خرائط تعلم تكيُّفية',
  'تحديات يومية وبطولات أسبوعية',
  'تتبع أداء متقدم وذكاء اصطناعي يكيف المسارات',
];

export default function LearnXLanding() {
  useEffect(() => {
    console.log('LearnXLanding mounted');
    return () => console.log('LearnXLanding unmounted');
  }, []);

  const handleStart = useCallback(() => {
    console.log('ابدأ التعلم button clicked');
  }, []);

  const handleTrial = useCallback(() => {
    console.log('جرّب الإصدار المجاني clicked');
  }, []);

  const handlePremium = useCallback(() => {
    console.log('اطّلع على الباقة المدفوعة clicked');
  }, []);

  console.log('Rendering LearnXLanding component');

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">LX</div>
          <h1 className="text-xl font-semibold">Learn X</h1>
        </div>
        <nav className="flex items-center gap-4">
          <a href="#features" className="text-sm hover:underline">المميزات</a>
          <a href="#how" className="text-sm hover:underline">كيف نعلّم</a>
          <button
            type="button"
            onClick={handleStart}
            aria-label="ابدأ التعلم"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm"
          >
            ابدأ التعلم
          </button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <section>
          <h2 className="text-4xl font-extrabold leading-tight">تعلم بسرعة... وبلعب! 🎮📚</h2>
          <p className="mt-4 text-lg text-slate-700">Learn X يدمج عناصر الألعاب مع منهج تعليمي متدرِّج — دروس قصيرة، تحديات يومية، نظام نقاط ومكافآت، ومعارك تدريبية للمنافسة مع أصدقائك.</p>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleTrial}
              aria-label="جرّب الإصدار المجاني"
              className="bg-indigo-600 text-white px-5 py-3 rounded-md font-medium"
            >
              جرّب الإصدار المجاني
            </button>
            <button
              type="button"
              onClick={handlePremium}
              aria-label="اطّلع على الباقة المدفوعة"
              className="border border-indigo-600 text-indigo-600 px-5 py-3 rounded-md font-medium"
            >
              اطّلع على الباقة المدفوعة
            </button>
          </div>

          <ul id="features" className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
            {FEATURES.map((f, i) => (
              <li key={i}>• {f}</li>
            ))}
          </ul>
        </section>

        <aside className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold">نموذج لعبّة — مثال تحدي</h3>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>المستوى 3</span>
              <span>نقاط: 420</span>
            </div>
            <div className="mt-4 bg-slate-100 rounded-md p-4">
              <p className="text-slate-800">اختر الترجمة الصحيحة: <strong>Bonjour</strong></p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" className="py-2 rounded bg-white border" onClick={() => console.log('Answer selected: مرحباً')}>مرحباً</button>
                <button type="button" className="py-2 rounded bg-white border" onClick={() => console.log('Answer selected: وداعاً')}>وداعاً</button>
                <button type="button" className="py-2 rounded bg-white border" onClick={() => console.log('Answer selected: نعم')}>نعم</button>
                <button type="button" className="py-2 rounded bg-white border" onClick={() => console.log('Answer selected: لا')}>لا</button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <section className="max-w-6xl mx-auto px-6 py-8">
        <h3 className="text-lg font-semibold">خريطة تطوير سريعة (MVP)</h3>
        <ol className="list-decimal list-inside mt-3 text-slate-700">
          <li>نظام مستخدمين + مصادقة (Email / Google / Apple)</li>
          <li>محتوى دروس قابل للتوسيع — دروس قصيرة مع أسئلة تفاعلية</li>
          <li>نظام نقاط ومكافآت + شريط تقدم مرئي</li>
          <li>لوحة قيادة للمعلّم/المبدع لتحميل الدورات</li>
          <li>لوحة تحليلات مبسطة — تتبع تعلم المُستخدم</li>
        </ol>

        <p className="mt-6 text-sm text-slate-600">هل تريد أضيف الآن: خطة قاعدة بيانات (Firebase/Firestore)، أو ملف Node.js للـ backend، أو صفحات React إضافية (درس، تحدي، البروفايل)؟</p>
      </section>
    </div>
  );
}
