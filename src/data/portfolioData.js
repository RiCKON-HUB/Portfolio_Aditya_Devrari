/* ==========================================================================
   PORTFOLIO DATA – THE ONLY FILE YOU NEED TO EDIT FOR MOST CHANGES
   --------------------------------------------------------------------------
   Every section of the website reads from this file.
   Search for "EDIT HERE" to find the places you will most likely change.
   Icons: use any name listed in src/components/Icon.jsx
   ========================================================================== */

// ---------------------------------------------------------------- THEME
// EDIT HERE: Change theme colours (applied site-wide)
export const theme = {
  navy: "#10243A",
  white: "#FFFFFF",
  background: "#F5F7FA",
  accent: "#4A90E2",
  text: "#263445",
};

// ---------------------------------------------------------------- PERSONAL INFO
export const personal = {
  name: "Aditya Devrari",
  role: "MBA Student | Finance & Business Analytics Enthusiast",
  headline: "Connecting Financial Insights with Data-Driven Business Decisions.",
  // EDIT HERE: Update your professional introduction
  intro:
    "I am a Commerce graduate pursuing an MBA, passionate about understanding financial performance, analysing business data, and developing strategic solutions to business challenges.",
  availability: "Open to Learning & Opportunities",
  // EDIT HERE: Replace public/images/profile.jpg with a new photo (keep the same file name)
  photo: "images/profile.jpg",
  // EDIT HERE: Put your CV at public/Aditya_Devrari_CV.pdf, then set available: true
  cv: { file: "Aditya_Devrari_CV.pdf", available: false },
  brandKeywords: [
    "Analytical Thinking",
    "Financial Understanding",
    "Business Intelligence",
    "Strategic Decision-Making",
    "Leadership",
    "Continuous Learning",
    "Entrepreneurial Mindset",
  ],
};

// ---------------------------------------------------------------- SOCIAL + CONTACT
// EDIT HERE: Replace values containing "YOUR-" or "XXXXX" with your real details.
// Items that still contain a placeholder are automatically hidden on the website.
export const contact = {
  email: "adimy8475@gmail.com",
  phone: "+91 XXXXX XXXXX", // EDIT HERE: your contact number (hidden until changed)
  location: "India",
  linkedin: "https://www.linkedin.com/in/aditya-devrari-a136a2429",
  github: "https://github.com/RiCKON-HUB", // EDIT HERE: your GitHub profile URL
  // OPTIONAL: paste a Formspree endpoint (https://formspree.io) to send form messages
  // directly. Leave empty to use the built-in mailto: option.
  formEndpoint: "",
};

// ---------------------------------------------------------------- ABOUT
export const about = {
  paragraphs: [
    "I am a Commerce graduate currently pursuing my MBA at Lovely Professional University (LPU), with a strong interest in Finance, Business Analytics, and strategic decision-making.",
    "My academic interests include corporate finance, financial statement analysis, financial performance evaluation, and data-driven business strategy. I enjoy analysing business problems, understanding financial performance, and exploring how analytical tools can support better managerial decisions.",
    "I believe in discipline, consistency, integrity, and continuous learning, and I want to combine financial knowledge with analytical and technical capabilities while gaining practical corporate experience.",
  ],
  statement:
    "I believe that effective business decisions come from combining financial understanding, analytical thinking, and a clear understanding of business objectives.",
  highlights: [
    { icon: "Landmark", title: "Finance & Business Understanding", text: "Corporate finance, financial statements and performance evaluation." },
    { icon: "Brain", title: "Analytical & Problem-Solving Mindset", text: "Structured thinking to turn business data into clear insight." },
    { icon: "Rocket", title: "Leadership & Entrepreneurial Interest", text: "School leadership experience and an independent brand concept." },
  ],
};

// ---------------------------------------------------------------- EDUCATION
// EDIT HERE: Fill in the [EDITABLE] fields. Leave "" to hide a field.
export const education = [
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Lovely Professional University (LPU)",
    status: "Currently Pursuing",
    detail: "Academic Year: First Year",
    period: "Expected graduation: [EDITABLE]",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    // EDIT HERE: Confirm the college name (taken from your B.Com merit certificate)
    institution: "Government Post Graduate College, Gopeshwar (Chamoli) – Sri Dev Suman Uttarakhand University",
    status: "Completed",
    detail: "Second position in class, session 2024–25 (Meritorious Student Certificate)",
    period: "Graduation year: [EDITABLE]",
  },
  {
    degree: "Senior Secondary (Class XII) – Uttarakhand Board",
    institution: "Subodh Prem Vidya Mandir Inter College, Gopeshwar, Chamoli",
    status: "Completed",
    detail: "First Division, 81.2% (per the UPWWA commendation certificate)",
    period: "Session 2021–22",
  },
];

