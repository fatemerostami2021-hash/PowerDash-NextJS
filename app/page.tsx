"use client";

import { useEffect, useMemo, useState } from "react";
import { Lang, tr, tx } from "./i18n";
import gsap from "gsap";
import Orb from "./Orb";
import Donut from "./Donut";

type Section = "dashboard" | "sales" | "customers" | "products" | "channels" | "learning";

type Invoice = {
  id: string;
  customer: string;
  channel: string;
  status: string;
  amount: number;
};

const nav: Array<{ id: Section; label: string }> = [
  { id: "dashboard", label: "داشبورد مدیریتی" },
  { id: "sales", label: "فروش و سفارش‌ها" },
  { id: "customers", label: "مشتریان و بخش‌بندی" },
  { id: "products", label: "محصولات" },
  { id: "channels", label: "کانال‌های فروش" },
  { id: "learning", label: "مسیر یادگیری Power BI" },
];

const invoices: Invoice[] = [
  { id: "KD-1001", customer: "مشتری نمونه اول", channel: "آنلاین", status: "پرداخت‌شده", amount: 89 },
  { id: "KD-1002", customer: "مشتری نمونه دوم", channel: "حضوری", status: "پیش‌نویس", amount: 74 },
  { id: "KD-1003", customer: "مشتری نمونه سوم", channel: "تحویل", status: "پرداخت‌شده", amount: 136 },
  { id: "KD-1004", customer: "مشتری وفادار", channel: "آنلاین", status: "پرداخت‌شده", amount: 212 },
];

const sales = [38, 46, 44, 53, 59, 56, 68, 65, 77, 75, 88, 86, 99, 108, 128];
const products = [
  ["Mixed Tikka (6 Skewers)", "۱۸٬۶۳۰ QAR", "۸۷٪"],
  ["Barg Kebab with Rice", "۱۵٬۲۴۰ QAR", "۷۴٪"],
  ["Shirazi Salad", "۶٬۲۸۰ QAR", "۴۱٪"],
  ["Saffron Rice Bowl", "۵٬۵۲۰ QAR", "۳۶٪"],
];

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value) + " QAR";

function Panel_({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return <section className="panel"><div className="panel-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><button className="ghost">جزئیات ←</button></div>{children}</section>;
}

function SalesBars_({ comparison }: { comparison: boolean }) {
  return <div className="sales-chart"><div className="y-labels"><span>۱۴۰k</span><span>۱۰۵k</span><span>۷۰k</span><span>۳۵k</span><span>۰</span></div><div className="bars">{sales.map((value, index) => <div className="bar-group" key={index}><span className="bar previous" style={{ height: comparison ? `${value * .56}%` : "0%" }} /><span className="bar current" style={{ height: `${value * .67}%` }} /></div>)}</div></div>;
}

function InvoiceTable_({ onSelect }: { onSelect: (invoice: Invoice) => void }) {
  return <div className="table-wrap"><table><thead><tr><th>شماره</th><th>مشتری</th><th>کانال</th><th>وضعیت</th><th>مبلغ</th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.id} onClick={() => onSelect(invoice)}><td><b>{invoice.id}</b></td><td>{invoice.customer}</td><td><span className="tag">{invoice.channel}</span></td><td><span className={`status ${invoice.status === "پرداخت‌شده" ? "paid" : "draft"}`}><i />{invoice.status}</span></td><td><b>{money(invoice.amount)}</b></td></tr>)}</tbody></table></div>;
}

