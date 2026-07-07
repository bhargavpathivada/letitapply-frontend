export const PLANS = ["diy", "done_for_you"] as const;
export type PlanType = (typeof PLANS)[number];

export const PLAN_PRICES: Record<PlanType, number> = {
  diy: 199,
  done_for_you: 240,
};

export const PLAN_LABELS: Record<PlanType, string> = {
  diy: "DIY Plan",
  done_for_you: "Done For You",
};
