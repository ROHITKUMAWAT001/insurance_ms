export const ROLES = {
  ADMIN: "ADMIN",
  AGENT: "AGENT",
  CUSTOMER: "CUSTOMER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const POLICY_TYPES = ["HEALTH", "LIFE", "VEHICLE", "HOME", "TRAVEL"] as const;
export type PolicyType = (typeof POLICY_TYPES)[number];

export const POLICY_TYPE_LABELS: Record<string, string> = {
  HEALTH: "Health Insurance",
  LIFE: "Life Insurance",
  VEHICLE: "Vehicle Insurance",
  HOME: "Home Insurance",
  TRAVEL: "Travel Insurance",
};

export const POLICY_STATUSES = ["ACTIVE", "EXPIRED", "CANCELLED", "PENDING"] as const;
export type PolicyStatus = (typeof POLICY_STATUSES)[number];

export const CLAIM_STATUSES = ["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"] as const;
export type ClaimStatus = (typeof CLAIM_STATUSES)[number];

export const PAYMENT_STATUSES = ["PAID", "DUE", "OVERDUE", "FAILED"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const PLAN_PRESETS: Record<
  PolicyType,
  { basePremium: number; baseCoverage: number; blurb: string; icon: string }
> = {
  HEALTH: {
    basePremium: 2400,
    baseCoverage: 500000,
    blurb: "Hospitalisation, day-care procedures & annual checkups covered.",
    icon: "HeartPulse",
  },
  LIFE: {
    basePremium: 4200,
    baseCoverage: 2500000,
    blurb: "Long-term financial protection for the people who depend on you.",
    icon: "ShieldCheck",
  },
  VEHICLE: {
    basePremium: 1800,
    baseCoverage: 300000,
    blurb: "Own-damage, third-party liability & roadside assistance.",
    icon: "Car",
  },
  HOME: {
    basePremium: 1500,
    baseCoverage: 1000000,
    blurb: "Structure, contents & natural-disaster protection for your home.",
    icon: "Home",
  },
  TRAVEL: {
    basePremium: 900,
    baseCoverage: 200000,
    blurb: "Trip cancellation, lost baggage & emergency medical abroad.",
    icon: "Plane",
  },
};
