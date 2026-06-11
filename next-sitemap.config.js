/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://manasi-deo.vercel.app",
  generateRobotsTxt: true,
  outDir: "./out",
  // Case study pages are excluded until draft: false content is added
  exclude: ["/case-studies/*"],
};
