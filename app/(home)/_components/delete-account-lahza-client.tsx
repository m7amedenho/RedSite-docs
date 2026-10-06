"use client";

import { useState } from "react";
import Link from "next/link";

type Lang = "ar" | "en";

export function DeleteAccountLahzaClient() {
  const [lang, setLang] = useState<Lang>("ar");
  const [copied, setCopied] = useState(false);

  const email = "m7amedenho@hotmail.com";
  const subjectAr = "طلب حذف حساب تطبيق لحظة";
  const subjectEn = "Lahza Account Deletion Request";

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    lang === "ar" ? subjectAr : subjectEn
  )}&body=${encodeURIComponent(
    lang === "ar"
      ? "أرغب في حذف حسابي وبياناتي نهائياً من تطبيق لحظة.\nالبريد الإلكتروني المسجل: \nاسم المتجر/النشاط: "
      : "I request the permanent deletion of my account and data from Lahza app.\nRegistered Email: \nBusiness/Store Name: "
  )}`;

  function handleCopy() {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <main
      className="simple-delete-page"
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="simple-delete-card">
        {/* Top Header */}
        <div className="simple-delete-top">
          <Link href="/" className="simple-back">
            {lang === "ar" ? "← الرئيسية" : "← Home"}
          </Link>
          <div className="simple-lang-toggle">
            <button
              type="button"
              className={lang === "ar" ? "active" : ""}
              onClick={() => setLang("ar")}
            >
              عربي
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              English
            </button>
          </div>
        </div>

        {/* Title */}
        <h1>
          {lang === "ar"
            ? "حذف حساب تطبيق لحظة"
            : "Delete Lahza App Account"}
        </h1>

        {/* Direct Instruction */}
        <div className="simple-instruction-box">
          {lang === "ar" ? (
            <p className="main-instruction">
              لحذف حسابك وكل بياناتك نهائياً من تطبيق{" "}
              <strong>لحظة - فواتير ومبيعات</strong>، يُرجى إرسال رسالة بريد
              إلكتروني إلى:
            </p>
          ) : (
            <p className="main-instruction">
              To permanently delete your account and all associated data from the{" "}
              <strong>Lahza - Invoices & Sales</strong> app, please send an email
              to:
            </p>
          )}

          <div className="email-display-wrap">
            <a href={mailtoHref} className="email-highlight" dir="ltr">
              {email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="copy-btn"
              title={lang === "ar" ? "نسخ الإيميل" : "Copy email"}
            >
              {copied
                ? lang === "ar"
                  ? "✓ تم النسخ"
                  : "✓ Copied"
                : lang === "ar"
                ? "نسخ"
                : "Copy"}
            </button>
          </div>

          <p className="sub-instruction">
            {lang === "ar" ? (
              <>
                من نفس البريد الإلكتروني المسجل في التطبيق، واكتب في عنوان
                الرسالة:
                <br />
                <span className="subject-badge">({subjectAr})</span>
              </>
            ) : (
              <>
                From the same email address registered in the app, with the
                subject line:
                <br />
                <span className="subject-badge">({subjectEn})</span>
              </>
            )}
          </p>

          <div className="timeframe-note">
            ⏱{" "}
            {lang === "ar"
              ? "العملية بتستغرق يومين عمل (48 ساعة) وسيتم تأكيد الحذف فور اكتماله."
              : "The process takes 2 business days (48 hours). You will receive a confirmation once completed."}
          </div>

          <div className="cta-action">
            <a href={mailtoHref} className="mail-now-btn">
              ✉️{" "}
              {lang === "ar"
                ? "إرسال البريد الإلكتروني الآن"
                : "Send Email Request Now"}
            </a>
          </div>
        </div>

        {/* Small Print / Terms & Conditions */}
        <footer className="simple-terms-footer">
          <h4>
            {lang === "ar"
              ? "الشروط والأحكام وسياسة مسح البيانات:"
              : "Terms, Conditions & Data Deletion Policy:"}
          </h4>
          <ul>
            {lang === "ar" ? (
              <>
                <li>
                  <strong>تنبيه هام:</strong> البيانات المحذوفة لا يمكن
                  استرجاعها نهائياً. بمجرد إتمام الحذف ومسح البيانات من
                  خوادمنا، يتم إتلاف السجلات تماماً ولا يمكن استعادة الحساب أو
                  الفواتير السابقة أو الأصناف المسجلة.
                </li>
                <li>
                  يشمل الحذف النهائي: بيانات تسجيل الدخول والمصادقة، سجلات
                  الفواتير والمبيعات، الأصناف والمخزون، بيانات العملاء
                  والموردين، ومعرفات الأجهزة المرتبطة بالحساب.
                </li>
                <li>
                  يُشترط إرسال الطلب من البريد الإلكتروني المسجل نفسه للتحقق من
                  ملكية الحساب وحماية بياناتك من أي طلبات حذف غير مصرح بها.
                </li>
                <li>
                  تطبيق لحظة - فواتير ومبيعات (Lahza) · المطوّر: Red Technology
                  (م. محمد حامد) · وفق معايير أمان البيانات في Google Play.
                </li>
              </>
            ) : (
              <>
                <li>
                  <strong>Important Notice:</strong> Deleted data cannot be
                  recovered under any circumstances. Once deleted, all account
                  records, prior invoices, and stock logs are permanently erased
                  and cannot be restored.
                </li>
                <li>
                  Permanent deletion includes: login credentials, sales invoices,
                  inventory items, customer ledgers, and device identifiers.
                </li>
                <li>
                  Requests must originate from the registered email address to
                  verify account ownership and prevent unauthorized deletion.
                </li>
                <li>
                  Lahza - Invoices & Sales App · Developer: Red Technology
                  (Mohamed Hamed) · Compliant with Google Play Data Safety
                  standards.
                </li>
              </>
            )}
          </ul>
        </footer>
      </div>
    </main>
  );
}
