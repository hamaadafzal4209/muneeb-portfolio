/** Personal details and project data. Edit this file to change who the site is about. */
export const profile = {
  name: "Hammad",
  role: "UX/UI Designer",
  email: "hammaduxuidesigner@gmail.com",
  linkedin: "linkedin.com/in/hammaduxuidesigner",
  behance: "behance.net/uiuxhammad",
  location: "Lahore, Pakistan",
  portrait: "9d6ce8e5f7b6a1dc.png",
};

export const links = {
  email: `mailto:${profile.email}`,
  linkedin: `https://${profile.linkedin}`,
  behance: `https://www.${profile.behance}`,
};

export const pages = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export const imageSizes: Record<string, [number, number]> = {
  "0140872ee0c1a065.png": [1072, 755],
  "846f10c2f7e7dad8.png": [1152, 705],
  "8b6fbde65117aea8.png": [734, 480],
  "901e49a7311a28c6.png": [2000, 1500],
  "9c028628c31f208e.png": [847, 592],
  "9d6ce8e5f7b6a1dc.png": [1024, 1024],
  "a67c46ca099e06cf.png": [915, 620],
  "d3dd9e5c12a2d731.png": [624, 480],
  "e9ce5361e22ff37e.png": [907, 631],
};

export const projects = [
  { title: "Sales & Leads Management CRM", tag: "SaaS / CRM", filter: "SaaS", file: "a67c46ca099e06cf.png", description: "A CRM experience designed to organize leads, sales pipelines, accounts, deals, and business workflows." },
  { title: "Project Management CRM", tag: "SaaS / Product", filter: "SaaS", file: "e9ce5361e22ff37e.png", description: "A structured project management experience that helps teams organize projects, tasks, collaboration, and progress." },
  { title: "Custom Streetwear E-commerce", tag: "E-commerce", filter: "E-commerce", file: "901e49a7311a28c6.png", description: "An e-commerce experience focused on product presentation, shopping journeys, and a distinctive streetwear identity." },
  { title: "Medical App Case Study", tag: "Mobile App / UX/UI", filter: "Mobile", file: "9c028628c31f208e.png", description: "A mobile product design case study focused on healthcare-related user journeys and accessible interface design." },
  { title: "Fintech Dashboard", tag: "Dashboards", filter: "Dashboards", file: "0140872ee0c1a065.png", description: "A data-rich financial dashboard that turns transactions, balances, and analytics into clear, actionable insight." },
  { title: "Landing Page Redesign", tag: "Website / Landing", filter: "Other", file: "846f10c2f7e7dad8.png", description: "A conversion-focused landing page redesign with sharper messaging, stronger hierarchy, and a cleaner visual rhythm." },
];

export const projectTypes = ["UI/UX Design", "SaaS & CRM", "Landing Page", "Mobile App", "Design System"];
export const budgets = ["Under $1k", "$1k – $3k", "$3k – $5k", "$5k+"];
