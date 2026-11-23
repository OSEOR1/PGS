/**
 * Bon Plan API (central "Bons Plans & ZenCard" content of the OSEOR group).
 *
 * Switched on by VITE_BONPLAN_API_URL and VITE_BONPLAN_KEY (a publishable key, pk_…, created in
 * the Bon Plan admin for this site). When they are unset, or the API cannot be reached, the page
 * keeps showing its own local content, so it never breaks.
 */
import { useEffect, useState } from "react";

export type BonPlanPoster = { id: string; title: string; image: string; badge: string | null; url: string | null };
export type BonPlanCard = {
  id: string;
  title: string;
  text: string | null;
  image: string | null;
  badge: string | null;
  url: string | null;
  linkLabel: string | null;
};
export type BonPlanContent = { posters: BonPlanPoster[]; cards: BonPlanCard[] };

type ApiPromotion = {
  id: string;
  kind: "poster" | "card";
  title: string;
  excerpt: string | null;
  badge: string | null;
  ctaUrl: string | null;
  ctaLabel: string | null;
  image: { url: string } | null;
};

const env = import.meta.env as Record<string, string | undefined>;
const BASE = (env.VITE_BONPLAN_API_URL ?? "").replace(/\/+$/, "");
const KEY = env.VITE_BONPLAN_KEY ?? "";
const SITE = env.VITE_BONPLAN_SITE || "pgs";

export const bonPlanEnabled = Boolean(BASE && KEY);

/** All visible promotions of this site, split into posters and text cards; null when off or unavailable. */
export async function fetchBonPlan(locale = "fr", signal?: AbortSignal): Promise<BonPlanContent | null> {
  if (!bonPlanEnabled) return null;
  try {
    const items: ApiPromotion[] = [];
    let cursor: string | null = null;
    do {
      const q = new URLSearchParams({ locale, limit: "50" });
      if (cursor) q.set("cursor", cursor);
      const res = await fetch(`${BASE}/v1/sites/${SITE}/promotions?${q}`, {
        headers: { "X-BonPlan-Key": KEY },
        signal,
      });
      if (!res.ok) throw new Error(`Bon Plan API: HTTP ${res.status}`);
      const page = (await res.json()) as { items: ApiPromotion[]; nextCursor: string | null };
      items.push(...page.items);
      cursor = page.nextCursor;
    } while (cursor);
    return {
      posters: items
        .filter((p) => p.kind === "poster" && p.image)
        .map((p) => ({ id: p.id, title: p.title, image: p.image!.url, badge: p.badge, url: p.ctaUrl })),
      cards: items
        .filter((p) => p.kind === "card")
        .map((p) => ({
          id: p.id,
          title: p.title,
          text: p.excerpt,
          image: p.image ? p.image.url : null,
          badge: p.badge,
          url: p.ctaUrl,
          linkLabel: p.ctaLabel,
        })),
    };
  } catch (e) {
    if ((e as Error)?.name !== "AbortError") console.warn("[bon plan] API unavailable, showing local content", e);
    return null;
  }
}

/** The page's content: from the API when it answers, else `fallback`. */
export function useBonPlan(fallback: BonPlanContent, locale = "fr") {
  const [state, setState] = useState<{ data: BonPlanContent | null; loading: boolean }>({
    data: null,
    loading: bonPlanEnabled,
  });
  useEffect(() => {
    if (!bonPlanEnabled) return undefined;
    const ctrl = new AbortController();
    fetchBonPlan(locale, ctrl.signal).then((data) => {
      if (!ctrl.signal.aborted) setState({ data, loading: false });
    });
    return () => ctrl.abort();
  }, [locale]);
  return { ...(state.data ?? fallback), fromApi: Boolean(state.data), loading: state.loading };
}
