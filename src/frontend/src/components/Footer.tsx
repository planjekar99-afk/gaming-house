import { Link } from "@tanstack/react-router";
import { SiDiscord, SiX, SiYoutube } from "react-icons/si";

const footerLinks = [
  { label: "About", to: "/about" },
  { label: "Contact", href: "mailto:contact@gaminghouse.gg" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
];

const socialLinks = [
  {
    icon: SiX,
    label: "Twitter",
    href: "https://twitter.com",
    ocid: "footer.twitter_link",
  },
  {
    icon: SiDiscord,
    label: "Discord",
    href: "https://discord.com",
    ocid: "footer.discord_link",
  },
  {
    icon: SiYoutube,
    label: "YouTube",
    href: "https://youtube.com",
    ocid: "footer.youtube_link",
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      data-ocid="footer"
      className="bg-card border-t border-border mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="32"
                  height="32"
                  rx="4"
                  stroke="oklch(var(--primary))"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M10 14 L18 8 L26 14 L26 22 L18 28 L10 22 Z"
                  stroke="oklch(var(--accent))"
                  strokeWidth="1.5"
                  fill="oklch(var(--accent) / 0.1)"
                />
                <path
                  d="M14 18 L18 14 L22 18 L18 22 Z"
                  fill="oklch(var(--primary))"
                />
              </svg>
            </div>
            <span className="font-display font-bold text-sm uppercase tracking-widest text-foreground">
              Gaming House
            </span>
          </div>

          {/* Footer Links */}
          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            data-ocid="footer.nav"
          >
            {footerLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  data-ocid={`footer.nav_link.${link.label.toLowerCase()}`}
                  className="text-xs font-body text-muted-foreground hover:text-primary transition-colors duration-200 uppercase tracking-wider"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid={`footer.nav_link.${link.label.toLowerCase()}`}
                  className="text-xs font-body text-muted-foreground hover:text-primary transition-colors duration-200 uppercase tracking-wider"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3" data-ocid="footer.social">
            {socialLinks.map(({ icon: Icon, label, href, ocid }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={ocid}
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth rounded-sm"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
