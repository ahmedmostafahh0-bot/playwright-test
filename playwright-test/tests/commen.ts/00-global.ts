import { test, expect } from "@playwright/test";

export const dataTest = {
  loginPage: {
    phoneInput: 'input[placeholder="XXX XXX XXX XX"]',
    phoneNumber: "01094940289",
    phoneNumberNot: "01095950289",
    loginButton: 'button:has-text("تسجيل الدخول")',
    loginButtonName: "تسجيل الدخول",
  },

  otpPage: {
    otpInput: 'input[name="code"]',
    otpCode: "1111",
    submitButton: 'button:has-text("إرسال")',
    submitButtonName: "إرسال",
    heading: "أدخل رمز التحقق",
    otpMessage:
      "تم إرسال رمز التحقق (OTP) إلى رقم الواتساب الخاص بك 01094940289",
  },
};

export const SELECTORS = {
  // ==========================================
  // 1. الـ Logo (شعار الموقع)
  // ==========================================
  logo: 'img[alt="main-logo"]',

  // ==========================================
  // 2. الـ Menu Bar (القائمة العلوية)
  // ==========================================
  menu: {
    // روابط الـ Menu الرئيسية
    homeLink: 'a[href="/egypt-ar"]',
    marketLink: 'a[href="/egypt-ar/products"]',
    contactLink: 'a[href="/egypt-ar/contact-us"]',
    // additional header quick links
    categoriesLink:
      'a.text-xl.font-bold.text-white.cursor-pointer[href="/products"]:has-text("فئات المنتجات")',
    aboutMrkoonLink:
      'a.text-xl.font-bold.text-white.cursor-pointer:has-text("معلومات عن مركون")',
    helpLink:
      'a.text-xl.font-bold.text-white.cursor-pointer:has-text("المساعدة")',

    // ===== "عن مركون" – القائمة المنسدلة =====
    // trigger (اللي بتضغط عليه عشان تفتح القائمة)
    aboutDropdownTrigger:
      "div.text-white.lg\\:text-primary-foreground.text-sm.font-medium",

    // the three menu options visible in the open dropdown
    thethree:
      'div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("اعرف عننا"), div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("الأسئلة الشائعة"), div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("كن شريكاً")',

    // ===== الروابط اللي جوه القائمة المنسدلة =====
    // استخدمنا first() عشان ناخد أول عنصر في الصفحة (اللي في المنيو مش الفوتر)
    aboutLinks: {
      // "اعرف عننا" – أول عنصر في الصفحة
      aboutUs: 'div:has-text("اعرف عننا"):first',

      // "الأسئلة الشائعة" – أول عنصر في الصفحة
      faq: 'div:has-text("الأسئلة الشائعة"):first',

      // "كن شريكاً" – أول عنصر في الصفحة
      partner: 'div:has-text("كن شريكاً"):first',
    },
    // specific header button (hidden on mobile)
    menuloinButton:
      "body > div.flex.flex-col.min-h-screen > div.relative > div > div > div.flex.items-center.gap-2.md\\:gap-4 > div.hidden.md\\:block > button",
  },

  // ==========================================
  // 3. الـ Footer (القائمة السفلية)
  // ==========================================
  footer: {
    // الروابط اللي في الفوتر (نفس الروابط لكن في مكان مختلف)
    container: ".bg-primary-foreground",
    aboutUsfooter: "اعرف عننا",
    faqfooter: "الأسئلة الشائعة",
    contactfooter: "تواصل معنا",
    partner: 'footer div:has-text("كن شريكاً")',
    // additional footer linkss
    // footer brand/copyright/social fixture selectors
    footerLogo: 'img[alt="footer-logo"]',
    facebookIcon:
      'img[alt="https://www.facebook.com/Mrkoonapp?mibextid=ZbWKwL icon"]',
    instagramIcon:
      'img[alt="https://www.instagram.com/mrkoonapp?igsh=MXNsNWJlbzBqY3N0ZQ== icon"]',
    linkedInIcon:
      'img[alt="https://www.linkedin.com/company/mrkoon2030/ icon"]',
  },
};
