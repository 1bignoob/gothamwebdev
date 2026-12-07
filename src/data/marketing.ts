export type FAQItem = { question: string; answer: string };

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  description: string;
  heading: string;
  intro: string;
  problem: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
};

export type Industry = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  challenge: string;
  focus: string[];
};

export type ServiceArea = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  localContext: string;
  focus: string[];
  region: "NYC boroughs" | "New York region" | "Nearby states";
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  objective: string;
  scope: string[];
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
};

export type MarketingPage = {
  routeSlug: string;
  path: string;
  kind: "listing" | "service" | "industry" | "location" | "portfolio" | "pricing" | "about" | "faq" | "contact" | "audit" | "quote" | "legal";
  title: string;
  description: string;
  heading: string;
  intro: string;
  eyebrow: string;
  service?: Service;
  industry?: Industry;
  location?: ServiceArea;
  project?: PortfolioProject;
  group?: "services" | "industries" | "areas-we-serve" | "portfolio";
  pageKey: string;
  pageGroup?: string;
};

export const services: Service[] = [
  {
    slug: "web-design",
    title: "Website Design & Development",
    navTitle: "Website Design",
    description: "Custom website design and development for small and midsize businesses that need a clear, useful, responsive website.",
    heading: "A better website, built around your business.",
    intro: "Bring your services, expertise and next steps together in a fast, mobile-ready website designed for real customers.",
    problem: "A site should make it easy to understand what you do, why it matters and how to get in touch. We plan the content and customer journey before the visual details.",
    deliverables: ["Discovery and page planning", "Custom visual design", "Responsive, accessible page layouts", "Contact pathways and foundational SEO"],
    image: "assets/img/home-office2.png",
    imageAlt: "A thoughtfully arranged home office and web design workspace",
  },
  {
    slug: "web-development",
    title: "Website Development",
    navTitle: "Website Development",
    description: "Lightweight, maintainable website development that supports a strong mobile experience, clear content and technical SEO.",
    heading: "The thoughtful engineering behind a useful website.",
    intro: "We build responsive, accessible websites with performance and long-term maintainability in mind.",
    problem: "A polished design still needs a reliable foundation. Clean structure, sensible integrations and careful testing help your site work across devices and browsers.",
    deliverables: ["Semantic page structure", "Responsive implementation", "Forms and integrations scoped to your project", "Browser, accessibility and launch checks"],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    navTitle: "Website Redesign",
    description: "A strategic website redesign for businesses whose current site feels dated, hard to use or disconnected from the business today.",
    heading: "Make your website feel current—and work harder.",
    intro: "Improve the experience without losing sight of the content, search visibility and customer trust you have already built.",
    problem: "A redesign is more than a new coat of paint. We look at the current site's strengths, content and technical constraints before recommending what should change.",
    deliverables: ["Current-site review and migration plan", "Updated information architecture", "Responsive design and development", "Redirect and launch checklist"],
    image: "assets/img/Renovation Contractor at Dusk-4.png",
    imageAlt: "A contractor reviewing a project at dusk",
  },
  {
    slug: "local-seo",
    title: "Local SEO & Lead Generation",
    navTitle: "Local SEO & Lead Generation",
    description: "Practical local SEO foundations that help nearby customers understand your services and find the right next step.",
    heading: "Help nearby customers find the right service.",
    intro: "Improve the local search foundations of your website with useful service content, clear location signals and a coherent contact journey.",
    problem: "Local visibility depends on more than repeating a city name. Useful pages, consistent business information and a sound technical foundation give customers and search engines clearer context.",
    deliverables: ["Local search and website review", "Service-page and metadata recommendations", "Internal-link and location structure", "Measurement plan with transparent scope"],
    image: "assets/img/Technician Checking Phone Beside Service Van-2.png",
    imageAlt: "A service technician checking a phone beside a work van",
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile Management",
    navTitle: "Google Business Profile Management",
    description: "Hands-on Google Business Profile support for accurate business details, service information and ongoing profile upkeep.",
    heading: "Keep your business profile accurate and useful.",
    intro: "Make it easier for customers to understand your services, service area and contact options when they find your business on Google.",
    problem: "Out-of-date hours, incomplete services and inconsistent details can create avoidable friction. We help keep profile information clear and current.",
    deliverables: ["Profile completeness review", "Business information and service updates", "Photo and post planning", "Ongoing management scope agreed in advance"],
    image: "assets/img/business-profile.png",
    imageAlt: "Google Business Profile management workspace",
  },
  {
    slug: "managed-hosting",
    title: "Managed Hosting",
    navTitle: "Managed Hosting",
    description: "Managed website hosting with practical technical support, monitoring and clear expectations for small business sites.",
    heading: "Hosting with a real person in your corner.",
    intro: "Keep the technical side of your website easier to manage with hosting support matched to your site's requirements.",
    problem: "Hosting should be understandable, dependable and appropriate for the site—not an opaque bundle of services you do not need.",
    deliverables: ["Hosting setup matched to the project", "Domain and deployment coordination", "Uptime and availability checks where supported", "A clear support and renewal plan"],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    navTitle: "Website Maintenance",
    description: "Ongoing website maintenance for updates, content adjustments and technical housekeeping with a defined monthly scope.",
    heading: "Keep your website cared for after launch.",
    intro: "Get a reliable point of contact for routine updates and upkeep instead of letting small website tasks pile up.",
    problem: "Business websites change over time. Regular attention can keep important information current and help catch issues before they become bigger distractions.",
    deliverables: ["Defined monthly content edits", "Routine software and dependency checks where applicable", "Backup and recovery planning", "Clear support request process"],
  },
  {
    slug: "website-audit",
    title: "Website Audits",
    navTitle: "Website Audits",
    description: "A practical manual website audit focused on usability, performance, search foundations and clear next steps.",
    heading: "Find the friction in your website.",
    intro: "Get a human review of the pages and customer paths that matter, followed by prioritized recommendations.",
    problem: "A long technical checklist is not useful unless it connects issues to your visitors and business priorities. Our manual review explains what to address first.",
    deliverables: ["Mobile and usability review", "Technical and on-page SEO checks", "Contact-pathway review", "Prioritized recommendations—no automated score promises"],
  },
  {
    slug: "landing-pages",
    title: "Landing Page Development",
    navTitle: "Landing Page Development",
    description: "Focused landing pages for specific services, campaigns or audiences, with clear information and a direct next step.",
    heading: "Give each campaign a clear destination.",
    intro: "A purpose-built landing page can make an offer easier to understand and give visitors a focused path to contact you.",
    problem: "Sending every campaign visitor to a generic homepage can leave them searching for the details they need. A focused page brings relevant information together.",
    deliverables: ["Audience and offer planning", "Responsive landing page design", "Clear content hierarchy and CTA", "Analytics and form requirements scoped before launch"],
  },
  {
    slug: "copywriting",
    title: "Website Copywriting",
    navTitle: "Website Copywriting",
    description: "Clear, customer-focused website copy that explains your services, answers common questions and supports local discovery.",
    heading: "Say what you do in language customers understand.",
    intro: "We help shape practical website content around your expertise, customer questions and the decisions visitors need to make.",
    problem: "Dense jargon and vague claims make it harder for customers to see whether a service fits. Clear copy respects their time and sets honest expectations.",
    deliverables: ["Page messaging and content outline", "Service-page copy editing or drafting", "Metadata and heading recommendations", "Review process with your subject-matter input"],
  },
  {
    slug: "content-management",
    title: "Blog & Content Management",
    navTitle: "Blog & Content Management",
    description: "Editorial planning and website publishing support for businesses that want useful, consistent content without a confusing process.",
    heading: "Make publishing useful content easier to sustain.",
    intro: "Set a realistic content rhythm, organize your topics and keep published information accurate and easy to navigate.",
    problem: "A content plan only helps if it fits your team's time and expertise. We help prioritize useful topics and keep the publishing workflow manageable.",
    deliverables: ["Topic and editorial planning", "Content formatting and publishing", "Internal-link and metadata checks", "Approval workflow agreed in advance"],
  },
];

