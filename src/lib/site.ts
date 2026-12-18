export const site = {
  name: "Saaral Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saaralstudio.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000",
  description:
    "Saaral Studio is a wedding and birthday photography and film studio. Unhurried, story-first coverage of the days that matter.",
};
export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