// ---------------------------------------------------------------- ACHIEVEMENTS
// Shown in the "Achievements & Recognition" section at the end of the page.
// EDIT HERE: To add one, copy an object. "image" is optional proof (put the file in
// public/documents/ and write the path without a leading slash). Newest first.
export const achievements = [
  {
    icon: "Medal",
    title: "Meritorious Student Certificate – Second Position in Class",
    issuer: "Government PG College Gopeshwar, Chamoli · Uttarakhand Chief Minister Higher Education Incentive Scheme",
    date: "25 Apr 2026",
    text: "Recognised for academic excellence after securing second position in class in B.Com, academic session 2024–25.",
    image: "documents/ach-merit-bcom.jpg",
  },
  {
    icon: "Award",
    title: "Commendation for Class XII Result – First Division (81.2%)",
    issuer: "Uttarakhand Police Wives Welfare Association (UPWWA)",
    date: "18 Oct 2022",
    text: "Appreciated for securing First Division with 81.2% in the Uttarakhand Board Class XII examination, 2021–22.",
    image: "documents/ach-upwwa-class12.jpg",
  },
  {
    icon: "Users",
    title: "Certificate of Appreciation – General Monitor",
    issuer: "Subodh Prem Vidya Mandir Inter College, Gopeshwar, Chamoli",
    date: "24 Jul 2021",
    text: "Recognised for dedication, integrity and responsibility as General Monitor for session 2021–22, maintaining discipline and assisting teachers and peers.",
    // NOTE: this image carries a small Gemini sparkle mark. Replace it with a scan or photo of the
    // original paper certificate (same file name) before sharing your site with recruiters.
    image: "documents/ach-general-monitor.jpg",
  },
  {
    icon: "Medal",
    title: "Consistent Academic Performer",
    issuer: "B.Com",
    date: "",
    text: "Consistently secured a position among the top three students during every year of B.Com.",
    image: "",
  },
  {
    icon: "Award",
    title: "State Government Scholarship",
    issuer: "State Government",
    date: "",
    text: "Received a State Government Scholarship for academic excellence throughout undergraduate studies.",
    image: "",
  },
];

