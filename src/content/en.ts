import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Ecstech | Software development",
    description:
      "Ecstech designs and builds web applications, APIs and databases, and the infrastructure that runs them.",
  },
  nav: {
    label: "Main",
    services: "Services",
    technology: "Technology",
    process: "How we work",
    about: "About",
    contact: "Contact",
    skip: "Skip to content",
    toggleTheme: "Switch between light and dark theme",
  },
  hero: {
    title: "We design and build software for your business.",
    text: "Ecstech develops web applications, APIs and databases, from the first data model to the server they run on.",
    primary: "Talk to us",
    secondary: "See our services",
  },
  services: {
    title: "Services",
    text: "Hire us for a complete product or for the part your team needs.",
    items: {
      api: {
        title: "APIs and backend",
        text: "Web APIs that hold your business rules and connect your systems to each other.",
      },
      web: {
        title: "Web applications",
        text: "Single-page applications that your customers and staff use in the browser.",
      },
      data: {
        title: "Database design",
        text: "Data models designed and implemented around the way your application works.",
      },
      infra: {
        title: "Infrastructure and DevOps",
        text: "Server setup, containers and deployment on AWS, Google Cloud or your own servers.",
      },
    },
  },
  technology: {
    title: "Technology",
    text: "We work with established tools that other developers can pick up and maintain.",
    groups: {
      databases: "Databases",
      languages: "Languages",
      backend: "Backend",
      infrastructure: "Infrastructure",
    },
  },
  process: {
    title: "How we work",
    steps: [
      {
        title: "Understand",
        text: "We talk through the problem, the people who will use the software and the limits of the project.",
      },
      {
        title: "Design",
        text: "We define the data model, the architecture and the scope before writing the application.",
      },
      {
        title: "Build",
        text: "We develop in stages, so you can see the work and correct the course along the way.",
      },
      {
        title: "Deliver and support",
        text: "We put the software into production and stay available for fixes and improvements.",
      },
    ],
  },
  founder: {
    title: "Who is behind Ecstech",
    role: "Founder and full stack developer",
    text: "Eduardo works across the whole application: database, backend, interface and infrastructure. When you hire Ecstech, you talk directly to the person responsible for the code.",
    photoAlt: "Portrait of Eduardo Souza",
    resume: "Resume",
  },
  contact: {
    title: "Tell us about your project",
    text: "Describe what you need in a few lines and we will reply to discuss the next steps.",
    email: "Send an email",
    whatsapp: "Message on WhatsApp",
  },
  footer: "Software development",
};
