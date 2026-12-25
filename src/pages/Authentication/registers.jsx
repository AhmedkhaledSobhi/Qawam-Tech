import { useState } from "react";
import logo from '../../assets/images/favicon.svg';

import { ArrowLeft, BarChart3, Lock, Mail, Settings, ShieldCheck } from 'lucide-react';

/* QAWAM TECH — Login / Register (flat colors, no gradient, RTL Arabic) */
// const NAVY = "#071E4A";
// const NAVY = "#1E3A5F";
// const NAVY = "#01163f";
const NAVY = "";
const TEAL = "#00A6A6";
// const TEAL = "#2A9D8F"; 

const stats = [
  [BarChart3, 'تحليلات دقيقة'],
  [ShieldCheck, 'أمان عالي'],
  [Settings, 'أداء أسرع'],
];

function SidePanel({ mode }) {
  return (
    <aside className="hidden lg:flex w-[35%] flex-col justify-between p-10 text-white bg-navy" style={{ background: NAVY }}>
      <div className="text-center mt-10">
        <img src={logo} alt="QAWAM" className="w-24 h-24 mx-auto rounded-3xl bg-white p-2" />
        <h2 className="mt-8 text-3xl font-bold leading-snug">
          {mode === "login" ? <>منصة ذكية<br />لإدارة أعمالك بثقة</> : <>انضم إلى<br />
            QAWAM<span className="me-2" style={{ color: TEAL }}>TECH</span> الآن
          </>}
        </h2>
        <div className="w-12 h-1 mx-auto my-5 rounded" style={{ background: TEAL }} />
        <p className="text-white/75 leading-relaxed">
          {mode === "login"
            ? "حلول برمجية متكاملة تساعدك على متابعة الأداء، تحليل البيانات، واتخاذ قرارات أفضل."
            : "أنشئ حسابك وابدأ رحلتك نحو إدارة أعمالك بكفاءة واحترافية أكبر."}
        </p>
      <div className="mt-8 w-full">
        <ul className="mt-16 grid grid-cols-3 divide-x divide-white/20 text-xs">
          {stats.map(([Icon, text]) => (
            <li key={text} className="flex flex-col items-center gap-2"><Icon className="size-7" />{text}</li>
          ))}
        </ul>
      </div>
      </div>
      <p className="text-center tracking-[0.3em] text-white/60 text-xs">QAWAM TECH •</p>
    </aside>
  );
}

const inputCls =
  "w-full border border-[#DCE6EF] rounded-xl px-4 py-3 outline-none focus:border-[#00A6A6] placeholder:text-[#9AA9BC]";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const isLogin = mode === "login";

  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-[#EEF2F6] p-4 font-[Almarai]">
      <div className="flex w-full max-w-5xl bg-white rounded-[28px] overflow-hidden shadow-2xl">
        <SidePanel mode={mode} />

        <main className="flex-1 p-8 lg:p-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold" style={{ color: NAVY }}>
              <span style={{ color: TEAL }}>TECH</span>QAWAM
              <img src={logo} alt="" className="w-9 h-9" />
            </div>
            <button className="border border-[#DCE6EF] rounded-lg px-3 py-1.5 text-sm text-[#5B6B7F]">🌐 العربية ▾</button>
          </div>

          <h1 className="mt-10 text-3xl font-bold" style={{ color: NAVY }}>
            {isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}
          </h1>
          <p className="mt-2 text-[#5B6B7F]">
            {isLogin ? "مرحباً بعودتك! سجل دخولك للمتابعة إلى لوحة التحكم." : "أنشئ حسابك مجاناً وابدأ باستخدام المنصة."}
          </p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-semibold" style={{ color: NAVY }}>الاسم الكامل</span>
                  <input placeholder="أدخل اسمك الكامل" className={`${inputCls} mt-2`} />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold" style={{ color: NAVY }}>اسم الشركة</span>
                  <input placeholder="أدخل اسم الشركة" className={`${inputCls} mt-2`} />
                </label>
              </div>
            )}

            <div className={!isLogin ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-5"}>
              <label className="block">
                <span className="text-sm font-semibold" style={{ color: NAVY }}>البريد الإلكتروني</span>
                <input type="email" dir="ltr" placeholder="example@qawamtech.com" className={`${inputCls} mt-2 text-left`} />
              </label>
              <label className="block">
                <span className="text-sm font-semibold" style={{ color: NAVY }}>كلمة المرور</span>
                <div className="relative mt-2">
                  <input type={showPass ? "text" : "password"} placeholder="••••••••••" className={inputCls} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5B6B7F]">👁</button>
                </div>
              </label>
            </div>

            {isLogin ? (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-[#5B6B7F]">
                  <input type="checkbox" className="accent-[#071e4a] w-4 h-4" /> تذكرني
                </label>
                <a href="#" style={{ color: TEAL }}>نسيت كلمة المرور؟</a>
              </div>
            ) : (
              <label className="flex items-center gap-2 text-sm text-[#5B6B7F]">
                  <input type="checkbox" className=" rounded border border-[#071e4a] accent-[#071e4a] w-4 h-4" />
                أوافق على <a href="#" style={{ color: TEAL }}>الشروط والأحكام</a> و
                <a href="#" style={{ color: TEAL }}>سياسة الخصوصية</a>
              </label>
            )}

            <button className="w-full py-3.5 rounded-xl text-white font-bold hover:opacity-90" style={{ background: TEAL }}>
              {isLogin ? "تسجيل الدخول ←" : "إنشاء الحساب ←"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5B6B7F]">
            {isLogin ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"}{" "}
            <button onClick={() => setMode(isLogin ? "register" : "login")} className="font-bold" style={{ color: TEAL }}>
              {isLogin ? "إنشاء حساب جديد" : "تسجيل الدخول"}
            </button>
          </p>

          {/* {isLogin && (
            <>
              <div className="flex items-center gap-4 my-6 text-sm text-[#9AA9BC]">
                <span className="flex-1 h-px bg-[#DCE6EF]" /> أو تابع عبر <span className="flex-1 h-px bg-[#DCE6EF]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="border border-[#DCE6EF] rounded-xl py-3 font-semibold">G&nbsp; Google</button>
                <button className="border border-[#DCE6EF] rounded-xl py-3 font-semibold">&nbsp; Apple</button>
              </div>
            </>
          )} */}

          <p className="mt-10 text-center text-xs text-[#9AA9BC]">جميع الحقوق محفوظة © 2026 QAWAM TECH.</p>
        </main>
      </div>
    </div>
  );
}
