const whole = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const paise = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

/** 1250 -> "₹1,250", 62.5 -> "₹62.50" */
export function formatINR(amount: number): string {
  return (Number.isInteger(amount) ? whole : paise).format(amount);
}