// ---------------------------------------------------------------- PROJECTS
// EDIT HERE: Add a new academic project by copying one object below and editing it.
// Files: put screenshots in public/projects/, reports/Excel in public/documents/,
// then write the path WITHOUT a leading slash, e.g. image: "projects/wacc-chart.png".
// Leave a field "" and the site shows "Project Preview Coming Soon" / hides the button.
export const projects = [
  {
    id: "wacc-paints",
    title: "Comparative WACC Analysis of Asian Paints, Berger Paints and Kansai Nerolac",
    category: "Corporate Finance",
    overview:
      "An academic corporate finance project analysing the cost of capital, financing structure, and financial characteristics of three leading Indian paint companies.",
    objectives: [
      "Compare the Weighted Average Cost of Capital of the three companies",
      "Interpret cost of equity, cost of debt and capital structure from annual reports",
      "Draw comparative financial conclusions",
    ],
    keyAreas: ["Weighted Average Cost of Capital", "Cost of Equity", "Cost of Debt", "Capital Asset Pricing Model", "Capital Structure Analysis", "Effective Tax Rate", "Comparative Financial Analysis", "Annual Report Interpretation"],
    tools: ["Microsoft Excel", "Financial Statements", "Annual Reports", "CAPM Framework"],
    skills: ["Corporate Finance", "Financial Statement Analysis", "WACC & CAPM"],
    image: "", report: "", excel: "", dashboard: "", repo: "",
    // EDIT HERE: Add real tables / findings below when you are ready (never invented numbers).
    sections: [
      { label: "WACC calculation tables", content: "" },
      { label: "Cost of equity calculations", content: "" },
      { label: "Cost of debt calculations", content: "" },
      { label: "Comparative financial charts", content: "" },
      { label: "Company-wise findings", content: "" },
      { label: "Final conclusion", content: "" },
    ],
  },
  {
    id: "ratio-analysis",
    title: "Financial Ratio and Performance Analysis",
    category: "Financial Analysis",
    overview:
      "An academic project evaluating company financial health through liquidity, solvency, and profitability ratios, with competitor comparison.",
    objectives: [
      "Assess liquidity, solvency and profitability using standard ratios",
      "Compare a company's performance with a competitor",
      "Interpret what the ratios indicate about financial health",
    ],
    keyAreas: ["Current Ratio", "Liquid Ratio", "Cash Ratio", "Debt-Equity Ratio", "Interest Coverage Ratio", "Proprietary Ratio", "Profitability Analysis", "Competitor Comparison"],
    tools: ["Microsoft Excel", "Financial Statements"],
    skills: ["Ratio Analysis", "Financial Interpretation", "Comparative Analysis"],
    image: "", report: "", excel: "", dashboard: "", repo: "",
    sections: [
      { label: "Financial dashboard", content: "" },
      { label: "Ratio tables", content: "" },
      { label: "Charts", content: "" },
      { label: "Interpretation", content: "" },
    ],
  },
  {
    id: "t-test",
    title: "Independent Two-Sample T-Test Using Microsoft Excel",
    category: "Statistical Data Analysis",
    overview:
      "A statistical analysis exercise comparing two independent groups to evaluate whether their average units sold differ significantly. The test provides statistical evidence of a difference; it does not by itself prove what caused it.",
    objectives: [
      "Formulate null and alternative hypotheses",
      "Run a two-tailed independent t-test assuming unequal variances",
      "Make a statistical decision from the p-value",
    ],
    keyAreas: ["Hypothesis Formulation", "Null and Alternative Hypotheses", "Independent Two-Sample T-Test", "Unequal Variance", "Two-Tailed Significance Testing", "P-Value Interpretation", "Statistical Decision-Making"],
    tools: ["Microsoft Excel", "Statistical Analysis"],
    skills: ["Hypothesis Testing", "Data Interpretation", "Statistical Decision-Making"],
    image: "", report: "", excel: "", dashboard: "", repo: "",
    sections: [
      { label: "Sample means", content: "" },
      { label: "Test statistic", content: "" },
      { label: "P-value", content: "" },
      { label: "Conclusion", content: "" },
    ],
  },
  {
    id: "business-research",
    title: "Business Research and Decision Analysis",
    category: "Business Research",
    overview:
      "Academic business research activities involving structured analysis of business problems, evidence evaluation, and managerial decision-making.",
    objectives: [
      "Analyse business problems in a structured way",
      "Evaluate evidence, including critically checking AI outputs",
      "Arrive at management recommendations",
    ],
    keyAreas: ["Business Performance Analysis", "Hypothesis Development", "Data Interpretation", "Evidence-Based Decision-Making", "AI-Assisted Business Research", "Critical Evaluation of AI Outputs", "Management Recommendations"],
    tools: ["Microsoft Excel", "AI-assisted research tools"],
    skills: ["Business Research", "Critical Thinking", "Managerial Decision-Making"],
    image: "", report: "", excel: "", dashboard: "", repo: "",
    sections: [
      { label: "Research reports", content: "" },
      { label: "Analytical frameworks", content: "" },
      { label: "Business findings", content: "" },
    ],
  },
];

// ---------------------------------------------------------------- SKILLS
// level: "Foundational" (studied and applied in coursework) | "Developing" (currently learning)
// EDIT HERE: Move a skill to a different level only when you are genuinely ready to.
export const skills = [
  {
    category: "Finance", icon: "Landmark",
    items: [
      { name: "Financial Management", level: "Foundational" },
      { name: "Financial Statement Analysis", level: "Foundational" },
      { name: "WACC Fundamentals", level: "Foundational" },
      { name: "CAPM Fundamentals", level: "Foundational" },
      { name: "Financial Ratio Analysis", level: "Foundational" },
      { name: "Capital Budgeting Fundamentals", level: "Foundational" },
      { name: "Corporate Finance", level: "Foundational" },
    ],
  },
  {
    category: "Data & Analytics", icon: "BarChart3",
    items: [
      { name: "Advanced Microsoft Excel", level: "Developing" },
      { name: "SQL", level: "Developing" },
      { name: "Python", level: "Developing" },
      { name: "Power BI", level: "Developing" },
      { name: "Tableau", level: "Developing" },
      { name: "Financial Modelling", level: "Developing" },
      { name: "Data Visualization", level: "Developing" },
    ],
  },
  {
    category: "Management", icon: "Users",
    items: ["Leadership", "Teamwork", "Problem-Solving", "Business Understanding", "Decision-Making", "Adaptability"].map((name) => ({ name, level: "Core strength" })),
  },
  {
    category: "Communication", icon: "MessageSquare",
    items: [
      { name: "Professional Communication", level: "Core strength" },
      { name: "Presentation Skills", level: "Core strength" },
      { name: "Group Discussions", level: "Core strength" },
      { name: "English Communication Development", level: "Developing" },
    ],
  },
];

