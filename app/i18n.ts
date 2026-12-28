import { cloneElement, createContext, createElement, isValidElement, useContext, type ReactNode } from "react";
import en from "./en.json";

export const Lang = createContext("fa");
const dict: Record<string, string> = en;
const latin = (s: string) => s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/٬/g, ",").replace(/٫/g, ".").replace(/٪/g, "%").replace(/←/g, "→");

export function tr(node: any, lang: string): any {
  if (lang === "fa") return node;
  if (typeof node === "string") { const k = node.trim(); return k && dict[k] ? node.replace(k, dict[k]) : latin(node); }
  if (Array.isArray(node)) return node.map((n) => tr(n, lang));
  if (!isValidElement(node)) return node;
  const props: any = node.props;
  const next: any = {};
  for (const k of ["label", "title", "value", "note", "aria-label"]) if (typeof props[k] === "string") next[k] = tr(props[k], lang);
  const c = props.children;
  if (c === undefined) return cloneElement(node, next);
  return Array.isArray(c) ? cloneElement(node, next, ...c.map((n) => tr(n, lang))) : cloneElement(node, next, tr(c, lang));
}

export function tx<P extends object>(C: (p: P) => ReactNode) {
  return function Translated(props: P) { const lang = useContext(Lang); return tr(C(props), lang); };
}
