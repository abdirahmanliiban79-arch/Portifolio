import { ContactDialog } from "@/components/contact/ContactDialog";
import { Container } from "@/components/ui/Section";
import { site } from "@/data/site";

const links = [
  { label: "Email", href: `mailto:${site.email}`, external: false },
  { label: "WhatsApp", href: site.whatsapp, external: true },
  ...site.socials.map((social) => ({ label: social.label, href: social.href, external: true })),
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-rule pt-24 lg:pt-36">
      <Container>
        <h2 className="display max-w-[12ch] text-[clamp(3.4rem,10vw,9rem)] leading-[0.92] tracking-[-0.045em] text-gold-bright">
          Let’s work together
        </h2>
        <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-center lg:gap-12">
          <ContactDialog />
          <p className="max-w-md text-lg leading-relaxed text-secondary">
            {site.available ? `${site.availabilityLabel} ` : null}I usually reply within a day.
          </p>
        </div>
        <div className="mt-24 flex flex-col gap-5 border-t border-rule py-8 text-muted sm:flex-row sm:items-center sm:justify-between lg:mt-32">
          <p>
            © {new Date().getFullYear()} {site.name}, {site.location}
          </p>
          <ul className="-ml-3 flex flex-wrap sm:-mr-3 sm:ml-0">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="block px-3 py-2.5 text-secondary hover:text-gold-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
