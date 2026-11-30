/* Geneavour Innovations — site content (edit text here) */
(function () {
  "use strict";
  const deepFreeze = o => { Object.values(o).forEach(v => { if (v && typeof v === "object") deepFreeze(v); }); return Object.freeze(o); };

  /* Contact details are assembled at runtime (not written as plain text in the HTML)
     so simple e-mail/phone harvesting bots cannot scrape them from the page source. */
  const p = ["233", "594", "251", "418"];
  const e = ["jamesappiah501", "gmail.com"];
  const CONTACT = {
    name: "James Appiah",
    wa: p.join(""),
    phone: "+" + p.join(""),
    phonePretty: "+233 59 425 1418",
    email: e.join("@"),
    loc: "Esikafoambantem No. 1, Takoradi, Ghana"
  };

  /* Service tuple: [iconKey, name, short description, longer description (optional)] */
  const DIVISIONS = [
    { id: "digital", short: "Digital Solutions", title: "Digital Solutions & Software Development", icon: "globe", active: true, img: "hero-digital.svg",
      intro: "Websites, web apps, mobile apps and digital platforms that help businesses grow, sell and serve customers online.",
      overview: "From a simple business website to a full e-commerce store or custom management system, we design and build digital products that look professional, load fast and are easy for your customers to use.",
      services: [
        ["globe", "Website Development", "Business websites, corporate websites, portfolio websites", "Responsive, fast websites that present your brand professionally and turn visitors into enquiries."],
        ["cart", "E-commerce", "Online stores, shopping platforms, payment integration", "Online shops with product catalogues, carts, checkout and Mobile Money / card payment integration."],
        ["layout", "Web Applications", "Booking systems, management systems, customer portals", "Custom web systems for bookings, records, inventory and customer self-service."],
        ["mobile", "Mobile Applications", "Android and iOS application development", "Mobile apps that put your service in your customers' pockets."],
        ["users", "Digital Platforms", "Affiliate websites, marketing platforms, online communities", "Platforms that connect people, products and promotions."],
        ["pen", "UI/UX Design", "Website layouts, wireframes, user interface design", "Clean, intuitive interfaces designed around how real users think and click."],
        ["trending", "Digital Marketing", "SEO, online advertising, digital brand development", "Get found on Google and grow your online brand with targeted campaigns."],
        ["cog", "Software Solutions", "Custom business software and automation", "Tools that automate repetitive work and save your team time."]
      ],
      tools: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Paystack / MoMo"],
      faq: [
        ["How long does a business website take?", "A standard business website typically takes 1–3 weeks depending on the number of pages and how ready your content is."],
        ["Can you integrate Mobile Money and Visa card payments?", "Yes. Online stores can accept Mobile Money (MTN MoMo, Telecel Cash, AirtelTigo Money) and Visa / Mastercard through secure providers such as Paystack or Flutterwave. Try it in our Endeavour Stores template."],
        ["Will my website work on phones?", "Every site we build is fully responsive and tested on mobile, tablet and desktop."],
        ["Do you offer maintenance after launch?", "Yes. We offer ongoing support, updates and hosting guidance after your project goes live."]
      ] },
    { id: "electrical", short: "Electrical & Engineering", title: "Electrical & Engineering Solutions", icon: "bolt", active: false, img: "hero-electrical.svg",
      intro: "Electrical design, power systems, automation and renewable energy solutions for homes, businesses and industry.",
      overview: "Our electrical division will deliver design, analysis and consultancy for power, industrial and renewable energy systems.",
      note: "Some installation, consultancy and regulated engineering services may require appropriately qualified and licensed personnel or business approvals.",
      services: [
        ["chart", "Electrical Design", "Electrical line diagrams, single-line diagrams, wiring diagrams"],
        ["bolt", "Power Systems", "Power distribution, load analysis and system studies"],
        ["factory", "Industrial Electrical", "Motors, control panels and industrial electrical systems"],
        ["sliders", "Automation", "Control systems, motor control and automation design"],
        ["sun", "Renewable Energy", "Solar PV design, energy management and related solutions"],
        ["clipboard", "Electrical Consultancy", "Technical assessment and engineering support"],
        ["wrench", "Maintenance Solutions", "Electrical maintenance planning and technical documentation"]
      ],
      tools: ["ETAP", "PVsyst", "CADe SIMU", "PLC Systems"],
      faq: [["When will this division open?", "We are preparing this division now. Use “Notify Me” and we will contact you as soon as services go live."]] },
    { id: "design", short: "Design & Simulation", title: "Engineering Design, CAD & Simulation", icon: "layers", active: false, img: "hero-design.svg",
      intro: "Modelling, simulation and engineering design with industry-standard tools.",
      overview: "We will support engineers, students and businesses with accurate models, simulations and engineering documentation.",
      services: [
        ["activity", "MATLAB & Simulink", "Modelling, simulation and control system projects"],
        ["sliders", "CADe SIMU", "Electrical control and motor circuit simulations"],
        ["cpu", "Circuit Design", "Electrical and electronic circuit development"],
        ["sigma", "System Modelling", "Mathematical and engineering system modelling"],
        ["file", "Technical Documentation", "Engineering reports, drawings and project documentation"]
      ],
      tools: ["MATLAB", "Simulink", "CADe SIMU"],
      faq: [["When will this division open?", "Design & simulation services are in preparation. Use “Notify Me” to register your interest."]] },
    { id: "emerging", short: "Emerging Technologies", title: "Emerging Technologies & Intelligent Systems", icon: "spark", active: false, img: "hero-emerging.svg",
      intro: "AI, IoT, robotics and smart systems that bring intelligence to everyday operations.",
      overview: "This division will explore and deliver intelligent, connected solutions for businesses and industry.",
      services: [
        ["spark", "Artificial Intelligence", "AI-powered applications and intelligent solutions"],
        ["factory", "Industrial Automation", "Automated processes and intelligent control"],
        ["wifi", "Internet of Things", "Smart monitoring and connected devices"],
        ["bot", "Robotics", "Robotic systems and automation concepts"],
        ["home", "Smart Systems", "Intelligent monitoring and control systems"],
        ["chart", "Data Solutions", "Data analysis, visualisation and intelligent reporting"],
        ["cloud", "Cloud Technologies", "Cloud-based platforms and connected solutions"]
      ],
      tools: ["Python", "TensorFlow", "Arduino", "Raspberry Pi", "ESP32", "AWS / Azure"],
      faq: [["When will this division open?", "Emerging technology services are under development. Use “Notify Me” to stay updated."]] },
    { id: "research", short: "Research & Development", title: "Research, Development & Innovation", icon: "flask", active: false, img: "hero-research.svg",
      intro: "Research, prototyping and testing that turns new ideas into working technology.",
      overview: "Our R&D division will investigate, prototype and test new engineering and technology concepts.",
      services: [
        ["flask", "Research Projects", "Engineering and technology research"],
        ["bulb", "Product Development", "Concept development and product design"],
        ["box", "Prototyping", "Development and testing of prototypes"],
        ["gauge", "Technology Testing", "System testing and performance evaluation"],
        ["leaf", "Innovation Projects", "Experimental and innovative technology projects"],
        ["book", "Technical Research", "Feasibility studies and technical investigations"]
      ],
      tools: ["3D Printing", "Rapid Prototyping", "Lab Testing", "Feasibility Analysis"],
      faq: [["When will this division open?", "Research & development services are being prepared. Talk to us about collaboration."]] },
    { id: "products", short: "Technology Products", title: "Technology Products & Solutions", icon: "box", active: false, img: "hero-products.svg",
      intro: "Our long-term vision: developing and owning innovative technology products.",
      overview: "Beyond services, Geneavour Innovations plans to design its own products. The categories below are future development opportunities, not products already developed.",
      services: [
        ["gauge", "Smart Electrical Monitoring Devices", "Future development opportunity"],
        ["bolt", "Energy Management Systems", "Future development opportunity"],
        ["factory", "Industrial Automation Equipment", "Future development opportunity"],
        ["sliders", "Intelligent Control Systems", "Future development opportunity"],
        ["home", "Smart Home Technologies", "Future development opportunity"],
        ["cpu", "Electronic Devices & Embedded Systems", "Future development opportunity"],
        ["sun", "Renewable Energy Technologies", "Future development opportunity"],
        ["car", "Advanced Mobility & Industrial Products", "Future development opportunity"]
      ],
      tools: ["Embedded C", "PCB Design", "IoT Platforms", "Industrial Design"],
      faq: [["Can I buy these products now?", "Not yet — these are future development opportunities. We will announce products as they become available."]] }
  ];

  const TEMPLATES = [
    { id: "store", name: "Endeavour Stores — Online Store", url: "templates/endeavour-stores/index.html",
      desc: "A complete online market: departments, search, quick view, wishlist, cart and checkout with MoMo and Visa card payments.", tags: ["E-commerce", "MoMo & Visa", "Wishlist", "6 pages"] },
    { id: "barber", name: "Kings Cut — Barbershop", desc: "A stylish barbershop website with services & prices, gallery and an interactive appointment booking flow.", tags: ["Booking", "Gallery", "Local Business"] },
    { id: "card", name: "Digital Business Card & Landing Page", desc: "A personal landing page with a 3D flip business card, colour themes, save-contact and share buttons.", tags: ["Personal Brand", "vCard", "One-page"] }
  ];

  const VALUES = [
    ["bulb", "Innovation", "We challenge conventional thinking and continuously explore new possibilities."],
    ["award", "Excellence", "We pursue quality, precision and outstanding performance in every undertaking."],
    ["shield", "Integrity", "We uphold honesty, transparency, accountability and ethical conduct."],
    ["palette", "Creativity", "We transform ideas and imagination into meaningful solutions."],
    ["users", "Collaboration", "We believe great achievements emerge through teamwork, partnerships and shared knowledge."],
    ["heart", "Customer Commitment", "We prioritise customer needs and strive to exceed expectations."],
    ["leaf", "Sustainability", "We develop responsible solutions that contribute to a better future."],
    ["book", "Continuous Growth", "We embrace learning, research and technological advancement."]
  ];

  /* Hero slider. action: [label, type, value, style]  type = go | quote | notify | scroll */
  const SLIDES = [
    { img: "hero-home.svg", badge: "Technology · Engineering · Innovation", live: true,
      title: 'Engineering <span class="grad">Tomorrow,</span> Today.',
      text: "Geneavour Innovations harnesses technology, engineering and creativity to build transformative solutions for individuals, businesses and industries.",
      actions: [["Request a Quote", "quote", "", "btn-primary"], ["Explore Services", "go", "services", "btn-ghost-light"]] },
    { img: "hero-digital.svg", badge: "Now open · Digital Solutions", live: true,
      title: "Websites, apps & online stores that grow your business.",
      text: "Business websites, e-commerce, web & mobile apps, UI/UX and digital marketing — available today.",
      actions: [["View Live Templates", "go", "service/digital", "btn-primary"], ["Get a Quote", "quote", "Website Development", "btn-ghost-light"]] },
    { img: "hero-electrical.svg", badge: "Coming soon · Electrical & Engineering", live: false,
      title: "Power, automation & renewable energy solutions.",
      text: "Electrical design, power systems, industrial electrical and solar PV — our next division is being prepared.",
      actions: [["Notify Me", "notify", "electrical", "btn-accent"], ["Learn More", "go", "service/electrical", "btn-ghost-light"]] },
    { img: "hero-emerging.svg", badge: "Coming soon · Intelligent Systems", live: false,
      title: "AI, IoT & robotics for the industries of tomorrow.",
      text: "Intelligent, connected systems that redefine how businesses operate.",
      actions: [["Notify Me", "notify", "emerging", "btn-accent"], ["Learn More", "go", "service/emerging", "btn-ghost-light"]] },
    { img: "hero-about.svg", badge: "Where Innovation Meets Engineering", live: true,
      title: "The future is not something to anticipate — it is something to create.",
      text: "Discover our mission, vision and the eight core values that drive everything we do.",
      actions: [["About Us", "go", "about", "btn-primary"], ["Contact Us", "go", "contact", "btn-ghost-light"]] }
  ];

  const PROCESS = [
    ["search", "Discover", "We listen to your goals, audience and requirements."],
    ["pen", "Design", "We plan the structure and design a clean, modern interface."],
    ["cpu", "Build", "We develop, test and refine every feature carefully."],
    ["trending", "Launch & Grow", "We go live, support you and help you grow online."]
  ];

  const INDUSTRIES = [
    ["store", "Retail & SMEs", "Websites, online stores and booking systems for small businesses."],
    ["factory", "Manufacturing", "Automation, control systems and industrial electrical support."],
    ["bolt", "Energy & Utilities", "Power systems analysis and renewable energy design."],
    ["grad", "Education", "Engineering simulation and technical documentation for students and institutions."],
    ["heart", "Healthcare", "Appointment systems and patient portals."],
    ["building", "Construction", "Electrical design and technical drawings for building projects."],
    ["gauge", "Oil, Gas & Mining", "Monitoring systems and industrial technology for the Western Region."],
    ["home", "Real Estate & Homes", "Smart home concepts and property websites."]
  ];

  const POSTS = [
    ["globe", "Digital", "Why every Ghanaian small business needs a website", "How a simple website builds trust and brings in customers — even if you already sell on WhatsApp and Instagram."],
    ["sun", "Energy", "Planning a solar PV system: what to know first", "Load analysis, battery sizing and the questions to ask before installation."],
    ["spark", "Emerging Tech", "AI for small businesses: practical first steps", "Simple ways AI tools can save time on customer service, records and marketing."]
  ];

  /* What each technology / tool is — shown when a visitor taps a tool button. [icon, description, what we use it for] */
  const TOOL_INFO = {
    "HTML5": ["file", "The standard language that structures every web page.", "Fast, accessible, search-engine-friendly pages for your business."],
    "CSS3": ["palette", "The styling language for layouts, colours, fonts and animations.", "Beautiful designs that adapt perfectly to phones, tablets and laptops."],
    "JavaScript": ["bolt", "The programming language that makes websites interactive.", "Menus, sliders, forms, shopping carts and booking systems."],
    "React": ["layers", "A modern library for building fast, app-like web interfaces.", "Dashboards, customer portals and web applications."],
    "Node.js": ["cpu", "Runs JavaScript on the server to power back-end systems.", "APIs, management systems and secure business tools."],
    "Paystack / MoMo": ["cart", "Secure online payment gateways for Ghana and Africa.", "Accepting Mobile Money and card payments on your website."],
    "ETAP": ["bolt", "Power system analysis software.", "Load flow, short-circuit and protection studies."],
    "PVsyst": ["sun", "Solar photovoltaic design and simulation software.", "Sizing solar systems and estimating energy production."],
    "CADe SIMU": ["sliders", "Electrical control circuit simulation software.", "Simulating motor control and wiring circuits before building."],
    "PLC Systems": ["factory", "Programmable logic controllers for industrial control.", "Automating machines, motors and industrial processes."],
    "MATLAB": ["chart", "Numerical computing environment for engineers.", "Engineering calculations, data analysis and modelling."],
    "Simulink": ["activity", "Block-diagram simulation of dynamic systems.", "Control system design and simulation projects."],
    "Python": ["cpu", "A versatile programming language.", "AI, data analysis and automation scripts."],
    "TensorFlow": ["spark", "A machine-learning framework.", "Building and training AI models."],
    "Arduino": ["cpu", "Microcontroller platform for electronics prototyping.", "Sensors, smart devices and automation prototypes."],
    "Raspberry Pi": ["cpu", "A small single-board computer.", "IoT gateways, smart monitoring and edge computing."],
    "ESP32": ["wifi", "Wi-Fi and Bluetooth microcontroller.", "Low-cost connected IoT devices."],
    "AWS / Azure": ["cloud", "Leading cloud computing platforms.", "Hosting, storage and connected cloud applications."],
    "3D Printing": ["box", "Additive manufacturing of physical parts.", "Prototype parts and product enclosures."],
    "Rapid Prototyping": ["bulb", "Quickly building working models of ideas.", "Testing concepts early before full development."],
    "Lab Testing": ["flask", "Controlled measurement and validation.", "Checking performance and reliability of systems."],
    "Feasibility Analysis": ["clipboard", "Technical and economic viability studies.", "Deciding if a project is worth pursuing before investing."],
    "Embedded C": ["cpu", "Programming language for device firmware.", "Software running inside electronic products."],
    "PCB Design": ["layers", "Designing printed circuit boards.", "Turning electronic circuits into manufacturable boards."],
    "IoT Platforms": ["wifi", "Cloud dashboards for connected devices.", "Monitoring and controlling smart devices remotely."],
    "Industrial Design": ["pen", "Designing a product's form and ergonomics.", "Attractive, practical product enclosures."]
  };

  /* Start Your Project (quote) page */
  const FEATURES = [
    ["mail", "Contact form"], ["cart", "Online payments"], ["book", "Blog or news"], ["clock", "Online booking"],
    ["layers", "Photo gallery"], ["share", "Social media links"], ["award", "Customer reviews"], ["chat", "FAQ section"]
  ];
  const BUSINESS_TYPES = ["E-commerce / Online store / Online market", "Retail / Shop", "Restaurant / Food", "Beauty / Barbering / Salon", "Health / Clinic / Pharmacy", "Education / School", "Church / NGO", "Real Estate", "Engineering / Construction", "Transport / Logistics", "Personal brand / Portfolio", "Other"];
  const QUOTE_FAQ = [
    ["How much does a website cost?", "It depends on the number of pages and the features you need. After reviewing your request we send you a clear quote with no hidden charges."],
    ["How long does it take?", "Most business websites are ready in 1–3 weeks. Online stores and booking systems can take a little longer depending on features."],
    ["What do I need to provide?", "Your logo, a few photos, your contact details and some information about your business. Don't worry if you don't have everything — we can help you prepare content."],
    ["Can you set up my domain and hosting?", "Yes. We can guide you or set up your domain name (e.g. .com or .com.gh) and hosting for you."],
    ["Can I update the website myself later?", "Yes. We can build it so you can make simple updates, or we can handle updates for you with a maintenance plan."],
    ["How do I pay?", "We accept Mobile Money (MTN MoMo, Telecel Cash, AirtelTigo Money) and Visa / Mastercard. Payment terms are agreed in your quote."],
    ["Can my online store accept MoMo and card payments?", "Yes. We integrate secure payment gateways such as Paystack so your customers can pay with Mobile Money or Visa / Mastercard."]
  ];
  /* How the client prefers to pay Geneavour: [value, label, sub-text, logo class, logo text] */
  const PAYMENT_METHODS = [
    ["Mobile Money", "Mobile Money", "MTN MoMo, Telecel Cash, AirtelTigo Money", "momo", "MoMo"],
    ["Visa / Mastercard", "Visa / Mastercard", "Debit or credit card", "visa", "VISA"]
  ];

  window.GI = window.GI || {};
  Object.assign(window.GI, deepFreeze({ CONTACT, DIVISIONS, TEMPLATES, VALUES, SLIDES, PROCESS, INDUSTRIES, POSTS, TOOL_INFO, FEATURES, BUSINESS_TYPES, QUOTE_FAQ, PAYMENT_METHODS }));
})();
