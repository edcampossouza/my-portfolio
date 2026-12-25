import Head from "next/head";
import { useRouter } from "next/router";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Founder } from "@/components/Founder";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Technology } from "@/components/Technology";
import { site } from "@/config/site";
import { getContent } from "@/content";

export default function Home() {
  const { locale } = useRouter();
  const content = getContent(locale);

  return (
    <div id="top">
      <Head>
        <title>{content.meta.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={content.meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={content.meta.title} />
        <meta property="og:description" content={content.meta.description} />
        <meta
          property="og:locale"
          content={locale === "pt-BR" ? "pt_BR" : "en_US"}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <Header nav={content.nav} />
      <main id="main">
        <Hero hero={content.hero} />
        <Services services={content.services} />
        <Technology technology={content.technology} />
        <Process process={content.process} />
        <Founder founder={content.founder} />
        <Contact contact={content.contact} />
      </main>
      <Footer tagline={content.footer} />
    </div>
  );
}