// ---------------------------------------------------------------- LEADERSHIP
// EDIT HERE: Your certificate says "General Monitor" (session 2021–22). If you also held the
// Head Boy post, add it here with proof; the site only states what your documents support.
export const leadership = {
  title: "School General Monitor",
  type: "School Leadership Experience · Class XII, Session 2021–22",
  overview:
    "Served as General Monitor at Subodh Prem Vidya Mandir Inter College, Gopeshwar, maintaining discipline, assisting teachers and peers, and building leadership, accountability and team coordination skills. Recognised with a Certificate of Appreciation from the Principal.",
  competencies: ["Leadership and Responsibility", "Communication", "Team Coordination", "Decision-Making", "Accountability", "Managing Responsibilities"],
  proof: "documents/ach-general-monitor.jpg",
};

// ---------------------------------------------------------------- TRAVEL MANAGEMENT EXPERIENCE
// EDIT HERE: Fill in organisation / period, and change the text to match exactly what you did.
// Photos live in public/images/ (travel-1.jpg ... travel-5.jpg). To add or replace a photo,
// drop the file in public/images/ and edit the "photos" list. Only publish photos of people
// who are comfortable appearing on a public website.
export const travelExperience = {
  title: "International Travel Management",
  type: "Practical Experience",
  organisation: "[EDITABLE – company / self-managed]",
  period: "[EDITABLE – period]",
  overview:
    "Managed travel for international guests, mainly from Russia and other Russian-speaking backgrounds, supporting them during their trips across India.",
  // EDIT HERE: Keep only the items that are true for your role
  areas: ["Travel Coordination", "Guest Assistance", "Itinerary Support", "Cross-Cultural Communication", "Problem-Solving on the Ground", "Group Management"],
  learning:
    "Working directly with international guests built my communication, responsibility and people-management skills, and showed me how service quality shapes customer experience.",
  photos: [
    { src: "images/travel-4.jpg", caption: "Group visit with international guests" },
    { src: "images/travel-2.jpg", caption: "Group tour in the mountains" },
    { src: "images/travel-5.jpg", caption: "Temple visit with guests" },
    { src: "images/travel-3.jpg", caption: "Guided walk with the group" },
    { src: "images/travel-1.jpg", caption: "Time with guests between trips" },
  ],
};

// ---------------------------------------------------------------- ENTREPRENEURSHIP
// EDIT HERE: Add images in public/images/ and list them in "gallery" / "logo" / "instagram".
export const entrepreneurship = {
  title: "LASAPIEN – Clothing Brand Concept",
  type: "Independent entrepreneurial exploration (concept stage)",
  overview:
    "An independent entrepreneurial exploration focused on developing a premium streetwear and luxury-inspired clothing brand. It is a brand concept, not an established operating company.",
  areas: ["Brand Identity", "T-Shirt Design Concepts", "Product Positioning", "Colour Palettes", "Visual Branding", "Instagram Marketing", "Teaser Campaigns"],
  learning:
    "This initiative strengthened my understanding of branding, creativity, customer positioning, and entrepreneurship, and how a consistent identity shapes how customers perceive a product.",
  logo: "",          // e.g. "images/lasapien-logo.png"
  instagram: [],     // e.g. ["images/insta-1.jpg", "images/insta-2.jpg"]
  gallery: [],       // e.g. ["images/tee-1.jpg"]
  // EDIT HERE: Replace with your real brand colours
  palette: [
    { name: "Colour 1", hex: "#10243A" },
    { name: "Colour 2", hex: "#4A90E2" },
    { name: "Colour 3", hex: "#F5F7FA" },
  ],
};

