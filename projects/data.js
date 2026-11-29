/* ==========================================================
   Project case studies: one entry per project.
   Each page (projects/<slug>/index.html) reads its entry from here,
   so this is the only file to edit when a project changes.
   Section types: paragraphs, steps, list, groups, gallery, palette.
   ========================================================== */
window.PROJECTS = [
  {
    slug: "messymirrorsss",
    name: "messymirrorsss",
    tagline: "Handmade Lippan art: clay, mirrors and a little mess",
    type: "Flip-book catalogue",
    year: "2026",
    role: "Founder · brand, UX & product direction",
    team: "Built with Dishank Prajapati",
    image: "../../assets/projects/messymirrorsss.jpg",
    imageAlt: "The messymirrorsss flip-book lookbook cover",
    summary:
      "messymirrorsss is my Lippan (mud and mirror) art studio. I wanted a catalogue that feels like holding a real lookbook: you flip pages, open any piece on its own page, download a matching PDF and enquire in one tap.",
    tools: ["Next.js", "Tailwind CSS", "TypeScript", "Supabase", "Cloudinary", "Vercel"],
    links: [
      { label: "Visit the lookbook", url: "https://messymirrorsss.vercel.app", icon: "fa-solid fa-arrow-up-right-from-square", primary: true },
      { label: "Instagram", url: "https://instagram.com/messymirrorsss", icon: "fa-brands fa-instagram" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Customers found my pieces through Instagram, then had to scroll a grid, message me for sizes and prices, and wait. There was no single place that showed every piece the way it looks in person.",
          "I wanted something that felt as handmade as the art: warm, tactile and calm, while still being fast on a phone and easy for me to update.",
        ],
      },
      {
        title: "Design decisions",
        list: [
          "A flip-book, not a product grid: the book metaphor slows people down and lets each piece have a full page.",
          "Two-page spread on desktop, single pages on phones, with swipe, keyboard and a contents page to jump around.",
          "Enquire is always one tap away. On phones it opens as a bottom sheet with Instagram (message pre-copied) or WhatsApp.",
          "Every piece also gets a normal page and a simple list, so search engines and screen readers can read everything.",
          "A printable A4 PDF in the same design, with clickable contents and Enquire links, for customers who prefer files.",
        ],
      },
      {
        title: "Brand & palette",
        paragraphs: [
          "The colours come from the materials themselves: dark teal walls, clay-beige paper, moss-green frames and dusty rose highlights. Headings use DM Serif Display and body text uses Outfit.",
        ],
        palette: [
          { name: "Midnight green", hex: "#105666" },
          { name: "Clay beige", hex: "#F7F4D5" },
          { name: "Moss", hex: "#839958" },
          { name: "Rose", hex: "#D3968C" },
          { name: "Deep", hex: "#0A3323" },
          { name: "Ink", hex: "#12261C" },
        ],
      },
      {
        title: "Running the studio from it",
        groups: [
          {
            title: "For visitors",
            items: [
              "Flip-book with share, fullscreen and photo zoom",
              "A page for every piece with size and price in ₹",
              "One-tap enquiry on Instagram or WhatsApp",
              "Downloadable PDF catalogue",
            ],
          },
          {
            title: "For me (admin)",
            items: [
              "Add, edit, hide and drag to reorder pieces",
              "Photos compressed in the browser before upload",
              "Edit the shop story, maker photo and logo",
              "Privacy-friendly visit and enquiry analytics",
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "reorbit",
    name: "ReOrbit",
    tagline: "Reuse · Recreate · Reimagine",
    type: "Circular-economy marketplace",
    year: "2026",
    role: "UI/UX designer",
    team: "Team project with Dishank Prajapati",
    image: "../../assets/ui/reorbit-web-overview.jpg",
    imageAlt: "ReOrbit web app UI design across three phases",
    summary:
      "A marketplace where pre-loved things get a second life. Members resell and donate, ReMakers (artists) sell upcycled pieces, and admins run pickups and the warehouse. I designed the experience for all three roles, on the web and on mobile.",
    tools: ["User flows", "Wireframes", "UI design", "Design system", "React + Vite"],
    links: [
      { label: "Live website", url: "https://dishankcodes-reorbit.vercel.app", icon: "fa-solid fa-arrow-up-right-from-square", primary: true },
      { label: "Source code", url: "https://github.com/Dishankcodes/ReOrbit-Django", icon: "fa-brands fa-github" },
    ],
    sections: [
      {
        title: "The challenge",
        paragraphs: [
          "Three very different people use ReOrbit. A member wants to sell an old chair in two minutes. A ReMaker wants a studio page, orders and earnings. An admin needs to moderate, schedule pickups and watch stock. Each needed its own journey without the product feeling like three different apps.",
        ],
      },
      {
        title: "How I approached it",
        steps: [
          "Listed every role, their goals and the tasks they repeat most.",
          "Mapped the journeys: onboarding, browsing, cart and checkout, tracking, donations, rewards and support.",
          "Wireframed each flow on mobile first, then expanded the layouts for the web.",
          "Built a shared component set (cards, forms, status chips, tables, charts) so every screen speaks the same language.",
          "Designed the full set of states: empty, loading, success, error and confirmation dialogs for anything destructive.",
        ],
      },
      {
        title: "Two colour worlds, one system",
        paragraphs: [
          "Members and admins live in leaf green: calm, trustworthy and about sustainability. ReMakers get a deep maroon world that feels like a creative studio. Typography, spacing and components stay the same, so switching roles never feels like a different product.",
        ],
        palette: [
          { name: "Leaf green", hex: "#1F6B3A" },
          { name: "Sage", hex: "#E7EFE3" },
          { name: "Maroon", hex: "#7A1F2B" },
          { name: "Blush", hex: "#F4E6E3" },
          { name: "Paper", hex: "#FAF8F2" },
        ],
      },
      {
        title: "Screen boards",
        paragraphs: ["Tap a board to see it full size."],
        gallery: [
          { src: "../../assets/ui/reorbit-web-overview.jpg", title: "Web app · three phases", note: "Member + ReMaker" },
          { src: "../../assets/ui/reorbit-web-screens.jpg", title: "Web app · full screen map", note: "70 screens" },
          { src: "../../assets/ui/reorbit-admin.jpg", title: "Admin dashboard", note: "35 screens" },
          { src: "../../assets/ui/app-user-1.jpg", title: "Mobile · user flow, phase 1", note: "50 screens" },
          { src: "../../assets/ui/app-user-2.jpg", title: "Mobile · user flow, phase 2", note: "34 screens" },
          { src: "../../assets/ui/app-artist.jpg", title: "Mobile · ReMaker (artist) app", note: "40 screens" },
        ],
      },
    ],
  },

  {
    slug: "ecoloop",
    name: "EcoLoop",
    tagline: "Small actions. Big impact.",
    type: "Mobile app · Flutter",
    year: "2026",
    role: "UI designer · Flutter frontend",
    team: "Team of three",
    image: "../../assets/projects/ecoloop.jpg",
    imageAlt: "EcoLoop app cover with the EcoLoop logo",
    summary:
      "A sustainability marketplace app where people buy, sell and donate reusable products, and artists find materials, sell handcrafted work and take custom orders. I designed and built the onboarding, the app theme and the artist side.",
    tools: ["Flutter", "Dart", "Material theming", "Android Studio"],
    links: [
      { label: "Download app", url: "https://drive.google.com/file/d/1rkbp9rHj_uBgoE9BqMjoooWWs5TVPmPi/view?usp=drivesdk", icon: "fa-solid fa-download", primary: true },
      { label: "Source code", url: "https://github.com/Dishankcodes/EcoLoop-Flutter", icon: "fa-brands fa-github" },
    ],
    sections: [
      {
        title: "My part",
        groups: [
          {
            title: "Onboarding",
            items: [
              "Three onboarding screens that explain reuse, selling and donating",
              "Illustrations and copy that set a friendly, hopeful tone",
              "Artist registration screen",
            ],
          },
          {
            title: "App theme",
            items: [
              "Colour tokens for the user and artist experiences",
              "A text-style scale used across every screen",
              "Component theming so buttons, cards and inputs match",
            ],
          },
          {
            title: "Artist dashboard",
            items: [
              "Sales, earnings and engagement at a glance",
              "Quick actions for listings and custom orders",
              "Fixes for theme issues across light surfaces",
            ],
          },
        ],
      },
      {
        title: "What the app does",
        list: [
          "Marketplace with categories, search, wishlist, cart and checkout",
          "Donations with pickup and status tracking",
          "Custom requests from users to artists",
          "Eco Points, rewards and a personal impact view",
          "A Gemini-powered assistant and Razorpay UPI payments",
        ],
      },
    ],
  },

  {
    slug: "studenthub",
    name: "StudentHub",
    tagline: "Learning and internships in one place",
    type: "Learning management system",
    year: "2026",
    role: "Frontend developer",
    team: "Team project with Dishank Prajapati",
    image: "../../assets/projects/studenthub.jpg",
    imageAlt: "StudentHub cover showing its student, teacher and admin roles",
    summary:
      "A learning platform in the spirit of Coursera for students, teachers and admins: courses, certificates, internships and chat. I worked on the screens people use every day: profiles, dashboards and management tables.",
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap", "Thymeleaf"],
    links: [
      { label: "Live website", url: "https://studenthub-springboot-bw15.onrender.com/", icon: "fa-solid fa-arrow-up-right-from-square", primary: true },
      { label: "Source code", url: "https://github.com/Dishankcodes/studenthub-springboot", icon: "fa-brands fa-github" },
    ],
    sections: [
      {
        title: "My part",
        groups: [
          {
            title: "Students",
            items: ["Student profile page redesign", "Student login page", "Consistent headers across course, learning and internship pages"],
          },
          {
            title: "Teachers",
            items: ["Teacher profile page", "Teacher courses page", "Teacher feedback page"],
          },
          {
            title: "Admins",
            items: [
              "Dynamic admin dashboard",
              "Tables to manage courses, students and instructors",
              "Admin course view and student profile view",
              "One shared admin stylesheet",
            ],
          },
        ],
      },
      {
        title: "Design goals",
        list: [
          "Dashboards that answer “what needs my attention?” in the first glance",
          "Tables that stay readable with many rows: clear headers, status chips and row actions",
          "The same spacing, buttons and cards for every role, so the platform feels like one product",
        ],
      },
    ],
  },
];
