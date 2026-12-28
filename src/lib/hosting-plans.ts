/**
 * Web Studio hosting plans (owner prices 2026-11-22; "lite" 1 000 Kč / year, yearly only, owner 2026-12-28).
 * A plan × cycle with a Stripe Payment Link uses the price behind the link (Stripe stays the single source of the amount);
 * a plan without a link is charged from HOSTING_PRICES in the embedded checkout, and its button opens the contact form
 * while the embedded checkout is off.
 */
export type HostingPlanKey = "lite" | "basic" | "pro";
export type HostingCycle = "m" | "y";

export const HOSTING_PRICES: Record<HostingPlanKey, Partial<Record<HostingCycle, number>>> = {
  lite: { y: 1000 },
  basic: { m: 299, y: 2999 },
  pro: { m: 999, y: 9999 },
};

export const HOSTING_LINKS: Record<HostingPlanKey, Partial<Record<HostingCycle, string>>> = {
  lite: { y: "https://buy.stripe.com/7sY4gr23mfFJ1ey1cS8k806" },
  basic: { m: "https://buy.stripe.com/5kQ28j23m6594qKbRw8k803", y: "https://buy.stripe.com/00wcMX4bu8dh1eyg7M8k805" },
  pro: { m: "https://buy.stripe.com/bJefZ9eQ8eBFf5oaNs8k801", y: "https://buy.stripe.com/3cIdR123mdxB4qKg7M8k802" },
};

export const isHostingPlan = (v: unknown): v is HostingPlanKey => v === "lite" || v === "basic" || v === "pro";
export const isHostingCycle = (v: unknown): v is HostingCycle => v === "m" || v === "y";

/** Cycles a plan can be bought in ("lite" is yearly only). */
export const hostingCycles = (plan: HostingPlanKey): HostingCycle[] => (["m", "y"] as const).filter((c) => HOSTING_PRICES[plan][c] != null);
/** The cycle to use for a plan: the asked one when the plan has it, else the plan's only cycle. */
export const hostingCycleFor = (plan: HostingPlanKey, cycle: HostingCycle): HostingCycle => (HOSTING_PRICES[plan][cycle] != null ? cycle : hostingCycles(plan)[0]);

/** In-page checkout needs both keys on Vercel; without them the buttons keep opening the Payment Links. */
export const embeddedCheckoutReady = () => Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
