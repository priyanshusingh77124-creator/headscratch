/** Link to a demo with the visitor's business on it, e.g. https://demo.app/?for=Sharma+Sweets&city=Lucknow */
export function previewHref(demoUrl: string, name: string, city = "", plain = false): string {
  const url = new URL(demoUrl);
  const business = name.trim();
  if (business) {
    url.searchParams.set("for", business);
    if (city.trim()) url.searchParams.set("city", city.trim());
  }
  // The copy for freelance sites shows no contact button on the demo either
  if (plain) url.searchParams.set("plain", "");
  return url.toString().replace(/plain=(&|$)/, "plain$1");
}

/** A WhatsApp number as wa.me wants it: digits only, with India's code added to a ten-digit number */
export function whatsappDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
}
