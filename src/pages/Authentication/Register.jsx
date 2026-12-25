import React, { useState } from 'react';
import logo from '../../assets/images/favicon.svg';
import { BarChart3, ChevronLeft, ChevronRight, Lock, Mail, MoveLeft, MoveRight, Phone, ShieldCheck, UserRound, Users } from 'lucide-react';

import FormInput from '@/components/ui/form-input';
import { useTranslation } from 'react-i18next';
import * as Yup from "yup";
import i18next from "i18next";
import { Formik } from 'formik';
import { useNavigate } from 'react-router';
export default function Register() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const features = [
    [BarChart3, t("auth.registers.smartReports"), t("auth.registers.realTimeTracking")],
    [Users, t("auth.registers.teamCollaboration"), t("auth.registers.workAnywhere")],
    [ShieldCheck, t("auth.registers.secureEncryptedData"), t("auth.registers.completeProtection")],
  ];

  const countries = [
    { id: "1", code: "🇸🇦 966", regex: /^5\d{8}$/, length: 9 },
    { id: "2", code: "🇪🇬 20", regex: /^1[0125]\d{8}$/, length: 10 },
    { id: "3", code: "🇦🇪 971", regex: /^5\d{8}$/, length: 9 },
    { id: "4", code: "🇰🇼 965", regex: /^[569]\d{7}$/, length: 8 },
  ];

  const [lang, setLang] = useState(
    localStorage.getItem("I18N_LANGUAGE") || i18n.language || "en"
  );
  const changeLanguageAction = (lang) => {
    i18n.changeLanguage(lang);
    i18next.changeLanguage(lang);
    localStorage.setItem("I18N_LANGUAGE", lang);
    setLang(lang);
  };

  document.title = t("auth.registers.title");
  return (
    <div dir={i18n.dir()} className="min-h-screen flex items-center justify-center bg-[#EEF2F6] p-3 font-[Almarai]">
      <div className="flex w-full full max-w-5xl bg-white rounded-[28px] overflow-hidden shadow-2xl">
        <aside className="hidden lg:flex w-[35%] flex-col justify-between p-10 text-white bg-navy" >
          <div className="text-center mt-10">
            <img src={logo} alt="QAWAM" className="w-24 h-24 mx-auto rounded-3xl bg-white p-2" />
            <h2 className="mt-8 text-3xl font-bold leading-snug">
              {t("auth.registers.badge")} <br />
              <span dir="rtl" className='me-2'>
                <span dir="ltr" className='m-2 text-teal'>ERP</span>QAWAM
              </span>
              {t("auth.registers.heading")}
            </h2>
            <div className="w-12 h-1 mx-auto my-5 rounded bg-teal"/>
            <p className="text-white/75 leading-relaxed">
              {t("auth.registers.description")}
            </p>

            <div className="my-8 w-full">
              <ul className="space-y-4 text-start">
                {features.map(([Icon, title, text]) => (
                  <li key={title} className="flex items-center  gap-3">
                    <span className="rounded-lg bg-teal p-2"><Icon className="size-6" /></span>
                    <span className='text-start'><b className="block text-sm">{title}</b><small className="text-white/70">{text}</small></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-center tracking-[0.3em] text-white/60 text-xs">
            QAWAM TECH {/* • */}
          </p>
        </aside>
        <main className="flex-1 p-8 lg:p-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-navy">
              <span dir="rtl">
                <span dir="ltr" className='ms-1 text-teal'>TECH</span>QAWAM
              </span>
              <img src={logo} alt="" className="w-9 h-9" />
            </div>
            <div
              className="text-end flex content-end items-center"
              style={{ cursor: "pointer" }}
            >
              <p className=" pe-1">{t("common.Back")}</p>
              { i18n.language === "ar" ? (
                <ChevronLeft className="size-3.5" />
              ) : (
                <ChevronRight className="size-3.5" />
              )}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className='text-center'>
              <h1 className="mt-10 text-3xl font-bold text-navy">
                {t("auth.registers.title")}
              </h1>
              <p className="mt-2 text-[#5B6B7F]">
                {t("auth.registers.description2")}
              </p>
            </div>
          </div>
          <Formik
            initialValues={{
              name: "",
              email: "",
              countryCode: "20", 
              phone: "",
              password: "",
              password_confirmation: "",
            }}
            validationSchema={Yup.object({
              name: Yup.string().required(
                `${t("auth.login.fullName")} ${t("common.required")}`
              ),
              phone: Yup.string()
                .required(`${t("common.mobileNumber")} ${ t("common.required") }`)
                .matches(
                  /^05\d{8}$/,
                  t("login.enterSaudiCorrectNumber")
                ),
              email: Yup.string()
                .matches(
                  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                  t("auth.login.EmailFormat")
                )
                .required(t("auth.login.EmailRequired")),
              password: Yup.string()
                .required(t("auth.login.passwordValidation"))
                .min(6, t("auth.login.passwordMinLength")),
              password_confirmation: Yup.string()
                .oneOf(
                  [Yup.ref("password"), null],
                  t("auth.login.PasswordDoesNotmatch")
                )
                .required(
                  t("auth.login.PasswordConfirmationRequired")
                ),
              acceptTerms: Yup.boolean().oneOf([true], t("auth.registers.acceptTermsRequired")),
            })}
            onSubmit={(values) => {
              const { countryCode, phone, acceptTerms, ...data } = values;
              const dialCode = countries.find((c) => c.id === countryCode)?.code.split(" ")[1];
              console.log({ ...data, phone: `${dialCode}${phone}` }); // استبدلها بالـ API call
            }}
          >
            {({
              handleSubmit,
              errors,
              touched,
              handleChange,
              handleBlur,
              values,
              isSubmitting,
              setFieldValue,
              resetForm,
            }) => (
              <form className="mt-8 space-y-3.5" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    label={t("auth.login.fullName")}
                    icon={UserRound}
                    type="text"
                    name="name"
                    placeholder={`${t("common.enter")} ${t("auth.login.fullName")}`}
                    required
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.name && errors.name}
                  />

                  <FormInput
                    label={t("common.mobileNumber")}
                    prefixOptions={countries}
                    prefixValue={values.countryCode}
                    onPrefixChange={(id) => {
                      setFieldValue("countryCode", id);
                      setFieldValue("phone", "");
                    }}
                    maxLength={countries.find((c) => c.id === values.countryCode)?.length}
                    type="tel"
                    icon={Phone}

                    inputMode="numeric"
                    name="phone"
                    placeholder={`${t("common.enter")} ${t("common.mobileNumber")}`}
                    required
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.phone && errors.phone}
                  />
                </div>
                <div className="grid grid-cols sm:grid-cols gap-4">
                  <FormInput
                    label={t("auth.login.email")}
                    icon={Mail}
                    type="email"
                    name="email"
                    placeholder={`${t("common.enter")} ${t("auth.login.email")}`}

                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && errors.email}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    label={t("auth.login.password")}
                    icon={Lock}
                    type="password"
                    name="password"
                    placeholder={`${t("common.enter")} ${t("auth.login.password")}`}
                    required
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.password && errors.password}
                  />
                  <FormInput
                    label={t("auth.login.confirmPassword")}
                    icon={Lock}
                    type="password"
                    name="password_confirmation"
                    placeholder={`${t("common.enter")} ${t("auth.login.confirmPassword")}`}
                    required
                    value={values.password_confirmation}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.password_confirmation && errors.password_confirmation}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-[#5B6B7F]">
                    <input 
                      type="checkbox" 
                      name="acceptTerms"
                      checked={values.acceptTerms}
                      onChange={handleChange}
                      onBlur={handleBlur} 
                      className="accent-[#071e4a] w-4 h-4" 
                    />
                    {t("auth.registers.agreeTo")}<a href="#" className='text-teal'>{t("auth.registers.termsAndConditions")}</a> 
                  </label>
                  {touched.acceptTerms && errors.acceptTerms && (
                    <p className="mt-1 text-xs text-red-500">{errors.acceptTerms}</p>
                  )}
                </div>
                <button className="w-full py-3.5 rounded-xl text-white font-bold hover:opacity-90 flex items-center justify-center bg-teal">
                  {t("auth.registers.title")}
                  {i18n.language === "ar" ? (
                    <MoveLeft className="size-4 ms-1.5" />
                  ) : (
                    <MoveRight className="size-4 ms-1.5" />
                  )}
                </button>
              </form>
            )}
          </Formik>
          <p className="mt-6 text-center text-sm text-[#5B6B7F]">
            {t("auth.registers.alreadyHaveAccount")}{" "}
            <button onClick={() => navigate("/login")} className="font-bold text-teal ms-1">
              {t("auth.login.title")}
            </button>
          </p>
          <div className="text-center my-4 items-center text-teal">
            <div className="flex justify-center items-center font-semibold cursor-pointer">
              <span
                onClick={() => changeLanguageAction("ar")}
                className={`mx-3 ${i18n.language === "ar" ? "text-teal" : "text-[#5B6B7F]"
                  }`}
              >
                العربية
              </span>

              <span className="text-[#5B6B7F]">|</span>

              <span
                onClick={() => changeLanguageAction("en")}
                className={`mx-3 ${i18n.language === "en" ? "text-teal" : "text-[#5B6B7F]"
                  }`}
              >
                English
              </span>
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-[#9AA9BC]">جميع الحقوق محفوظة © 2026 QAWAM TECH.</p>
        </main>
      </div>
    </div>
  )
}
