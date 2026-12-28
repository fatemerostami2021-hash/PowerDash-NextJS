"use client";
import { useContext } from "react";
import { Lang } from "./i18n";

const parts = [
  { fa: "پرداخت‌شده", en: "Paid", v: 58, c: "#22c55e" },
  { fa: "در حال آماده‌سازی", en: "Preparing", v: 20, c: "#facc15" },
  { fa: "در مسیر", en: "On the way", v: 14, c: "#fb923c" },
  { fa: "لغوشده", en: "Cancelled", v: 8, c: "#ef4444" },
];

export default function Donut({ tick }: { tick: number }) {
  const fa = useContext(Lang) === "fa";
  const shift = Math.round(Math.sin(tick) * 3);
  const values = parts.map((p, i) => p.v + (i === 0 ? shift : i === 1 ? -shift : 0));
  const num = (v: number) => new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(v) + (fa ? "٪" : "%");
  let start = 0;
  return <figure className="donut">
    <svg viewBox="0 0 200 200" role="img" aria-label={fa ? "وضعیت سفارش‌ها" : "Order status"}>
      <g className="rays">{Array.from({ length: 36 }, (_, i) => <line key={i} x1="100" y1="4" x2="100" y2={i % 3 ? 11 : 17} stroke={parts[i % 4].c} strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${i * 10} 100 100)`} />)}</g>
      <circle className="sweep" cx="100" cy="100" r="74" />
      {values.map((v, i) => { const at = start; start += v; return <circle key={i} className="seg" cx="100" cy="100" r="58" pathLength="100" stroke={parts[i].c} strokeDasharray={`${v - 1} ${101 - v}`} strokeDashoffset={-at} transform="rotate(-90 100 100)" />; })}
      <text x="100" y="101">{num(values[0])}</text>
      <text className="sub" x="100" y="122">{fa ? parts[0].fa : parts[0].en}</text>
    </svg>
    <figcaption>{parts.map((p, i) => <span key={p.en}><i style={{ background: p.c }} />{fa ? p.fa : p.en} {num(values[i])}</span>)}</figcaption>
  </figure>;
}
