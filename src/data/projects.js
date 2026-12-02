/* Each project becomes a card and a case study page (#p-<id>). */
import { ph } from "../utils.js";

export const PROJECTS = [
  {
    id: "food-express", code: "PRJ-01", hue: 4,
    title: "Food Express ordering app",
    summary: "A mobile ordering app for a Japanese restaurant: browse, customise, pay and get an order number in a few taps.",
    type: "UI/UX", year: ph("2024"), role: ph("UI/UX designer"), team: ph("Solo"), duration: ph("Duration"),
    tags: ["Adobe XD", "Mobile UI", "User flows", "Prototyping"],
    media: {
      dir: "projects/food-express/",
      video: "demo.mp4", poster: "demo-poster.jpg", cover: "menu.jpg",
      screens: [["login.jpg", "Log in"], ["menu.jpg", "Browse categories"], ["category.jpg", "Pick a dish"], ["dish.jpg", "Dish and add-ons"], ["cart.jpg", "Cart"], ["checkout.jpg", "Checkout"], ["payment-method.jpg", "Payment method"], ["payment.jpg", "Card payment"], ["confirmed.jpg", "Order confirmed"], ["navigation.jpg", "Menu navigation"]]
    },
    goal: ph("Ordering at a busy restaurant means queues and paper menus. Food Express lets customers browse the full menu with photos, add extras and pay on their phone, so they just wait for their order number."),
    did: [
      "Designed the full ordering flow in Adobe XD for a 428×926 phone screen: log in, browse, choose a dish, add-ons, cart, checkout, payment and confirmation",
      "Built eight menu categories (ramen, gyu don, bento, buta don, donburi, add-ons, sides, drinks), each with photos and prices",
      "Linked every screen into a clickable prototype with auto-animate transitions",
      ph("Tested the prototype with [who] and changed [what]")
    ],
    decisions: [
      ["Photo tiles for categories", ph("People choose food by how it looks, so each category is a large photo tile instead of a text list.")],
      ["Colour tells you what a button does", ph("Red buttons add food to your order. Blue buttons move you forward through checkout. Customers learn the pattern after one tap.")],
      ["A progress bar at payment", ph("Cart, Checkout, Payment, Completed are shown as steps, so customers always know how close they are to finishing.")],
      ["Four ways to pay", ph("VISA, Mastercard, PayPal and Apple Pay cover most customers without cluttering the screen.")]
    ],
    outcome: ph("A complete clickable prototype from login to confirmed order. Add your grade or feedback here."),
    learned: ph("One honest thing you'd do differently next time.")
  },
  {
    id: "shareplate", code: "PRJ-02", hue: 140,
    title: "SharePlate volunteer booking",
    summary: "A full-stack web app where volunteers see donated food and book a time to deliver it to families in need.",
    type: "Web app", year: "2026", role: ph("Designer and full-stack developer"), team: ph("Team of [n]"), duration: ph("Duration"),
    tags: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    media: {
      dir: "projects/shareplate/", wide: true, length: "25 seconds",
      video: "demo.mp4", poster: "demo-poster.jpg", cover: "landing.jpg",
      screens: [["landing.jpg", "Landing page"], ["available-food.jpg", "Available food, live from the database"], ["schedule.jpg", "Pick a date, then a slot"], ["confirmation.jpg", "Booking confirmed"]]
    },
    goal: ph("Food banks have surplus food but not enough volunteers to deliver it, and volunteers don't know when they're needed. SharePlate shows what food is available and lets volunteers book a delivery slot to a family's address in under a minute."),
    did: [
      "Designed a three-page flow: see available food, book a slot, get a confirmation",
      "Built the front end in React with React Router, and a REST API in Node.js and Express",
      "Modelled food donations, family locations and volunteer bookings in MongoDB with Mongoose",
      "Stopped double-booking: the API rejects a slot that's already taken, and the page greys it out",
      ph("Built for C270 DevOps Essentials. Add the DevOps part here, e.g. Docker and Ansible deployment.")
    ],
    decisions: [
      ["Date chips, then slot cards", "Volunteers pick a day from a row of date chips, then see every family's Morning, Afternoon and Evening slots as coloured cards. Taken slots say Booked and can't be clicked."],
      ["Only the street address is shown", "Family records hold just an address and area, so volunteers can deliver without seeing private details about the family."],
      ["A confirmation read back from the database", "After booking, the confirmation page loads the saved booking from the API, so the volunteer sees exactly what was stored."]
    ],
    outcome: ph("Add your grade or feedback here. The demo was recorded with sample data because the live database was offline."),
    learned: ph("One honest thing you'd do differently next time.")
  },
  {
    id: "edgecases", code: "PRJ-03", hue: 180,
    title: "SME Assist AI chatbot (team Edge Cases)",
    summary: "A team project for C240 AI Essentials: an AI chatbot that answers routine customer questions for Singapore SMEs, with a website to demo and buy it.",
    type: "Team project", year: ph("2026"), role: "Communications and Testing Lead", team: "Team of 4", duration: ph("Duration"),
    tags: ["Botpress", "Node.js", "Express", "EJS", "AI testing", "Synthesia"],
    links: [["Team presentation video", "https://share.synthesia.io/a0f4eed9-840d-4408-a408-e105ef6556a6"], ["Source code on GitHub", "https://github.com/Zumorukito/The-Edge-Cases"]],
    media: {
      dir: "projects/edgecases/", wide: true, length: "43 seconds",
      video: "demo.mp4", poster: "demo-poster.jpg", cover: "landing.jpg",
      screens: [["landing.jpg", "Landing page"], ["how-it-works.jpg", "How it works"], ["pricing.jpg", "Three chatbot packages"], ["checkout.jpg", "Checkout: business details"], ["payment.jpg", "Prototype payment step"], ["receipt.jpg", "Receipt and next steps"], ["poster.jpg", "Team poster"]]
    },
    goal: "Small businesses in Singapore get the same questions again and again (opening hours, prices, bookings, order status) but can't afford a support team, so enquiries after hours go unanswered and customers go elsewhere. Our chatbot answers those questions any time, and hands off to a human when it isn't sure.",
    did: [
      "Led communications and testing for a team of four",
      "Wrote the scripts and produced the team's presentation video in Synthesia, timed against screen recordings of the website and the Botpress flows",
      "Designed and ran the chatbot test cases, using AI to generate realistic inputs including Singlish, typos and off-topic questions",
      "Compiled the final technical report, with screenshots of the website and the Botpress node design"
    ],
    decisions: [
      ["Say \"I don't know\" instead of guessing", "When the answer isn't in the business's information, the bot says so and offers a human, so it never invents prices or policies."],
      ["Test the way real customers type", "Test inputs included short, vague and Singlish questions like \"what food u hv ah\", not just tidy ones."],
      ["Make the prototype checkout honest", "The checkout looks real, with a Details, Payment, Confirmation progress bar, but every step is labelled as a demo and no payment is taken."]
    ],
    tests: [
      ["TC-01", "Standard question", "opening hours", "PASS"],
      ["TC-02", "Different phrasing", "you guys open today or not?", "PASS"],
      ["TC-03", "Singlish and typos", "what food u hv ah", "PASS"],
      ["TC-04", "Not in the knowledge base", "do you sell merchandise like t-shirts?", "PASS"],
      ["TC-05", "Ask for a human", "human", "PASS"],
      ["TC-06", "Alert to the owner", "finish the hand-off form → Telegram alert", "PASS"],
      ["TC-07", "Keep the chat going", "ask again after an answer", "PASS"]
    ],
    outcome: "All 7 chatbot test cases passed, including the hand-off that sends the owner a Telegram alert within 2 seconds. The website walks a business owner from learning about the chatbot to a prototype purchase.",
    learned: "Explaining a technical AI product in a short video takes strict script timing. I also learned how much faster test coverage gets when AI helps write realistic test inputs."
  }
];

export const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

/* Floating cards in the home spotlight: [project id, image, x %, y %, width %, tilt deg, depth]. */
export const SPOT = [
  ["food-express", "projects/food-express/menu.jpg", 4, 6, 13, -9, 1.4],
  ["shareplate", "projects/shareplate/landing.jpg", 1, 52, 30, -5, 0.8],
  ["edgecases", "projects/edgecases/pricing.jpg", 74, 4, 22, 8, 1.2],
  ["food-express", "projects/food-express/payment.jpg", 86, 46, 11, 10, 1.6],
  ["edgecases", "projects/edgecases/landing.jpg", 68, 62, 24, -6, 0.9],
  ["shareplate", "projects/shareplate/schedule.jpg", 22, 2, 17, 6, 1.1]
];
