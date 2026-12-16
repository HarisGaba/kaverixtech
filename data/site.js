// All website content lives here. Edit text, links and projects in this one file.

export const site = {
  name: 'KaverixTech',
  url: 'https://kaverixtech.com',
  email: 'hello@kaverixtech.com',
  phone: '', // e.g. '+92 300 0000000' — shown in the contact section when filled
  whatsapp: '', // digits only, e.g. '923000000000' — adds a WhatsApp button when filled
  city: 'Karachi, Pakistan',
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
    github: 'https://github.com/HarisGaba',
  },
};

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#industries', label: 'Industries' },
  { href: '#work', label: 'Work' },
  { href: '#clients', label: 'Clients' },
  { href: '#about', label: 'About' },
];

export const tech = ['React', 'Next.js', 'Node.js', '.NET Core', 'Laravel', 'Flutter', 'Python', 'Shopify'];

export const services = [
  { tag: 'WEB', title: 'Web development', text: 'Fast, secure websites and web apps — corporate sites, portals, SaaS products and e-commerce stores.', stack: 'React · Next.js · .NET · Laravel' },
  { tag: 'APP', title: 'Mobile apps', text: 'Native-feel iOS and Android apps your customers keep on their home screen.', stack: 'Flutter · React Native' },
  { tag: 'ERP', title: 'ERP & POS systems', text: 'Sales, inventory, finance and multi-branch control in one system built around your workflow.', stack: 'Cloud · Offline-ready POS' },
  { tag: 'AI', title: 'AI & automation', text: 'Chatbots, smart search, document processing and workflows that save your team hours every week.', stack: 'OpenAI · Claude · Python' },
  { tag: 'UX', title: 'UI/UX & product design', text: 'Research-led interfaces and design systems that make complex products feel simple.', stack: 'Figma · Prototyping' },
  { tag: 'FILM', title: 'AI micro dramas', text: 'Short cinematic AI-made drama series for YouTube, Reels and TikTok — scripts, characters, voiceover and edit.', stack: 'AI video · Voiceover · Editing' },
  { tag: 'UGC', title: 'UGC video ads', text: 'Authentic, creator-style product ads built to stop the scroll and sell on Instagram, TikTok and Facebook.', stack: 'Scripts · Hooks · Editing', wide: true },
];

export const steps = [
  { when: 'Week 1', title: 'Discover', text: 'We map goals, users and requirements into a clear scope.' },
  { when: 'Week 2', title: 'Design', text: 'Wireframes and clickable prototypes you approve before build.' },
  { when: 'Sprints', title: 'Develop', text: 'Two-week sprints with a live demo at the end of each.' },
  { when: 'Pre-launch', title: 'Test', text: 'Manual and automated QA across devices and browsers.' },
  { when: 'Ongoing', title: 'Launch & grow', text: 'Go-live, training, monitoring and continuous upgrades.' },
];

export const industries = [
  { name: 'Retail & e-commerce', text: 'Online stores, POS, loyalty.' },
  { name: 'Restaurants & food', text: 'Ordering, delivery, kitchen flow.' },
  { name: 'Healthcare', text: 'Clinic, pharmacy and lab systems.' },
  { name: 'Education', text: 'Portals, LMS and school ERP.' },
  { name: 'Manufacturing', text: 'Production, stock, procurement.' },
  { name: 'Real estate', text: 'Listings, CRM and booking.' },
  { name: 'Logistics', text: 'Fleet, rider and tracking apps.' },
  { name: 'Startups', text: 'MVPs built to raise and scale.' },
];

export const projects = [
  { color: 'navy', name: 'EventSphere', kind: 'MERN', title: 'Event & expo management platform', text: 'Booth booking on drag-and-drop floor plans, QR-code PDF passes, exhibitor and attendee dashboards, OTP password reset and an admin analytics panel.', stack: 'MongoDB · Express · React · Node.js · JWT', url: 'https://event-display-frontend.vercel.app/' },
  { color: 'blue', name: 'SmartSociety', kind: 'ASP.NET Core', title: 'Housing society management system', text: 'Four role-based portals for admins, residents, guards and maintenance: bills with PDF invoices, QR visitor passes, complaints, amenity booking, polls and alerts.', stack: 'C# · EF Core · SQL Server · Identity', url: 'https://smartsociety.runasp.net/' },
  { color: 'pink', name: 'Vehicle Showroom', kind: 'ASP.NET Core', title: 'Car showroom & dealership system', text: 'Customer storefront with cart, checkout, order tracking and service requests, plus an admin panel for inventory, sales, billing and staff.', stack: 'C# · ASP.NET Core MVC · SQL Server', url: '' },
  { color: 'deep', name: 'Pen & Paper', kind: 'PHP', title: 'Online stationery store', text: 'An online stationery shop where customers browse products and place orders, built on PHP and MySQL.', stack: 'PHP · MySQL · JavaScript', url: 'https://pen-paper-project.freedev.app/' },
];

// To show a screenshot, put the image in /public/clients/ and set image: '/clients/your-file.jpg'
export const clients = [
  { name: 'Hilton Printers', kind: 'Printing & packaging · Karachi', what: 'Website, admin panel & social reels', text: 'Full redesign of hiltonprinters.com with a 3D-animated homepage, SEO service pages for book, Quran and pharma packaging, and a PHP/MySQL admin panel for content, leads and analytics — plus branded social media reels.', stack: 'PHP · MySQL · Three.js · SEO · Video', url: 'https://hiltonprinters.com/', image: '' },
  { name: 'Gaba National', kind: 'Corporate client', what: 'Business website', text: 'A fast, modern company website built on Next.js and deployed on Vercel.', stack: 'Next.js · React · Vercel', url: '', image: '' },
  { name: 'Grocery & ration supplier', kind: 'Retail client', what: 'Customer order portal, admin panel & POS', text: 'An online ordering portal for the client’s customers, an admin panel to manage orders and stock, and an in-store POS — with a voiceover tutorial video showing customers how to order.', stack: 'Web app · POS · Tutorial video', url: '', image: '' },
  { name: 'A. Razzak Book Stall', kind: 'Stationery retail · Saddar, Gulshan-e-Iqbal, Sharafabad', what: 'Promo videos & AI reels', text: 'Promotional video editing and trending AI character reels for the shop’s three Karachi branches, made for Meta ad campaigns.', stack: 'Video editing · AI reels · Meta ads', url: '', image: '' },
];

export const why = [
  { title: 'Senior-level quality', text: 'Clean, documented code reviewed before every release.' },
  { title: 'Transparent pricing', text: 'Clear estimates and milestones — no surprise invoices.' },
  { title: 'You own everything', text: 'Full source code, designs and accounts handed to you.' },
  { title: 'Support after launch', text: 'We stay on to fix, improve and scale as you grow.' },
];