export const industries: Industry[] = [
  { slug: "contractors", title: "Contractors & Home Services", heading: "A website that helps homeowners take the next step.", description: "Websites for contractors and home-service businesses that need clear service details, credible project information and an easy way to request an estimate.", challenge: "Customers often compare several providers quickly. They need to see what you do, where you work and how to start a conversation.", focus: ["Service-area and service pages", "Project galleries and estimate pathways", "Mobile-first contact options"] },
  { slug: "law-firms", title: "Law Firms", heading: "Present your practice with clarity and confidence.", description: "Professional websites for law firms that organize practice areas, explain the client journey and make consultation options easy to find.", challenge: "Legal websites must communicate expertise without overpromising outcomes or making complex services hard to understand.", focus: ["Practice-area organization", "Attorney and firm information", "Accessible consultation pathways"] },
  { slug: "automotive", title: "Automotive Businesses", heading: "Help drivers find the service they need.", description: "Websites for automotive businesses that make services, hours, location and appointment or inquiry options straightforward.", challenge: "Drivers need useful information fast, especially on a phone. Clear service descriptions and contact details help remove friction.", focus: ["Service menus and vehicle types", "Location and hours information", "Call and appointment pathways"] },
  { slug: "professional-services", title: "Professional Services", heading: "Turn your expertise into a clear online experience.", description: "Websites for consultants and professional service firms that explain complex work in a direct, approachable way.", challenge: "Potential clients need to understand your expertise and fit before they are ready to reach out.", focus: ["Audience-focused service pages", "Credible team and process information", "Clear inquiry pathways"] },
  { slug: "healthcare", title: "Healthcare & Dental", heading: "Make essential practice information easier to find.", description: "Approachable websites for healthcare and dental practices that present services, office details and patient next steps clearly.", challenge: "Patients need accurate, readable information and a straightforward path to contact the practice, with accessibility considered throughout.", focus: ["Service and provider information", "Accessible, mobile-friendly layouts", "Clear contact and appointment details"] },
  { slug: "restaurants", title: "Restaurants & Hospitality", heading: "Put the details guests need within easy reach.", description: "Websites for restaurants and hospitality businesses that bring menus, hours, location and reservation information together.", challenge: "Guests often visit from mobile and need current information without hunting through social posts or third-party listings.", focus: ["Menus and current business details", "Directions and contact information", "Reservation or inquiry links"] },
  { slug: "retail", title: "Retail & Small Businesses", heading: "Give customers another reason to discover your business.", description: "Websites for independent retailers and small businesses that make products, services and in-person details easier to explore.", challenge: "A small business site should reflect what makes the business distinctive while keeping practical details easy to find.", focus: ["Product and service discovery", "Store details and local visibility", "Flexible paths to purchase or inquire"] },
];

