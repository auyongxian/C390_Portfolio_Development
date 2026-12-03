/* All the text about you. Edit freely.
   Wrap any text in ph("...") to mark it as a placeholder. */
import { ph } from "../utils.js";

export const SITE = {
  name: "Yong Xian",
  fullName: "Au Yong Xian",
  initials: "YX",
  role: "UI/UX Designer",
  school: "Republic Polytechnic",
  status: ph("Open to internships, Mar 2027"),
  heroWords: ["easy websites", "clear user flows", "clickable prototypes", "for real people"],
  lede: "UI/UX design student at Republic Polytechnic. I design websites around the people who use them, then build the prototypes myself. Years of serving customers in F&B, retail and events taught me what frustrates real users.",
  email: "auyongxian@gmail.com",
  linkedin: "https://www.linkedin.com/in/au-yong-xian-19b383262/",
  github: "https://github.com/auyongxian",
  /* [name, issuer, issued, skills, credential URL (or null), credential ID (or null), certificate image] */
  certs: [
    ["Unit Testing in Python", "LinkedIn Learning", "Nov 2026", ["Python", "Unit testing"], null, null, "certs/unit-testing-python.jpg"],
    ["JavaScript: Enhancing the DOM", "LinkedIn Learning", "Jun 2026", ["JavaScript", "DOM"], null, null, "certs/javascript-dom.jpg"],
    ["Connecting to a MongoDB Database Using the MongoDB Shell", "MongoDB", "Jan 2026", ["MongoDB", "MongoDB Shell"], null, "MDBn6r0nknjbu", "certs/mongodb-shell.jpg"],
    ["Getting Started with MongoDB Atlas", "MongoDB", "Jan 2026", ["MongoDB Atlas", "Cloud databases"], null, "MDB6qo8ggadq4", "certs/mongodb-atlas.jpg"],
    ["What Is Scrum?", "LinkedIn Learning", "Nov 2025", ["Scrum"], null, null, "certs/what-is-scrum.jpg"],
    ["Agile Foundations", "LinkedIn Learning", "Nov 2025", ["Agile methodologies", "Agile project management"], null, null, "certs/agile-foundations.jpg"]
  ],
  resume: "resume.pdf",
  bio: [
    "I'm a UI/UX design student at Republic Polytechnic. I like taking a confusing task and redesigning it until it feels obvious, then building a working prototype so people can try it.",
    "My design instincts come from the front line. Serving customers at Chagee, McDonald's and wedding banquets, and delivering meals to elderly residents with Meals On Wheels, showed me how people actually behave when something is hard to use.",
    "I also bring attention to detail and teamwork from event crew, logistics and retail work, where small mistakes are costly.",
    ph("I'm looking for a UI/UX internship where I can design for real users and learn from an experienced team.")
  ],
  log: [
    ["Dec 2026", "Portfolio live for the C390 Milestone 2 review", "Milestone"],
    ["Jun 2026", "Started as a Barista at Chagee", "Work"],
    [ph("2026"), "Led communications and testing for the SME Assist AI chatbot (C240)", "Project"],
    [ph("2026"), "Built SharePlate, a volunteer delivery booking app, for C270 DevOps Essentials", "Project"],
    ["Oct 2025", "Started volunteering with Meals On Wheels", "Volunteer"],
    [ph("Aug 2024"), "Designed Food Express, a restaurant ordering app, in Adobe XD", "Project"],
    ["2024", "Received the Edusave Award (MOE) and ITE Top 10% Award", "Award"]
  ],
  experience: [
    ["Jun 2026 – Present", "Barista", "Chagee", ph("Prepare tea drinks to order, serve customers at the counter and keep the bar clean and stocked."), "chagee"],
    ["Nov 2024 – Mar 2025", "Freelance Event Crew", "Crew Events", "Set up video cameras at AIS for sports events, made sure cameras worked during events, maintained the livestream and handled equipment teardown.", "crew-events"],
    ["Dec 2024", "Warehouse Packer", "DHL", "Fitted bags into containers, packed bags for shipment and kept the work area clean.", "dhl"],
    ["Sep 2024 – Oct 2024", "Wedding Banquet Server", "Atico", "Served food, cleared dishes and explained menu items to guests.", "atico"],
    ["Nov 2023 – Aug 2024", "Retail Assistant", "Vue Tech", "Created website content, handled retail operations for CCTV cameras, served customers, and managed stock, invoices and orders.", "vuetech"],
    ["Nov 2022 – Jan 2023", "Service Crew", "McDonald's", "Managed stock, handled orders, served customers and kept the restaurant clean.", "mcdonalds"]
  ],
  activities: [
    ["Oct 2025 – Present", "Volunteer", "Meals On Wheels", "Deliver food to elderly residents, using a trolley and walking to their homes to hand them their meals and drinks."]
  ],
  awards: [
    ["Edusave Award", "Ministry of Education · 2024"],
    ["Top 10% Award", "ITE · 2024"]
  ],
  languages: [
    ["English", "Good"],
    ["Chinese (Mandarin)", "Fair"]
  ],
  softSkills: ["Adaptability", "Attention to detail", "Teamwork", "Collaboration"],
  timeline: [
    ["2025 – Present", "Republic Polytechnic", ph("Diploma in [course name]. Key modules: [module], C390 Portfolio Development.")],
    [ph("2023 – 2025"), ph("ITE [college and course]"), "Top 10% Award, 2024."],
    ["2018 – 2022", "Zhonghua Secondary School", "GCE 'N' Level."]
  ]
};