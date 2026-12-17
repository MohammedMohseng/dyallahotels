
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  BedDouble,
  CalendarCheck,
  ChartNoAxesCombined,
  Check,
  Cloud,
  Clock,
  Coins,
  Hotel,
  Monitor,
  Network,
  ShieldCheck,
  Users,
  Utensils,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const WHATSAPP = "https://wa.me/249125896961";
const PORTFOLIO = "https://mohamedmohseng.netlify.app";
const EMAIL = "mailto:mohammedmohseng@gmail.com";

const features = [
  {
    icon: BedDouble,
    title: "إدارة الغرف",
    description: "متابعة حالة الغرف وتحديث التوفر والإشغال بسهولة.",
  },
  {
    icon: CalendarCheck,
    title: "الحجوزات والنزلاء",
    description: "تنظيم بيانات النزلاء والحجوزات ومواعيد الوصول والمغادرة.",
  },
  {
    icon: Coins,
    title: "الحسابات والمالية",
    description: "متابعة الإيرادات والمدفوعات والمصروفات والإيصالات.",
  },
  {
    icon: Users,
    title: "الموظفون والصلاحيات",
    description: "إدارة المستخدمين وتحديد صلاحيات كل موظف.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "التقارير والإحصائيات",
    description: "تقارير واضحة لمتابعة أداء الفندق والإيرادات.",
  },
  {
    icon: Network,
    title: "تنظيم العمليات",
    description: "تسهيل التنسيق اليومي بين الاستقبال والإدارة والأقسام.",
  },
  {
    icon: Utensils,
    title: "إدارة المطبخ",
    description: "إدارة الوجبات وطلبات النزلاء ومتابعة التحضير والتسليم.",
  },
  {
    icon: ShieldCheck,
    title: "إيصالات موثقة",
    description: "إصدار إيصالات الدفع واستلام الغرف وحفظ سجل العمليات.",
  },
];

const roomStatuses = [
  { title: "متاحة", description: "جاهزة للتسجيل الفوري", color: "bg-green-500" },
  { title: "محجوزة", description: "بانتظار وصول النزيل", color: "bg-amber-500" },
  { title: "مشغولة", description: "إقامة حالية نشطة", color: "bg-blue-600" },
  { title: "تحت الصيانة", description: "خارج الخدمة مؤقتاً", color: "bg-red-500" },
];

