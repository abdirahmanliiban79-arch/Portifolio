export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const site = {
  name: "Abdirahman Liiban",
  role: "Full-Stack Software Engineer",
  location: "Mogadishu",
  headline:
    "Full-stack software engineer in Mogadishu. I build web and mobile apps, from the database to the server they run on.",
  available: true,
  availabilityLabel: "Available for full-time roles and freelance projects.",
  email: "abdirahmanliiban79@gmail.com",
  whatsapp:
    "https://wa.me/252618846384?text=Hi%20Abdirahman%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.",
  profileImage: "/profile.jpg",
  /**
   * Public URL of the live site, used for SEO (canonical URL, sitemap, share
   * previews). Set NEXT_PUBLIC_SITE_URL, or replace the fallback.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cvUrl: "/cv.pdf",
  /**
   * Web3Forms access key (public by design, free at web3forms.com).
   * While empty, the contact form falls back to opening the visitor's email app.
   */
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/abdirahmanliiban79-arch",
      handle: "abdirahmanliiban79-arch",
    },
  ] satisfies SocialLink[],
};
