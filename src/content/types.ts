type Item = { title: string; text: string };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    label: string;
    services: string;
    technology: string;
    process: string;
    about: string;
    contact: string;
    skip: string;
    toggleTheme: string;
  };
  hero: { title: string; text: string; primary: string; secondary: string };
  services: {
    title: string;
    text: string;
    items: { api: Item; web: Item; data: Item; infra: Item };
  };
  technology: {
    title: string;
    text: string;
    groups: {
      databases: string;
      languages: string;
      backend: string;
      infrastructure: string;
    };
  };
  process: { title: string; steps: [Item, Item, Item, Item] };
  founder: {
    title: string;
    role: string;
    text: string;
    photoAlt: string;
    resume: string;
  };
  contact: { title: string; text: string; email: string; whatsapp: string };
  footer: string;
};