function Home_({ toggle, lang }: { toggle: () => void; lang: string }) {
  const [active, setActive] = useState<Section>("dashboard");
  const [comparison, setComparison] = useState(false);
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [mobile, setMobile] = useState(false);
  const [range, setRange] = useState(0);
  const [channel, setChannel] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick((v) => v + 1), 2500); return () => clearInterval(id); }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(".bar.current", { scaleY: () => gsap.utils.random(0.55, 1.12), transformOrigin: "bottom", duration: 1.1, ease: "sine.inOut", stagger: { each: 0.08, repeat: -1, yoyo: true, repeatRefresh: true } });
      gsap.from(".kpi, .panel", { y: 24, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: "all" });
    });
    return () => ctx.revert();
  }, [active]);
  const f = [1, 0.25, 0.035][range] * [1, 0.44, 0.38, 0.18][channel];
  const wave = 1 + Math.sin(tick * 1.7) * 0.012;
  const n = (v: number) => new Intl.NumberFormat("fa-IR").format(Math.round(v * f * wave + tick * 2));
  const title = useMemo(() => nav.find((item) => item.id === active)?.label ?? "داشبورد مدیریتی", [active]);

  return <main className="app-shell">
    <aside className={`sidebar ${mobile ? "open" : ""}`}>
      <div className="brand"><img className="brand-mark" src="/logo.png" alt="PowerDash" /><div><b>بینش‌نما</b><small>Power BI Portfolio Lab</small></div></div>
      <span className="side-label">محیط نمونه‌کار تحلیل</span>
      <nav>{nav.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => { setActive(item.id); setMobile(false); }}>{item.label}<span>←</span></button>)}</nav>
      <div className="side-bottom"><div className="sample"><span className="dot" />داده نمونه فعال<small>برای یادگیری و ارائه</small></div><div className="profile"><img src="/logo.png" alt="" /><div><b>مدیر نمونه‌کار</b><small>تحلیل‌گر داده</small></div></div></div>
    </aside>
    <section className="main">
      <header className="topbar"><button className="mobile-toggle" onClick={() => setMobile(!mobile)}>☰</button><span>PowerDash ← <b>{title}</b></span><div className="top-actions"><button className="lang" onClick={toggle}>{lang === "fa" ? <><svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30"/></svg>English</> : <><svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#239f40" d="M0 0h30v7H0z"/><path fill="#da0000" d="M0 13h30v7H0z"/><circle cx="15" cy="10" r="2" fill="#da0000"/></svg>فارسی</>}</button><span className="dot" />داده ساختگی برای تمرین <img className="top-avatar" src="/logo.png" alt="" /></div></header>
      <div className="content">
        <div className="page-heading"><div><span className="eyebrow">مرکز فرمان · نمونه‌کار</span><h1>{active === "learning" ? "مسیر یادگیری Power BI" : title}</h1><p>{active === "learning" ? "از مسئله کسب‌وکار تا مدل داده، DAX، طراحی گزارش و ارائه حرفه‌ای." : "یک نگاه تصمیم‌ساز به عملکرد کسب‌وکار؛ با همان داده‌های نمونه دمو، اما با زبان Power BI."}</p></div><div className="viz"><Donut tick={tick} /><Orb /></div><div className="heading-actions"><button className="secondary" onClick={() => setActive("learning")}>راهنمای این صفحه</button><button className="primary">خروجی ارائه ↧</button></div></div>
        {active === "learning" ? <Learning /> : <>
          <div className="toolbar"><span><span className="dot" /> داده زنده (شبیه‌سازی)</span><div><button onClick={() => setRange((range + 1) % 3)}>{["بازه: این ماه⌄", "بازه: این هفته⌄", "بازه: امروز⌄"][range]}</button><button onClick={() => setChannel((channel + 1) % 4)}>{["کانال: همه⌄", "کانال: حضوری⌄", "کانال: آنلاین⌄", "کانال: تحویل⌄"][channel]}</button></div></div>
          <div className="kpis"><Kpi label="فروش کل" value={n(128450) + " QAR"} note="۱۲٫۸٪ رشد ماهانه" /><Kpi label="سفارش‌ها" value={n(1284)} note="۸۷ سفارش امروز" tone="lime" /><Kpi label="بازدیدکنندگان" value={n(24680)} note="۹٫۴٪ رشد هفتگی" tone="sand" /><Kpi label="نرخ تبدیل" value="۵٫۲٪" note="Orders / Sessions" tone="mint" /><Kpi label="مشتریان فعال" value={n(3842)} note="۲۴۶ مشتری جدید" tone="lavender" /><Kpi label="میانگین سفارش" value="۱۰۰٫۰۴ QAR" note="AOV فروشگاه" tone="peach" /></div>
          <div className="grid top-grid"><Panel title="روند فروش ۳۰ روز اخیر" eyebrow="Trend analysis"><div className="summary"><b>{n(128450) + " QAR"}</b><span>↑ ۱۲٫۸٪ نسبت به ماه قبل</span><button className="compare" onClick={() => setComparison(!comparison)}><i className={comparison ? "on" : ""} />مقایسه دوره قبل</button></div><SalesBars comparison={comparison} /><Help>خط روند کمک می‌کند رشد یا افت غیرعادی را ببینی. دکمه مقایسه نقش slicer دوره‌ای را شبیه‌سازی می‌کند.</Help></Panel><Panel title="ترکیب کانال‌های فروش" eyebrow="Channel mix"><Channels /><Help>کانال حضوری هنوز بزرگ‌ترین سهم را دارد، اما آنلاین سریع‌تر رشد می‌کند؛ این یعنی عدد را به تصمیم تبدیل کن.</Help></Panel></div>
          <div className="grid lower-grid"><Panel title="قیف تبدیل مشتری" eyebrow="Funnel analysis"><Funnel /><Help>افت اصلی بین مشاهده محصول و افزودن به سبد رخ می‌دهد؛ اینجا نقطه شروع بررسی تجربه کاربر است.</Help></Panel><Panel title="محصولات پرفروش" eyebrow="Product performance"><div className="product-list">{products.map((product, index) => <div className="product" key={product[0]}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{product[0]}</b><small>غذای اصلی · سفارش نمونه</small></div><strong>{product[1]}<small>{product[2]}</small></strong></div>)}</div></Panel><Panel title="فاکتورهای اخیر" eyebrow="Interactive detail"><InvoiceTable onSelect={setSelected} /></Panel></div>
        </>}
      </div>
      <footer>بینش‌نما · Power BI Portfolio Lab <span>این داده‌ها ساختگی‌اند و برای آموزش طراحی شده‌اند.</span></footer>
    </section>
    {mobile && <button className="overlay" onClick={() => setMobile(false)} aria-label="بستن منو" />}
    {selected && <div className="modal-bg" onClick={() => setSelected(null)}><div className="modal" onClick={(event) => event.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>×</button><span className="eyebrow">Drill-through detail</span><h2>{selected.id}</h2><div className="modal-total"><span className="status paid"><i />{selected.status}</span><b>{money(selected.amount)}</b></div><div className="details"><span>مشتری<strong>{selected.customer}</strong></span><span>کانال<strong>{selected.channel}</strong></span><span>Measure تمرینی<strong>AOV</strong></span><span>نوع تعامل<strong>Drill-through</strong></span></div><Help>در Power BI واقعی این صفحه می‌تواند اقلام فاکتور، کمپین، سود و تاریخچه مشتری را نشان دهد.</Help><button className="primary full" onClick={() => setSelected(null)}>بازگشت به گزارش ←</button></div></div>}
  </main>;
}