const comparisons = [
  ["الاتصال بالإنترنت", "مطلوب للوصول السحابي", "لا يتطلب اتصالاً دائماً"],
  ["عدد الأجهزة", "أجهزة متعددة", "جهاز واحد"],
  ["إدارة البيانات", "سحابية", "محلية"],
  ["طريقة الدفع", "حسب الاتفاق والعقد", "دفعة واحدة للترخيص"],
  ["الدعم والتحديثات", "طوال مدة الاشتراك المتفق عليها", "حسب مدة الدعم بالعقد"],
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="mb-3 block text-sm font-bold text-amber-600">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-extrabold tracking-tight text-[#10192D] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-8 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#10192D] text-amber-500">
              <Hotel size={24} />
            </div>
            <span className="text-xl font-extrabold text-[#10192D]">
              Sudella
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-amber-600">الرئيسية</a>
            <a href="#features" className="hover:text-amber-600">المميزات</a>
            <a href="#rooms" className="hover:text-amber-600">إدارة الغرف</a>
            <a href="#modes" className="hover:text-amber-600">طرق التشغيل</a>
            <a href="#comparison" className="hover:text-amber-600">المقارنة</a>
          </div>

          <div className="flex items-center gap-2">
            <Button asChild className="bg-[#D97706] hover:bg-amber-700">
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                تواصل معنا
                <ArrowUpLeft className="mr-1 size-4" />
              </a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#10192D] text-white"
      >
        <div className="absolute -right-40 -top-40 size-96 rounded-full bg-amber-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div>
            <Badge className="mb-6 border-amber-500/30 bg-amber-500/10 text-amber-400">
              حلول تقنية متكاملة لقطاع الضيافة
            </Badge>

            <h1 className="text-4xl font-black leading-[1.5] md:text-6xl">
              إدارة فندقك أصبحت
              <span className="block text-amber-500">
                أسهل مع Sudella
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-9 text-slate-300">
              نظام متكامل لإدارة الغرف والحجوزات والنزلاء والحسابات،
              وتقليل العمل اليدوي ومتابعة عمليات الفندق من مكان واحد.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-amber-600 text-white hover:bg-amber-700"
              >
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  اطلب عرضاً للنظام
                  <ArrowLeft className="mr-2 size-4" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href="#features">اكتشف المميزات</a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-amber-500" />
                سهولة الاستخدام
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-amber-500" />
                تقارير واضحة
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-amber-500" />
                مرونة التشغيل
              </span>
            </div>
          </div>

          {/* Dashboard visual */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">لوحة تحكم الفندق</p>
                <h3 className="mt-1 text-xl font-bold">ملخص العمليات</h3>
              </div>
              <Badge className="bg-green-500/15 text-green-400">
                مباشر
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { title: "الغرف المتاحة", value: "24", icon: BedDouble },
                { title: "الغرف المشغولة", value: "16", icon: Hotel },
                { title: "الحجوزات", value: "12", icon: CalendarCheck },
                { title: "الإيرادات", value: "85K", icon: Coins },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/10 p-5"
                >
                  <item.icon className="mb-4 size-6 text-amber-500" />
                  <p className="text-sm text-slate-400">{item.title}</p>
                  <p className="mt-2 text-3xl font-black">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-white p-5 text-[#10192D]">
              <p className="font-bold">إدارة جميع العمليات</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-slate-500">حالة النظام</span>
                <span className="font-bold text-green-600">
                  جميع الخدمات جاهزة
                </span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-100">
                <div className="h-2 w-4/5 rounded-full bg-amber-500" />
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              نموذج توضيحي لواجهة النظام
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="لماذا Sudella؟"
            title="إدارة فندقية بدون تعقيد"
            description="نظام إلكتروني متكامل لتنظيم العمل اليومي وتحسين كفاءة التشغيل."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "تسهيل العمليات",
                description: "تنظيم العمل اليومي بين موظفي الفندق.",
                icon: Network,
              },
              {
                title: "دقة أعلى",
                description: "تقليل العمل اليدوي والأخطاء التشغيلية.",
                icon: ShieldCheck,
              },
              {
                title: "رؤية شاملة",
                description: "متابعة الإيرادات ونسب الإشغال بوضوح.",
                icon: ChartNoAxesCombined,
              },
            ].map((item) => (
              <Card key={item.title} className="border-0 shadow-sm">
                <CardContent className="p-8">
                  <item.icon className="mb-5 size-10 text-amber-600" />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="إمكانيات النظام"
            title="كل ما يحتاجه فندقك في مكان واحد"
            description="مجموعة متكاملة من الأدوات لإدارة العمليات اليومية والمالية."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group border-slate-100 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader>
                  <feature.icon className="mb-3 size-9 text-amber-600 transition-transform group-hover:scale-110" />
                  <CardTitle className="text-lg">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="leading-7">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Room Status */}
      <section id="rooms" className="bg-slate-50 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="إدارة الغرف والاستقبال"
            title="متابعة فورية لحالة كل غرفة"
            description="اعرف حالة جميع الغرف من شاشة واحدة وسهّل عمليات الاستقبال."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roomStatuses.map((room) => (
              <Card key={room.title} className="border-0 shadow-sm">
                <CardContent className="p-7 text-center">
                  <div className={`mx-auto mb-5 size-5 rounded-full ${room.color}`} />
                  <h3 className="text-2xl font-bold">{room.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {room.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modes */}
      <section id="modes" className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="مرونة تناسب طبيعة عملك"
            title="طريقتان لتشغيل النظام"
            description="اختر طريقة التشغيل المناسبة لاحتياجات فندقك."
          />

          <div className="grid gap-7 md:grid-cols-2">
            <Card className="overflow-hidden border-0 bg-[#10192D] text-white shadow-lg">
              <CardContent className="p-9">
                <Cloud className="mb-6 size-12 text-amber-500" />
                <Badge className="mb-4 bg-amber-500/15 text-amber-400">
                  Online System
                </Badge>
                <h3 className="text-3xl font-bold">التشغيل عبر الإنترنت</h3>
                <p className="mt-4 leading-8 text-slate-300">
                  الوصول إلى النظام من أي مكان وفي أي وقت عبر الإنترنت.
                </p>
                <Separator className="my-6 bg-white/15" />
                <ul className="space-y-4 text-sm text-slate-200">
                  <li>✓ استخدام من أجهزة متعددة.</li>
                  <li>✓ إضافة عدد كبير من الموظفين.</li>
                  <li>✓ متابعة الفندق عن بُعد.</li>
                  <li>✓ مشاركة العمل بين الإدارة والاستقبال.</li>
                  <li>✓ تحديثات ودعم طوال مدة الاشتراك.</li>
                </ul>
                <p className="mt-7 font-bold text-amber-400">
                  اشتراك شهري أو سنوي حسب الاتفاق
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-lg">
              <CardContent className="p-9">
                <Monitor className="mb-6 size-12 text-amber-600" />
                <Badge variant="secondary" className="mb-4">
                  Offline System
                </Badge>
                <h3 className="text-3xl font-bold text-[#10192D]">
                  التشغيل المحلي
                </h3>
                <p className="mt-4 leading-8 text-muted-foreground">
                  يعمل على جهاز داخل الفندق دون الحاجة لاتصال دائم بالإنترنت.
                </p>
                <Separator className="my-6" />
                <ul className="space-y-4 text-sm text-slate-700">
                  <li>✓ تشغيل محلي دون انقطاع الإنترنت.</li>
                  <li>✓ تخزين البيانات على جهاز الفندق.</li>
                  <li>✓ قاعدة بيانات محلية مستقلة.</li>
                  <li>✓ حسابات موظفين وصلاحيات مختلفة.</li>
                  <li>✓ ترخيص مستقل ودعم حسب العقد.</li>
                </ul>
                <p className="mt-7 font-bold text-amber-700">
                  ترخيص بدفعة واحدة حسب الاتفاق
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="comparison" className="bg-slate-50 px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="اختر الأنسب لك"
            title="مقارنة بين طريقتي التشغيل"
          />

          <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
            <table className="w-full min-w-[650px] text-right text-sm">
              <thead className="bg-[#203B5D] text-white">
                <tr>
                  <th className="p-5">المعيار</th>
                  <th className="p-5">Online</th>
                  <th className="p-5">Offline</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, index) => (
                  <tr
                    key={row[0]}
                    className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
                  >
                    {row.map((cell, i) => (
                      <td
                        key={cell}
                        className={`border-b p-5 ${
                          i === 0 ? "font-bold text-[#10192D]" : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#10192D] px-4 py-24 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <HandshakeIcon />
          <h2 className="mt-7 text-3xl font-black md:text-5xl">
            جاهز لتطوير إدارة فندقك؟
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-9 text-slate-300">
            يسعدنا مناقشة احتياجات فندقك ومساعدتك في اختيار طريقة التشغيل
            المناسبة، والتعرف على إمكانيات نظام Sudella.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
              <a href={WHATSAPP} target="_blank" rel="noreferrer">
                تواصل عبر واتساب
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <a href={EMAIL}>راسلنا بالبريد</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1221] px-4 py-8 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-bold text-white">Sudella</p>
            <p className="mt-2 text-sm">حلول تقنية متكاملة لقطاع الضيافة.</p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm">
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={PORTFOLIO} target="_blank" rel="noreferrer">Portfolio</a>
            <a href={EMAIL}>Email</a>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Sudella. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function HandshakeIcon() {
  return <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
    <Hotel size={34} />
  </div>;
}
