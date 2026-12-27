export function formatNaira(kobo: number): {
  whole: string;
  cents: string;
  negative: boolean;
} {
  const negative = kobo < 0;
  const abs = Math.abs(Math.trunc(kobo));
  const cents = String(abs % 100).padStart(2, "0");
  const wholeNumber = (abs - (abs % 100)) / 100;
  const whole = String(wholeNumber).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return { whole, cents, negative };
}

export function nairaText(kobo: number): string {
  const { whole, cents, negative } = formatNaira(kobo);
  return `${negative ? "-" : ""}\u20A6${whole}.${cents}`;
}