// ---------------------------------------------------------------- CAREER
export const career = {
  description:
    "I am interested in roles where financial knowledge, data analysis, and business strategy come together to support better decisions.",
  roles: [
    { icon: "LineChart", title: "Financial Analyst" },
    { icon: "Search", title: "Business Analyst" },
    { icon: "Landmark", title: "Corporate Finance" },
    { icon: "Calculator", title: "Financial Planning & Analysis" },
    { icon: "Compass", title: "Management Trainee" },
    { icon: "PieChart", title: "Business Intelligence Analyst" },
  ],
  ambition:
    "To gain meaningful corporate experience, understand business operations, develop strong managerial capabilities, and eventually establish my own business.",
};

// ---------------------------------------------------------------- LEARNING
// Ongoing learning objectives (NOT certifications – those are in the list below).
// EDIT HERE: Add or remove learning goals.
export const learning = [
  { icon: "FileSpreadsheet", title: "Advanced Excel" },
  { icon: "Calculator", title: "Financial Modelling" },
  { icon: "Database", title: "SQL for Data Analysis" },
  { icon: "Code2", title: "Python for Business Analytics" },
  { icon: "BarChart3", title: "Power BI" },
  { icon: "PieChart", title: "Data Visualization" },
  { icon: "LineChart", title: "Financial Analysis" },
  { icon: "Layers", title: "Business Intelligence" },
  { icon: "MessageSquare", title: "Professional Communication" },
];

