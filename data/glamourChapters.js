const base = "/exhibitions/glamour-dubai";

export const glamourChapters = [
  {
    id: "01",
    title: "The Glamour Experience",
    subtitle: "Where Beauty Meets Innovation",
    image: `${base}/scenes/facade.webp`,
    description:
      "Glamour Salon Dubai is a luxury salon concept that brings together visual storytelling, brand identity and digital customer experiences.",
    objective:
      "Create a cohesive journey from the physical salon environment to an accessible digital platform.",
    gallery: [
      `${base}/scenes/interior.webp`
    ],
    skills: [
      "Creative Direction",
      "Digital Experience Design",
      "AI-Assisted Visual Production",
      "Customer Journey Design"
    ]
  },
  {
    id: "02",
    title: "Brand & Visual Design",
    subtitle: "The Identity of Modern Elegance",
    image: `${base}/chapters/brand-design.png`,
    description:
      "A refined visual identity combining rose gold, ivory, soft beige and burgundy with elegant typography and luxury-inspired imagery.",
    objective:
      "Establish a consistent brand experience across architecture, visual communication and digital interfaces.",
    gallery: [
      `${base}/scenes/logo.webp`
    ],
    skills: [
      "Brand Identity",
      "Visual Communication",
      "Colour Theory",
      "Art Direction"
    ]
  },
  {
    id: "03",
    title: "QR Code Digital Solution",
    subtitle: "Connecting the Physical and Digital",
    image: `${base}/chapters/pricing-design.png`,
    description:
      "A QR-based digital touchpoint designed to connect salon visitors with online services, pricing and appointment information.",
    objective:
      "Reduce the steps between discovering the salon and accessing its digital experience.",
    qr: true,
    skills: [
      "QR Code Integration",
      "Digital Customer Experience",
      "Information Design",
      "User Journey Planning"
    ]
  },
  {
    id: "04",
    title: "Web Development & Admin Interface",
    subtitle: "From Creative Vision to Digital Interface",
    image: `${base}/chapters/web-development.png`,
    description:
      "The project combines a customer-facing salon website with a separate admin interface prototype. The website presents services, pricing, offers, gallery content and appointment entry points.",
    objective:
      "Translate the visual identity into a practical and approachable web experience.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "UI/UX Design",
      "Web Development"
    ]
  },
  {
    id: "05",
    title: "The Final Digital Experience",
    subtitle: "Connecting Beauty with Technology",
    image: `${base}/chapters/final-digital-experience.webp`,
    description:
      "The final showcase brings together brand development, digital design and web development in an interactive salon website demonstration.",
    objective:
      "Experience the completed customer-facing website and explore its digital presentation.",
    liveUrl: "https://glamour-salon-liart.vercel.app/",
    skills: [
      "Digital Solution Design",
      "Website Deployment",
      "Creative Integration",
      "Project Presentation"
    ]
  }
];
