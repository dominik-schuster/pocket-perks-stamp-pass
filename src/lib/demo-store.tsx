import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Plan = {
  name: string;
  price: number;
  employees: number;
  promotions: number;
  features: string[];
};
export type Business = {
  id: string;
  name: string;
  city: string;
  plan: string;
  employees: number;
  promotions: number;
};
export type Staff = { id: string; name: string; role: string; expiresAt: number; used: boolean };
export type Promotion = { id: string; name: string; target: number; reward: string };
export type DemoData = {
  plans: Plan[];
  businesses: Business[];
  staff: Staff[];
  promotions: Promotion[];
  stamps: number;
  visits: number;
  rewards: number;
  showPricing: boolean;
  showAbout: boolean;
  showContact: boolean;
};
export const initialData: DemoData = {
  plans: [
    {
      name: "Starter",
      price: 19,
      employees: 2,
      promotions: 1,
      features: [
        "1 locație",
        "Carduri digitale nelimitate",
        "Apple & Google Wallet",
        "Statistici de bază",
      ],
    },
    {
      name: "Growth",
      price: 39,
      employees: 5,
      promotions: 5,
      features: [
        "3 locații",
        "Totul din Starter",
        "Analytics avansate",
        "Campanii de fidelizare",
        "Suport prioritar",
      ],
    },
    {
      name: "Business",
      price: 79,
      employees: 15,
      promotions: 15,
      features: [
        "10 locații",
        "Totul din Growth",
        "Rapoarte multi-locație",
        "Personalizare completă",
        "Manager dedicat",
      ],
    },
  ],
  businesses: [
    {
      id: "1",
      name: "NOIR Coffee",
      city: "București",
      plan: "Growth",
      employees: 5,
      promotions: 5,
    },
    {
      id: "2",
      name: "Forma Studio",
      city: "Cluj-Napoca",
      plan: "Starter",
      employees: 2,
      promotions: 1,
    },
    {
      id: "3",
      name: "Bistro Central",
      city: "Brașov",
      plan: "Business",
      employees: 15,
      promotions: 15,
    },
  ],
  staff: [
    {
      id: "demo-staff",
      name: "Alex · cont demonstrativ",
      role: "Barista",
      expiresAt: 1892592000000,
      used: true,
    },
  ],
  promotions: [
    {
      id: "coffee",
      name: "Cafeaua ta preferată, din partea noastră",
      target: 8,
      reward: "O cafea gratuită",
    },
  ],
  stamps: 5,
  visits: 12,
  rewards: 0,
  showPricing: true,
  showAbout: true,
  showContact: true,
};
export function addStamp(data: DemoData): DemoData {
  const target = data.promotions[0]?.target ?? 8;
  return {
    ...data,
    stamps: Math.min(data.stamps + 1, target),
    visits: data.stamps < target ? data.visits + 1 : data.visits,
  };
}
export function redeemReward(data: DemoData): DemoData {
  const target = data.promotions[0]?.target ?? 8;
  return data.stamps >= target ? { ...data, stamps: 0, rewards: data.rewards + 1 } : data;
}
export function invitationStatus(invite: Staff, now: number) {
  return invite.used ? "used" : now >= invite.expiresAt ? "expired" : "active";
}
const KEY = "retentio-demo-v1";
const DemoContext = createContext<{
  data: DemoData;
  setData: (fn: (data: DemoData) => DemoData) => void;
  ready: boolean;
}>({ data: initialData, setData: () => {}, ready: false });
export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, setState] = useState(initialData);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initialData, ...(JSON.parse(raw) as DemoData) });
    } catch {
      /* Keep demo defaults when storage is unavailable. */
    }
    setReady(true);
  }, []);
  const setData = (fn: (data: DemoData) => DemoData) =>
    setState((prev) => {
      const next = fn(prev);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* The session still works without persistent browser storage. */
      }
      return next;
    });
  return <DemoContext.Provider value={{ data, setData, ready }}>{ready && <span className="sr-only" data-testid="app-ready">Aplicație pregătită</span>}{children}</DemoContext.Provider>;
}
export function useDemo() {
  return useContext(DemoContext);
}
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Retentio` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Retentio` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function canInviteStaff(data: DemoData, now: number) {
  const business = data.businesses.find((b) => b.id === "1");
  return (
    data.staff.filter((s) => invitationStatus(s, now) !== "expired").length <
    (business?.employees ?? 0)
  );
}
export function canCreatePromotion(data: DemoData) {
  return data.promotions.length < (data.businesses.find((b) => b.id === "1")?.promotions ?? 0);
}
