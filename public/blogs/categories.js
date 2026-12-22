// Simple blog categories for Marketing Potter static blogs.
// Kept separate from blogs.js so categories can be reused in filters,
// navigation and (later) the admin panel without loading full articles.
const blogCategories = [
  {
    id: "about-marketing-potter",
    name: "About Marketing Potter",
    slug: "about-marketing-potter",
    description:
      "Introductions to Marketing Potter, our digital tech agency approach, services and way of working for businesses in Greater Noida, Delhi NCR and across India.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    slug: "digital-marketing",
    description:
      "Practical SEO, Google Ads, Meta Ads and lead generation guidance focused on calls, WhatsApp chats and genuine enquiries.",
  },
  {
    id: "web-development",
    name: "Web Development",
    slug: "web-development",
    description:
      "Website development guidance for business owners: enquiry-focused pages, speed, mobile experience, SEO foundations and cost factors.",
  },
];

export default blogCategories;
