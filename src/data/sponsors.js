export const sponsors = [
  {
    id: 1,
    name: "Red Box",
    logo: "sponsor1.svg",
    url: "http://www.theredbox.in/",
    tier: "gold"
  }
];

// Group sponsors by tier
export const sponsorsByTier = {
  platinum: sponsors.filter(s => s.tier === "platinum"),
  gold: sponsors.filter(s => s.tier === "gold"),
  silver: sponsors.filter(s => s.tier === "silver"),
  bronze: sponsors.filter(s => s.tier === "bronze")
};