// ---------------------------------------------------------------- CERTIFICATIONS
// Details below come from your certificates. To show a "View Certificate" button:
//   1. Put the PDF in public/certificates/ using the file name given in "file".
//   2. Change uploaded: false -> true.
// EDIT HERE: To add a new certificate, copy one object and edit it.
const ey = "Ernst & Young Associates LLP";
const li = "LinkedIn Learning";
export const certifications = [
  // ---- Ernst & Young Associates LLP (eLearning programs, 2 hours each)
  { title: "AI Literacy Essentials", issuer: ey, date: "2026-11-11", duration: "2 hours", credentialId: "DD7CX41Q21LBZ", file: "certificates/ey-ai-literacy-essentials.pdf", uploaded: false },
  { title: "AI for Productivity", issuer: ey, date: "2026-11-11", duration: "2 hours", credentialId: "5K1XRIG3JMC9O", file: "certificates/ey-ai-for-productivity.pdf", uploaded: false },
  { title: "AI in Spreadsheets", issuer: ey, date: "2026-11-12", duration: "2 hours", credentialId: "E93LXS6A90VGM", file: "certificates/ey-ai-in-spreadsheets.pdf", uploaded: false },
  { title: "AI Powered Cybersecurity", issuer: ey, date: "2026-11-12", duration: "2 hours", credentialId: "REAOI6WA5PEM8", file: "certificates/ey-ai-powered-cybersecurity.pdf", uploaded: false },
  { title: "AI in Creativity", issuer: ey, date: "2026-11-12", duration: "2 hours", credentialId: "T67ICIC5C9PN8", file: "certificates/ey-ai-in-creativity.pdf", uploaded: false },
  { title: "Design Thinking & UX/UI Fundamentals", issuer: ey, date: "2026-11-12", duration: "2 hours", credentialId: "EZMELQ5VZU9GL", file: "certificates/ey-design-thinking-ux-ui.pdf", uploaded: false },
  { title: "Prompt Engineering for Study and Work", issuer: ey, date: "2026-11-12", duration: "2 hours", credentialId: "38FO2QA5P9JP6", file: "certificates/ey-prompt-engineering.pdf", uploaded: false },
  { title: "Agentic AI", issuer: ey, date: "2026-11-13", duration: "2 hours", credentialId: "DPW2V9V83HNB6", file: "certificates/ey-agentic-ai.pdf", uploaded: false },
  { title: "Information & Media Literacy", issuer: ey, date: "2026-11-13", duration: "2 hours", credentialId: "0IFUZ3BD1HSTH", file: "certificates/ey-information-media-literacy.pdf", uploaded: false },
  { title: "AI for Career Readiness", issuer: ey, date: "2026-11-23", duration: "2 hours", credentialId: "DGX94AF7NW16Y", file: "certificates/ey-ai-for-career-readiness.pdf", uploaded: false },

  // ---- LinkedIn Learning
  { title: "Complete Guide to SQL for Data Engineering: from Beginner to Advanced", issuer: li, date: "2026-09-22", duration: "7 h 15 min", skills: ["Data Engineering", "SQL"], credentialId: "3cc14db65a20725d7e966a984bbe89b07b08a9e06117b99b13a16d4f7d392af2", file: "certificates/li-sql-data-engineering.pdf", uploaded: false },
  { title: "Mastering Business Intelligence with DAX, Power BI, and Excel by Microsoft Press", issuer: li, date: "2026-09-22", duration: "10 h 2 min", skills: ["Business Intelligence (BI)", "Microsoft Power BI", "Microsoft Excel"], credentialId: "2aed9fd7d270ae9b5881dc163192569c99ac332f69a5ceda6d08df80dfcb8046", file: "certificates/li-bi-dax-power-bi-excel.pdf", uploaded: false },
  { title: "Predictive Analytics Essential Training: Data Mining", issuer: li, date: "2026-10-10", duration: "2 h 2 min", skills: ["CRISP-DM", "Data Mining", "Predictive Analytics"], credentialId: "4e4b6a105220b679f1d4827d6102a06de7d250a8af362e850e1a4f07229b1fcd", file: "certificates/li-predictive-analytics-data-mining.pdf", uploaded: false },
  { title: "Data Science Foundations: Data Assessment for Predictive Modeling", issuer: li, date: "2026-10-10", duration: "4 h 8 min", skills: ["Data Science Foundations", "CRISP-DM", "Data Assessment"], credentialId: "fa23732ccab17e0dc8319ea8a447a042f5eca84d5175d33fd158cf7e99b1190a", file: "certificates/li-data-science-foundations.pdf", uploaded: false },
  { title: "Data Visualization for Data Analysts and Analytics", issuer: li, date: "2026-10-10", duration: "1 h 44 min", skills: ["Data Visualization"], credentialId: "f6c3d42cad718eee0d709c7448d2e53ea88f68b72d03a7085d2b0fce297e9f06", file: "certificates/li-data-visualization.pdf", uploaded: false },
  { title: "Tableau Essential Training 2026", issuer: li, date: "2026-10-10", duration: "8 h 4 min", skills: ["Tableau", "Data Visualization", "Data Management"], credentialId: "b69774f86aa46df2a8030b3bde56235a9141ddc3087200a4834658ff68740e1d", file: "certificates/li-tableau-essential-training.pdf", uploaded: false },
  { title: "Python Essential Training", issuer: li, date: "2026-10-10", duration: "4 h 23 min", skills: ["Python (Programming Language)"], credentialId: "0384e126345254bc3da2a4fe2872e4068e3af557cc0398b090ec339dbebba8d5", file: "certificates/li-python-essential-training.pdf", uploaded: false },
  { title: "Excel: Economic Analysis and Data Analytics", issuer: li, date: "2026-10-10", duration: "2 h 26 min", skills: ["Data Analytics", "Economic Analysis", "Microsoft Excel"], credentialId: "c58cb6daa9d78569a3d5120c32ba9933afb4485bf15015b601676d4538b2a03d", file: "certificates/li-excel-economic-analysis.pdf", uploaded: false },
  { title: "Mastering PLC Programming: The Software Engineering Survival Guide to Automation Programming", issuer: li, date: "2026-11-25", duration: "12 h 33 min", skills: ["Software Engineering Practices", "Programmable Logic Controller (PLC)", "Process Automation"], credentialId: "d440b9d1f38ce050046b7b98308f314deeb7393451b958f95bfa35a20b07df49", file: "certificates/li-plc-programming.pdf", uploaded: false },
  { title: "Getting Started with AI and Machine Learning (Learning Path)", issuer: li, date: "2026-11-27", duration: "13 h 21 min", skills: ["Reinforcement Learning", "Neural Networks", "Machine Learning"], credentialId: "425fa76dc02c002636bca154429bbf273f913810a261d192f70885f204b92b08", file: "certificates/li-ai-machine-learning-path.pdf", uploaded: false },
];

// ---------------------------------------------------------------- FOOTER
export const footer = {
  tagline: "Building knowledge. Analysing possibilities. Creating value.",
};
