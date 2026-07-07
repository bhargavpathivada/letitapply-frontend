import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/Container";
import { FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">
              Automatic job applications for professionals who want more interview
              calls and less busywork.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-heading">Product</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary transition-colors hover:text-heading"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-heading">Legal</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary transition-colors hover:text-heading"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-heading">Contact</h4>
            <p className="mt-4">
              <a
                href="mailto:letitapply@gmail.com"
                className="text-sm text-secondary transition-colors hover:text-heading"
              >
                letitapply@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="divider mt-10" />

        <p className="mt-6 text-sm text-secondary">
          &copy; {year} LetItApply. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
