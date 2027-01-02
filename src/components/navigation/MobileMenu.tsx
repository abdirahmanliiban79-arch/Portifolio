import { cn } from "@/lib/cn";

type NavLink = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  open: boolean;
  links: readonly NavLink[];
  onClose: () => void;
};

/** Full-width menu under the header, for screens below the lg breakpoint. Following a link also closes it. */
export function MobileMenu({ open, links, onClose }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      inert={!open}
      className={cn(
        "fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ink lg:hidden",
        !open && "hidden",
      )}
    >
      <nav aria-label="Mobile" className="px-5 py-4 sm:px-8">
        <ul className="divide-y divide-rule">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={onClose} className="display block py-4 text-4xl">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