function Kpi_({ label, value, note, tone = "teal" }: { label: string; value: string; note: string; tone?: string }) {
  return <article className={`kpi ${tone}`}><span>{label}</span><b>{value}</b><small>↑ {note}</small></article>;
}

function Channels_() {
  const data = [["فروش حضوری", "۵۶٬۴۲۰ QAR", 88], ["سفارش آنلاین", "۴۸٬۷۶۰ QAR", 76], ["پلتفرم‌های تحویل", "۲۳٬۲۷۰ QAR", 44]];
  return <div className="channels">{data.map((item, index) => <div key={item[0]}><div><span>{item[0]}</span><b>{item[1]}</b></div><i><em className={`channel-${index}`} style={{ width: `${item[2]}%` }} /></i><small>{["۴۴٪", "۳۸٪", "۱۸٪"][index]} از کل فروش · +{["۹٫۶", "۱۴٫۲", "۵٫۴"][index]}٪</small></div>)}</div>;
}

function Funnel_() {
  return <div className="funnel">{[["بازدیدکننده", "۲۴٬۶۸۰", 100], ["مشاهده محصول", "۱۹٬۲۵۰", 78], ["افزودن به سبد", "۱۲٬۵۹۰", 51], ["خرید موفق", "۱٬۲۸۴", 17]].map((item, index) => <div key={item[0]}><div><span>{index + 1}</span><b>{item[0]}</b><strong>{item[1]}</strong></div><i><em style={{ width: `${item[2]}%` }} /></i>{index < 3 && <small>عبور به مرحله بعد</small>}</div>)}</div>;
}

function Help_({ children }: { children: React.ReactNode }) {
  return <div className="help"><span>?</span><p><b>Power BI · تحلیل کاربردی</b>{children}</p></div>;
}

function Learning_() {
  const steps = ["پرسش کسب‌وکار را تعریف کن", "داده را پاک و مدل کن", "روابط را درست بساز", "با DAX سنجه بساز", "صفحه گزارش را روایت کن", "بینش را توضیح بده", "منتشر و ارائه کن"];
  return <div className="learning"><div className="learning-hero"><span className="eyebrow">Portfolio Lab</span><h2>از فایل خام تا داشبورد قابل دفاع</h2><p>برای ادعای «Power BI را بلدم» باید بتوانی مسئله، مدل، سنجه، ویژوال، بینش و اقدام را توضیح بدهی.</p></div><div className="learning-columns"><div className="steps">{steps.map((step, index) => <button key={step}><span>۰{index + 1}</span><b>{step}</b><small>راهنمای عملی و تمرین همین مرحله ←</small></button>)}</div><div className="vocab"><Panel title="واژه‌نامه سریع" eyebrow="Power BI vocabulary"><div className="vocab-grid"><span><b>KPI</b>شاخص عملکرد</span><span><b>Slicer</b>فیلتر تعاملی</span><span><b>DAX</b>ساخت Measure</span><span><b>Drill-through</b>خلاصه به جزئیات</span></div></Panel></div></div></div>;
}

const Panel = tx(Panel_);
const SalesBars = tx(SalesBars_);
const InvoiceTable = tx(InvoiceTable_);
const Kpi = tx(Kpi_);
const Channels = tx(Channels_);
const Funnel = tx(Funnel_);
const Help = tx(Help_);
const Learning = tx(Learning_);

export default function Home() {
  const [lang, setLang] = useState("fa");
  useEffect(() => { try { setLang(localStorage.getItem("lang") || "fa"); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "fa" ? "rtl" : "ltr"; }, [lang]);
  const toggle = () => { const next = lang === "fa" ? "en" : "fa"; setLang(next); try { localStorage.setItem("lang", next); } catch {} };
  return <Lang.Provider value={lang}>{tr(Home_({ toggle, lang }), lang)}</Lang.Provider>;
}
