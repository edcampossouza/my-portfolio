import { AiOutlineMail } from "react-icons/ai";
import { BsWhatsapp } from "react-icons/bs";
import { site } from "@/config/site";
import type { Content } from "@/content";
import { Section } from "./Section";

export function Contact({ contact }: { contact: Content["contact"] }) {
  return (
    <Section id="contact" title={contact.title} text={contact.text} tinted>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${site.email}`} className="btn-primary">
          <AiOutlineMail className="h-5 w-5" aria-hidden="true" />
          {contact.email}
        </a>
        {site.whatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
            className="btn-secondary"
          >
            <BsWhatsapp className="h-5 w-5" aria-hidden="true" />
            {contact.whatsapp}
          </a>
        )}
      </div>
      <p className="mt-5 text-muted">{site.email}</p>
    </Section>
  );
}