export const serviceAreas: ServiceArea[] = [
  { slug: "new-york-city", title: "New York City", heading: "Web design support for New York City businesses.", description: "Website design, development and local visibility support for businesses serving New York City.", localContext: "New York City customers often search by borough, neighborhood and service. We help businesses organize useful information without implying a local office where one does not exist.", focus: ["Borough-aware service information", "Mobile-ready customer pathways", "Clear local business details"], region: "New York region" },
  { slug: "brooklyn", title: "Brooklyn", heading: "Digital services for Brooklyn businesses.", description: "Websites and local SEO support for Brooklyn service providers, professional firms and neighborhood businesses.", localContext: "Brooklyn's neighborhood-based businesses benefit from clear service descriptions and location information that helps customers understand where a provider works.", focus: ["Neighborhood and service-area clarity", "Local business information", "Direct contact paths"], region: "NYC boroughs" },
  { slug: "queens", title: "Queens", heading: "Web design for Queens businesses and service providers.", description: "Responsive websites and practical local search foundations for businesses serving Queens.", localContext: "Queens spans many distinct communities. A useful website should describe the services offered and coverage area precisely rather than relying on a broad location label alone.", focus: ["Specific service-area coverage", "Accessible mobile layouts", "Useful service pages"], region: "NYC boroughs" },
  { slug: "manhattan", title: "Manhattan", heading: "Websites for Manhattan's busy customer journeys.", description: "Professional, fast-loading websites for Manhattan businesses that need customers to find essential details quickly.", localContext: "With many customers browsing on the move, concise service information, easy-to-use contact options and accurate business details are especially valuable.", focus: ["Fast access to key information", "Clear service and practice details", "Mobile-friendly contact options"], region: "NYC boroughs" },
  { slug: "staten-island", title: "Staten Island", heading: "Online support for Staten Island businesses.", description: "Web design, maintenance and local search support for businesses serving Staten Island communities.", localContext: "A clear coverage area and practical local content help visitors distinguish providers serving Staten Island from businesses elsewhere in the region.", focus: ["Service and coverage pages", "Local search fundamentals", "Ongoing website care"], region: "NYC boroughs" },
  { slug: "bronx", title: "The Bronx", heading: "Web design for Bronx businesses and organizations.", description: "Custom websites and practical digital support for businesses serving neighborhoods across the Bronx.", localContext: "Useful local pages start with accurate services, hours and contact information, then explain the communities and customers a business serves.", focus: ["Accurate local details", "Service-specific content", "Straightforward inquiries"], region: "NYC boroughs" },
  { slug: "long-island", title: "Long Island", heading: "Digital services for Long Island businesses.", description: "Websites and local visibility support for service businesses and organizations across Long Island.", localContext: "Long Island spans a broad geography. Clearly describing the communities and travel areas served helps prospective customers determine whether a business is a good fit.", focus: ["Defined service-area coverage", "Location-aware service content", "Mobile-first lead paths"], region: "New York region" },
  { slug: "westchester", title: "Westchester", heading: "Web design and local search for Westchester.", description: "Responsive websites for Westchester businesses looking to communicate their services and coverage clearly.", localContext: "Westchester communities have distinct local search needs. Specific, helpful service information is more useful than repeating place names without context.", focus: ["Locally relevant service pages", "Clear business information", "Maintainable site structure"], region: "New York region" },
  { slug: "new-jersey", title: "New Jersey", heading: "Website support for New Jersey businesses.", description: "Website design, development and ongoing digital support for small and midsize businesses across New Jersey.", localContext: "New Jersey businesses often serve specific towns or work across county lines. We help make those service boundaries easy to understand.", focus: ["Town and region coverage details", "Service-focused website content", "Practical technical support"], region: "Nearby states" },
  { slug: "pennsylvania", title: "Pennsylvania", heading: "Digital services for Pennsylvania businesses.", description: "Custom website and local-search support for small and midsize businesses serving Pennsylvania communities.", localContext: "Pennsylvania's varied markets call for accurate service-area information and a site structure that fits how customers look for local providers.", focus: ["Specific service-area information", "Clear customer pathways", "Flexible website structure"], region: "Nearby states" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "abco-guys",
    title: "ABCO Guys",
    category: "Construction, Excavation & Landscaping",
    description: "A project profile for ABCO Guys, a construction, excavation and landscaping business. Approved site preview, project scope and live link are pending confirmation.",
    objective: "Project objectives and implementation details are pending confirmation.",
    scope: [],
  },
  {
    slug: "arden-law",
    title: "Arden Law",
    category: "Legal & Professional Services",
    description: "A project profile for Arden Law, a legal and professional-services website. Approved site preview, project scope and live link are pending confirmation.",
    objective: "Project objectives and implementation details are pending confirmation.",
    scope: [],
  },
];

