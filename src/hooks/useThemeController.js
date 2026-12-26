import { useCallback, useEffect, useState } from "react";
import { defaultThemeState } from "../data/portfolioData";

const STORAGE_KEY = "df-arc-ui-v3";

export function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

export function normHue(h) {
  return ((h % 360) + 360) % 360;
}

export function hslStr(h, s, l, a) {
  const hh = Math.round(normHue(h));
  const ss = Math.round(clamp(s, 0, 100));
  const ll = Math.round(clamp(l, 0, 100));
  return a !== undefined ? `hsl(${hh} ${ss}% ${ll}% / ${a})` : `hsl(${hh} ${ss}% ${ll}%)`;
}

export function nodeToXY(node) {
  return {
    x: clamp((normHue(node.h) / 340) * 86 + 7, 7, 93),
    y: clamp((1 - node.s) * 74 + 12, 12, 86),
  };
}

function cloneDefault() {
  return {
    ...defaultThemeState,
    nodes: defaultThemeState.nodes.map((n) => ({ ...n })),
  };
}

function loadInitialState() {
  if (typeof window === "undefined") return cloneDefault();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.nodes) && saved.nodes.length === 3) {
      return { ...cloneDefault(), ...saved };
    }
  } catch {
    // Ignore invalid storage entries
  }
  return cloneDefault();
}

export function computeThemeColors(ui) {
  const effectiveDark =
    ui.mode === "dark" ||
    (ui.mode === "auto" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const k = ui.intensity / 100;
  const [n0, n1, n2] = ui.nodes;
  const sat0 = clamp(n0.s * (0.42 + k * 0.78) * 100, 14, 86);
  const sat1 = clamp(n1.s * (0.42 + k * 0.75) * 100, 14, 82);
  const sat2 = clamp(n2.s * (0.42 + k * 0.75) * 100, 14, 82);

  const navySat = Math.round(clamp(sat0 * 0.56, 16, 48));
  const navyBg = hslStr(n0.h, navySat, 21);
  const navySoft = hslStr(n0.h, clamp(navySat + 3, 18, 52), 26);

  const f0 = hslStr(n0.h, sat0, 82 - k * 10);
  const f1 = hslStr(n1.h, sat1, 82 - k * 9);
  const f2 = hslStr(n2.h, sat2, 82 - k * 9);

  let frameGrad = f0;
  if (ui.dotCount === 2) frameGrad = `linear-gradient(135deg, ${f0}, ${f1})`;
  if (ui.dotCount === 3) frameGrad = `linear-gradient(125deg, ${f0} 0%, ${f1} 52%, ${f2} 100%)`;

  return {
    effectiveDark,
    k,
    navyBg,
    navySoft,
    bloom1: hslStr(n0.h, sat0, 68, 0.16 + k * 0.08),
    bloom2: hslStr(ui.dotCount >= 2 ? n1.h : n0.h + 45, sat1, 68, 0.11 + k * 0.06),
    f0,
    frameGrad,
    lavDeep: hslStr(n0.h, clamp(sat0 * 1.05, 22, 76), effectiveDark ? 74 : 42),
    lavOnNavy: hslStr(n0.h, clamp(sat0 * 0.92, 24, 82), 81),
    lavWash: hslStr(n0.h, clamp(sat0 * 0.68, 14, 65), effectiveDark ? 26 : 93),
    stageLav: hslStr(n0.h, clamp(sat0 * 0.62, 14, 58), effectiveDark ? 24 : 91),
    grainOpacity: (clamp(ui.grain, 0, 100) / 100) * 0.58,
    c0: hslStr(n0.h, sat0, 56),
    c1: hslStr(n1.h, sat1, 58),
    c2: hslStr(n2.h, sat2, 58),
  };
}

export function useThemeController() {
  const [ui, setUi] = useState(loadInitialState);

  const colors = computeThemeColors(ui);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-ui-mode", colors.effectiveDark ? "dark" : "light");
    root.style.setProperty("--navy", colors.navyBg);
    root.style.setProperty("--navy-soft", colors.navySoft);
    if (!colors.effectiveDark) root.style.setProperty("--ink", colors.navyBg);
    else root.style.removeProperty("--ink");
    root.style.setProperty("--bloom-1", colors.bloom1);
    root.style.setProperty("--bloom-2", colors.bloom2);
    root.style.setProperty("--lav-solid", colors.f0);
    root.style.setProperty("--lav", colors.frameGrad);
    root.style.setProperty("--lav-deep", colors.lavDeep);
    root.style.setProperty("--lav-on-navy", colors.lavOnNavy);
    root.style.setProperty("--lav-wash", colors.lavWash);
    root.style.setProperty("--stage-lav", colors.stageLav);
    root.style.setProperty("--grain-opacity", String(colors.grainOpacity));

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ui));
    } catch {
      // Ignore storage quota errors
    }
  }, [ui, colors]);

  const resetTheme = useCallback(() => {
    setUi(cloneDefault());
  }, []);

  return { ui, setUi, colors, resetTheme };
}
