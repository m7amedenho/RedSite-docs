import type { Metadata } from "next";
import { DeleteAccountLahzaClient } from "../../_components/delete-account-lahza-client";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "طلب حذف حساب وبيانات تطبيق لحظة (Lahza) | Red Technology",
  description:
    "السياسة الرسمية وخطوات طلب حذف حساب وبيانات تطبيق لحظة - فواتير ومبيعات للمطور Red Technology خلال يومين عمل عبر البريد m7amedenho@hotmail.com.",
  alternates: {
    canonical: absoluteUrl("/delete-account-lahza"),
  },
  openGraph: {
    title: "طلب حذف حساب وبيانات تطبيق لحظة (Lahza) | Red Technology",
    description:
      "السياسة الرسمية وخطوات طلب حذف حساب وبيانات تطبيق لحظة - فواتير ومبيعات للمطور Red Technology خلال يومين عمل ومحو البيانات نهائيًا.",
    url: absoluteUrl("/delete-account-lahza"),
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "طلب حذف حساب وبيانات تطبيق لحظة (Lahza) | Red Technology",
    description:
      "السياسة الرسمية لطلب حذف حساب وبيانات تطبيق لحظة - فواتير ومبيعات للمطور Red Technology.",
  },
};

export default function DeleteAccountLahzaPage() {
  return <DeleteAccountLahzaClient />;
}
