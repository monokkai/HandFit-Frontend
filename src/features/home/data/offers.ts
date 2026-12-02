export type Offer = {
  title: string;
  text: string;
  button: string;
  highlighted: boolean;
};

const offers: Offer[] = [
  {
    title: "3 months free",
    text: "New subscribers get 3 months of HandFit+ free with the first purchase.",
    button: "Shop now",
    highlighted: false,
  },
  {
    title: "1 month free",
    text: "New subscribers get 1 month of HandFit+ free, then pay $9.99 per month or $29.99 annually.",
    button: "Try it free",
    highlighted: true,
  },
  {
    title: "HandFit One",
    text: "Bundle HandFit+ with five other great services for one low monthly price.",
    button: "Try HandFit One free",
    highlighted: false,
  },
];

export default offers;
