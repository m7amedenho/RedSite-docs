
import { Localized } from "./localized";
import Image from 'next/image';

export function SecurityMarks() {
  return <Localized><aside className="security-marks" aria-labelledby="security-marks-title" data-reveal>
    <div className="security-marks-images">
      <Image src="/product/iso-27001-transparent.png" alt="ISO 27001 — معيار إدارة أمن المعلومات" width={240} height={142} sizes="240px"/>
      <Image src="/product/gdpr-transparent.png" alt="GDPR — اللائحة العامة لحماية البيانات" width={180} height={106} sizes="180px"/>
    </div>
    <div><h3 id="security-marks-title">أمن المعلومات وحماية البيانات</h3>
      <p>شارات مرجعية من Frappe. نطاق الامتثال يعتمد على الاستضافة وإعدادات التشغيل والعقد، ولا تمثل هذه الشارات شهادة اعتماد لـ Red Technology.</p>
      <a href="https://frappe.io/cloud/security" target="_blank" rel="noopener noreferrer">اطّلع على معلومات الأمان لدى Frappe</a>
    </div>
  </aside></Localized>;
}