export const recurringPricing = [
  { name: "Basic Hosting", price: "$29–49", note: "per month" },
  { name: "Managed Hosting & Maintenance", price: "$79–149", note: "per month" },
  { name: "Google Business Profile Management", price: "$149–249", note: "per month" },
  { name: "Local SEO Management", price: "$349–699", note: "per month" },
  { name: "Blog & Content Management", price: "$199–499", note: "per month" },
  { name: "Complete Digital Management", price: "$599–999+", note: "per month" },
];

export const homepageFAQs: FAQItem[] = [
  { question: "How much does a website cost?", answer: "A new website starts at $1,495 for an upfront project. Final pricing depends on scope, content and integrations; managed website plans start at $179 per month with a 12-month minimum." },
  { question: "How long does development take?", answer: "Timing depends on the number of pages, content readiness and project requirements. We agree on a practical schedule before work begins." },
  { question: "Who owns my website?", answer: "Ownership, access and any third-party subscriptions are described in the project agreement before work starts. We explain the terms for upfront and managed plans clearly." },
  { question: "Can you redesign my existing website?", answer: "Yes. We can review your current site, identify what should be preserved and plan a redesign that accounts for content and search visibility." },
  { question: "Do you provide hosting?", answer: "Yes. Hosting is available separately or as part of a managed website plan, depending on your needs." },
  { question: "Can you manage my Google Business Profile?", answer: "Profile management is available as a recurring service, with the specific tasks and access requirements agreed in advance." },
  { question: "Do you offer ongoing SEO?", answer: "Local SEO support is available. We define the work and reporting expectations up front and do not promise particular rankings." },
  { question: "What is included in monthly maintenance?", answer: "Maintenance can include a defined allowance for content edits and routine technical upkeep. The exact monthly scope is stated in your plan." },
  { question: "Can I make changes to my website?", answer: "Yes. You can request changes directly, and available self-editing options depend on the technology and plan selected for your website." },
];

