export const siteConfig = {
  name: "Sakshi Rakhade",
  title: "Sakshi Rakhade | AI & ML Student | Full Stack Developer | Community Leader",
  description:
    "Portfolio of Sakshi Rakhade, an AI & ML student, full stack developer, researcher, and community leader focused on impactful projects and student leadership.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sakshirakhade.com",
  keywords: [
    "Sakshi Rakhade",
    "AI & ML Student",
    "Full Stack Developer",
    "Community Leader",
    "Research",
    "Machine Learning",
    "Hackathons",
    "TechAlfa",
    "Google Student Ambassador",
    "SRC",
    "HackWithIndia",
  ],
  defaultImage: "/images/profile/Sakshi.png",
};

export function getSiteUrl() {
  return siteConfig.url.replace(/\/$/, "");
}
