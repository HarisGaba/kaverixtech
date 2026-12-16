// All website content lives here. Edit text, links, projects and client work in this one file.

export const site = {
  name: 'KaverixTech',
  url: 'https://kaverixtech.com',
  email: 'hello@kaverixtech.com',
  phone: '', // leave empty to hide the phone number
  phoneHref: '',
  whatsapp: '923342449599',
  city: 'Remote-first · Serving clients worldwide',
  founder: 'Haris Fahim Gaba',
  social: {
    linkedin: 'https://www.linkedin.com/in/haris-gaba-106347359/',
    github: 'https://github.com/HarisGaba',
    instagram: '',
    facebook: '',
  },
};

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Case studies' },
  { href: '#clients', label: 'Clients' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

// Only real, countable numbers.
export const stats = [
  { value: '6', label: 'Client websites live' },
  { value: '5', label: 'Full-stack platforms shipped' },
  { value: '2', label: 'Countries with live client sites' },
  { value: '5+', label: 'Tech stacks in production' },
];

export const clientNames = [
  'Hilton Printers', 'Bait Al Misk', 'Nakhal Foods', 'National Dry Cleaners',
  'All Season Driving School', 'Appsware Technologies', 'Gaba National', 'A. Razzak Book Stall',
];

export const services = [
  { icon: 'web', title: 'Web development', text: 'Fast, secure websites and web apps — corporate sites, portals, SaaS products and e-commerce stores.', stack: 'React · Next.js · ASP.NET Core · PHP' },
  { icon: 'shop', title: 'Shopify & WordPress stores', text: 'Conversion-focused online stores and business sites your team can update without a developer.', stack: 'Shopify · WordPress · Elementor' },
  { icon: 'erp', title: 'ERP, POS & portals', text: 'Orders, inventory, billing and multi-role dashboards in one system built around how you work.', stack: 'ASP.NET Core · SQL Server · MERN' },
  { icon: 'ai', title: 'AI & automation', text: 'Chatbots, smart search, document processing and workflows that save your team hours every week.', stack: 'OpenAI · Claude · Python' },
  { icon: 'app', title: 'Mobile apps & ASO', text: 'iOS and Android apps, plus App Store Optimization so people actually find them on Google Play.', stack: 'Flutter · React Native · ASO' },
  { icon: 'film', title: 'AI micro dramas', text: 'Short cinematic AI-made drama series for YouTube, Reels and TikTok — scripts, characters, voiceover and edit.', stack: 'AI video · Voiceover · Editing' },
  { icon: 'ugc', title: 'UGC video ads', text: 'Creator-style product ads and promo reels built to stop the scroll and sell on Instagram, TikTok and Facebook.', stack: 'Scripts · Hooks · Meta ads' },
  { icon: 'ux', title: 'UI/UX & branding', text: 'Interfaces, logos and design systems that make your product look as good as it works.', stack: 'Figma · Brand identity' },
];

// Full-stack case studies
export const caseStudies = [
  {
    id: 'gabanational',
    name: 'Gaba National',
    kind: 'Home appliances e-commerce store',
    tech: 'E-commerce',
    summary: 'A complete online store for a home appliances brand — from air fryers and blenders to refrigerators and inverter ACs — built to sell and run big seasonal campaigns.',
    points: [
      'Shop by category with a visual category carousel',
      'Best sellers, featured products and new arrivals with discount and sold-out badges',
      'Campaign hero banners for mega sales and flash discounts',
      'Cart, customer accounts, blog and newsletter sign-up',
    ],
    stack: ['Next.js', 'React', 'E-commerce', 'Vercel'],
    url: '',
    shot: '/work/gabanational-long.jpg',
  },
  {
    id: 'smartsociety',
    name: 'SmartSociety',
    kind: 'Housing society management system',
    tech: 'ASP.NET Core',
    summary: 'One system for a residential society, with a separate portal for each role: admin, resident, guard and maintenance staff.',
    points: [
      'Monthly maintenance bills with downloadable PDF invoices',
      'Visitor passes with QR codes, checked by guards at the gate',
      'Complaints, amenity booking, polls, notices and emergency alerts',
      'Role-based access with ASP.NET Core Identity',
    ],
    stack: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'QuestPDF'],
    url: 'http://smartsociety.runasp.net/',
    shot: '/work/smartsociety-long.jpg',
  },
  {
    id: 'eventsphere',
    name: 'EventSphere',
    kind: 'Event and expo management platform',
    tech: 'MERN',
    summary: 'A platform where organizers run expos, exhibitors book booths, and attendees register and get their passes.',
    points: [
      'Booth booking on a drag-and-drop floor plan',
      'QR-code PDF passes verified at the gate',
      'Dashboards for admins, exhibitors and attendees, with analytics',
      'JWT login with email OTP password recovery',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
    url: 'https://event-display-frontend.vercel.app/',
    shot: '/work/eventsphere-long.jpg',
  },
  {
    id: 'penpaper',
    name: 'Pen & Paper',
    kind: 'Stationery e-commerce store with admin panel',
    tech: 'PHP',
    summary: 'An online store for stationery and office supplies, with a customer storefront and a separate admin panel to run the shop.',
    points: [
      'Browse by category, cart, checkout and order tracking',
      'Customer accounts with profiles and product reviews',
      'Admin panel for products, categories, orders and reviews',
      'Employee accounts with their own order pages',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    url: 'https://pen-paper-project.freedev.app/',
    shot: '/work/penpaper-long.jpg',
  },
  {
    id: 'showroom',
    name: 'Vehicle Showroom',
    kind: 'Showroom sales and service system',
    tech: 'ASP.NET Core',
    summary: 'A car showroom web app with a customer storefront on one side and an admin and employee panel on the other.',
    points: [
      'Customers browse vehicles, check out and track orders',
      'Service requests booked online and handled by staff',
      'Inventory, sales orders, billing and printable invoices',
      'Admin, employee and customer roles with account lockout',
    ],
    stack: ['ASP.NET Core MVC', 'C#', 'EF Core', 'SQL Server', 'Bootstrap'],
    url: '',
    shot: '',
    modules: [
      { title: 'Storefront', items: ['Vehicle catalogue', 'Cart & checkout', 'Order tracking', 'Service booking'] },
      { title: 'Admin panel', items: ['Vehicles', 'Sales & service orders', 'Billing & invoices', 'Customers & staff'] },
    ],
  },
];

// Client websites (screenshots in /public/work)
export const clientSites = [
  { name: 'Bait Al Misk', type: 'Shopify', note: 'Luxury fragrance store', url: 'https://baitalmisk.com/', shot: '/work/baitalmisk-long.jpg' },
  { name: 'Nakhal Foods', type: 'Shopify', note: 'Spice brand online store', url: 'https://nakhalfoods.com/', shot: '/work/nakhalfoods-long.jpg' },
  { name: 'National Dry Cleaners', type: 'WordPress', note: 'Cleaning & laundry services', region: 'Canada', url: 'https://nationaldrycleaners.ca/', shot: '/work/nationaldrycleaners-long.jpg' },
  { name: 'All Season Driving School', type: 'Custom', note: 'Lead-generation website', region: 'Canada', url: 'https://allseasondrivingschool.ca/', shot: '/work/allseason-long.jpg' },
  { name: 'Hilton Printers', type: 'Custom', note: 'Printing & packaging company', url: 'https://hiltonprinters.com/', shot: '/work/hiltonprinters-long.jpg' },
  { name: 'Appsware Technologies', type: 'Custom', note: 'App studio company website', url: 'https://appswaretech.com/', shot: '/work/appsware-long.jpg' },
];

export const siteFilters = ['All', 'Shopify', 'WordPress', 'Custom'];

// More client work without screenshots
export const moreWork = [
  { name: 'Grocery & ration supplier', what: 'Order portal, admin panel & POS', text: 'Online ordering for the client’s customers, an admin panel for orders and stock, an in-store POS, and a voiceover tutorial video for customers.', tags: 'Web app · POS · Tutorial video' },
  { name: 'Hilton Printers', what: 'Admin panel, SEO & reels', text: 'PHP/MySQL admin panel for content, leads and analytics, SEO pages for book, Quran and pharma packaging, and branded social reels.', tags: 'PHP · MySQL · SEO · Video' },
  { name: 'A. Razzak Book Stall', what: 'Promo videos & AI reels', text: 'Promo video editing and trending AI character reels for three retail branches, made for Meta ad campaigns.', tags: 'Video · AI reels · Meta ads' },
];

export const steps = [
  { when: 'Day 1–3', title: 'Discovery call', text: 'We learn your goals, users and budget, then turn them into a clear written scope.' },
  { when: 'Week 1', title: 'Design', text: 'Wireframes and a clickable design you approve before a single line of code.' },
  { when: 'Sprints', title: 'Build', text: 'Two-week sprints with a live demo link at the end of each one.' },
  { when: 'Pre-launch', title: 'Test', text: 'We test on phones, tablets and every major browser, then fix what we find.' },
  { when: 'Ongoing', title: 'Launch & grow', text: 'Go-live, training, monitoring, SEO and improvements as your business grows.' },
];

export const why = [
  { title: 'You own everything', text: 'Full source code, designs, domains and accounts are handed over to you.' },
  { title: 'Transparent pricing', text: 'Fixed quotes with clear milestones — no surprise invoices.' },
  { title: 'Weekly progress', text: 'A live demo link every sprint, so you always see real progress.' },
  { title: 'Support after launch', text: 'We stay on to fix, improve and scale your product as you grow.' },
];

export const faqs = [
  { q: 'How long does a project take?', a: 'A business website usually takes 2–4 weeks. Custom web apps, portals and ERP systems usually take 6–12 weeks, depending on features. You get an exact timeline with your quote.' },
  { q: 'How much does a website or app cost?', a: 'It depends on scope. After a short discovery call we send a fixed quote broken into milestones, so you know the full cost before we start.' },
  { q: 'Do I own the code and the website?', a: 'Yes. Once the project is paid, the source code, designs, domain and hosting accounts are all yours.' },
  { q: 'Do you work with international clients?', a: 'Yes. We work remotely with clients in any time zone, and already run websites for businesses in North America.' },
  { q: 'What happens after launch?', a: 'We offer ongoing support: bug fixes, updates, new features, hosting management and SEO improvements.' },
  { q: 'Can you redesign my existing website?', a: 'Yes. We can redesign your current site, move it to a faster platform and improve its SEO without losing your existing content.' },
];