const page = (
  kind: MarketingPage["kind"],
  routeSlug: string,
  path: string,
  heading: string,
  intro: string,
  description: string,
  extra: Partial<MarketingPage> = {},
): MarketingPage => ({
  kind,
  routeSlug,
  path,
  heading,
  intro,
  description,
  title: `${heading} | Gotham Web Dev`,
  eyebrow: kind === "service" ? "Services" : kind === "industry" ? "Industries" : kind === "location" ? "Areas We Serve" : "Gotham Web Dev",
  pageKey: routeSlug,
  ...extra,
});

export const marketingPages: MarketingPage[] = [
  page("listing", "services/index", "/services/", "Digital services built around your business.", "Explore practical website and digital support—from a new build to the ongoing care that keeps it useful.", "Explore website design, development, SEO, hosting and content services.", { group: "services", pageGroup: "services" }),
  ...services.map((service) => page("service", `services/${service.slug}/index`, `/services/${service.slug}/`, service.heading, service.intro, service.description, { service, pageGroup: "services" })),
  page("listing", "industries/index", "/industries/", "Websites for the work your business does.", "Explore web design and support for businesses with distinct customer needs, services and ways of working.", "Explore web design for contractors, law firms, healthcare, restaurants and other local businesses.", { group: "industries", pageGroup: "industries" }),
  ...industries.map((industry) => page("industry", `industries/${industry.slug}/index`, `/industries/${industry.slug}/`, industry.heading, industry.description, industry.description, { industry, pageGroup: "industries" })),
  page("listing", "areas-we-serve/index", "/areas-we-serve/", "Local expertise. Regional reach.", "We work with businesses serving New York City, the surrounding region, New Jersey and Pennsylvania. Service-area pages describe coverage, not physical offices.", "Gotham Web Dev serves businesses across New York City, New Jersey and Pennsylvania.", { group: "areas-we-serve", pageGroup: "areas" }),
  ...serviceAreas.map((location) => page("location", `areas-we-serve/${location.slug}/index`, `/areas-we-serve/${location.slug}/`, location.heading, location.description, location.description, { location, pageGroup: "areas" })),
  page("listing", "portfolio/index", "/portfolio/", "Selected work and project profiles.", "Explore project profiles and the thinking behind the work. We share only confirmed project details—no invented testimonials or performance claims.", "Selected Gotham Web Dev projects across construction and legal services.", { group: "portfolio", pageGroup: "portfolio" }),
  ...portfolioProjects.map((project) => page("portfolio", `portfolio/${project.slug}/index`, `/portfolio/${project.slug}/`, `${project.title}: ${project.category}`, project.description, project.description, { project, pageGroup: "portfolio" })),
  page("pricing", "pricing/index", "/pricing/", "Professional websites. Straightforward pricing.", "Choose a clear starting point for a new website or ongoing support. Final scope and any third-party costs are confirmed in a written proposal.", "Website design and recurring digital-service pricing for small and midsize businesses.", { pageKey: "pricing" }),
  page("about", "about/index", "/about/", "Independent, practical digital support.", "Gotham Web Dev helps small and midsize businesses build and care for useful websites, with clear communication and a focus on the people those businesses serve.", "Learn about Gotham Web Dev's approach to web design, development and ongoing support.", { pageKey: "about" }),
  page("faq", "faq/index", "/faq/", "Answers before you get started.", "Straightforward information about projects, pricing, ownership, hosting and ongoing support.", "Answers to common questions about website design, pricing, SEO, hosting and maintenance.", { pageKey: "faq" }),
  page("contact", "contact/index", "/contact/", "Tell us what your business needs.", "Share a little about your project and we can discuss a useful next step. There is no connected web-form backend yet; use the email link to contact us directly.", "Contact Gotham Web Dev about website design, local SEO, hosting or ongoing support.", { pageKey: "contact" }),
  page("quote", "get-a-quote/index", "/get-a-quote/", "Request a project quote.", "Tell us what you are planning, what you already have and what a good outcome would look like. We will follow up to discuss scope.", "Request a website or digital-services quote from Gotham Web Dev.", { pageKey: "quote" }),
  page("audit", "tools/website-audit/index", "/tools/website-audit/", "Request a manual website audit.", "A human review of your website—not an automated score. Tell us which URL to review and what questions matter most to your business.", "Request a manual website audit covering usability, performance, SEO and local search foundations.", { pageKey: "website-audit" }),
  page("legal", "privacy-policy/index", "/privacy-policy/", "Privacy Policy", "Read how website inquiries and basic site analytics are handled.", "Privacy policy for the Gotham Web Dev website.", { pageKey: "privacy-policy" }),
  page("legal", "terms-of-use/index", "/terms-of-use/", "Terms of Use", "Review the terms for using this website and its informational content.", "Terms of use for the Gotham Web Dev website.", { pageKey: "terms-of-use" }),
  page("legal", "disclaimer/index", "/disclaimer/", "Disclaimer", "Understand the limits of information and examples published on this website.", "Disclaimer for the Gotham Web Dev website.", { pageKey: "disclaimer" }),
];

export const navGroups = [
  { label: "Services", path: "services/", key: "services", children: [{ label: "All Services", path: "services/" }, ...services.map(({ navTitle, slug }) => ({ label: navTitle, path: `services/${slug}/` }))] },
  { label: "Industries", path: "industries/", key: "industries", children: [{ label: "All Industries", path: "industries/" }, ...industries.map(({ title, slug }) => ({ label: title, path: `industries/${slug}/` }))] },
  { label: "Areas We Serve", path: "areas-we-serve/", key: "areas", children: [{ label: "All Areas", path: "areas-we-serve/" }, ...serviceAreas.map(({ title, slug }) => ({ label: title, path: `areas-we-serve/${slug}/` }))] },
  { label: "Resources", path: "blog/", key: "resources", children: [{ label: "Blog", path: "blog/" }, { label: "FAQ", path: "faq/" }, { label: "Website Audit", path: "tools/website-audit/" }] },
];
