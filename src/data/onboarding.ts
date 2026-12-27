export type SlideKind = "cards" | "send" | "secure";

export type Slide = {
  id: string;
  kind: SlideKind;
  title: string;
  body: string;
  bg: string;
};

export const SLIDES: Slide[] = [
  {
    id: "1",
    kind: "cards",
    title: "Your money, in one place",
    body: "See your balance, track every naira and stay in control.",
    bg: "#0A1230",
  },
  {
    id: "2",
    kind: "send",
    title: "Send money in seconds",
    body: "Pay friends, top up airtime and settle bills in a few taps.",
    bg: "#0D1B52",
  },
  {
    id: "3",
    kind: "secure",
    title: "Secure by design",
    body: "Biometric lock and instant alerts keep every transaction safe.",
    bg: "#0B1440",
  },
];
