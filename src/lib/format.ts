import type { AreaUnit, Property } from "@/data/properties";

const SQFT_PER: Record<AreaUnit, number> = {
  "sq ft": 1,
  "sq yd": 9,
  "sq m": 10.7639,
  acre: 43560,
  hectare: 107639,
};

export function toSqft(value: number, unit: AreaUnit) {
  return value * SQFT_PER[unit];
}

export function propertyAreaSqft(p: Property) {
  return toSqft(p.area.value, p.area.unit);
}

const inNumber = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

export function formatArea(value: number, unit: AreaUnit) {
  const u = unit === "acre" ? (value === 1 ? "acre" : "acres") : unit === "hectare" ? (value === 1 ? "hectare" : "hectares") : unit;
  return `${inNumber.format(value)} ${u}`;
}

/** ₹ in Indian units: 1.1 Cr, 85 Lakh, 9,50,000. */
export function formatINR(amount: number) {
  if (amount >= 1_00_00_000) {
    const cr = amount / 1_00_00_000;
    return `₹${trim(cr)} Cr`;
  }
  if (amount >= 1_00_000) {
    const lakh = amount / 1_00_000;
    return `₹${trim(lakh)} Lakh`;
  }
  return `₹${inNumber.format(amount)}`;
}

function trim(n: number) {
  return n.toFixed(2).replace(/\.?0+$/, "");
}

export function formatPrice(p: Property) {
  return p.price.type === "fixed" ? formatINR(p.price.amount) : "Price on Request";
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
