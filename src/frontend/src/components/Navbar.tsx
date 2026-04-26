import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LogIn, Menu, Search, Trophy, User, X } from "lucide-react";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Games", to: "/games" },
  { label: "News", to: "/news" },
  { label: "Leaderboard", to: "/leaderboard" },
  { label: "About", to: "/about" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { loginStatus, identity, login } = useInternetIdentity();
  const navigate = useNavigate();

  const isLoggedIn = loginStatus === "success" && !!identity;
  const principalText = isLoggedIn ? identity.getPrincipal().toText() : "";
  const userInitial = principalText ? principalText[0].toUpperCase() : "?";

  const isActive = (to: string) => {
    if (to === "/") return currentPath === "/";
    return currentPath.startsWith(to);
  };

  return (
    <header
      data-ocid="navbar"
      className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border"
      style={{ backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="navbar.logo_link"
            className="flex items-center gap-2.5 group transition-smooth flex-shrink-0"
          >
            <div className="relative w-9 h-9 flex-shrink-0">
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
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-foreground uppercase tracking-wider group-hover:text-primary transition-colors duration-200">
                Gaming
              </span>
              <span className="font-display font-bold text-base text-primary uppercase tracking-wider">
                House
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            data-ocid="navbar.desktop_nav"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`navbar.nav_link.${link.label.toLowerCase().replace(" ", "_")}`}
                className={[
                  "px-3 py-2 text-sm font-display font-semibold uppercase tracking-wider transition-smooth flex items-center gap-1.5",
                  isActive(link.to)
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground hover:text-primary",
                ].join(" ")}
              >
                {link.label === "Leaderboard" && <Trophy size={13} />}
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Search + Profile */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs justify-end">
            <SearchBar className="flex-1" />

            {isLoggedIn ? (
              <button
                type="button"
                data-ocid="navbar.profile_button"
                onClick={() => navigate({ to: "/profile" })}
                className="flex-shrink-0 w-8 h-8 rounded-sm bg-primary/20 border border-primary/40 text-primary font-display font-bold text-xs uppercase flex items-center justify-center hover:bg-primary/30 transition-colors duration-200"
                aria-label="View profile"
                title={`Principal: ${principalText}`}
              >
                {userInitial}
              </button>
            ) : (
              <button
                type="button"
                data-ocid="navbar.login_button"
                onClick={login}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wider text-accent border border-accent/40 hover:bg-accent/10 transition-colors duration-200 rounded-sm"
              >
                <LogIn size={12} />
                Login
              </button>
            )}
          </div>

          {/* Mobile: search icon + hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              type="button"
              data-ocid="navbar.mobile_search_toggle"
              onClick={() => {
                setMobileSearchOpen((v) => !v);
                setMobileOpen(false);
              }}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Toggle search"
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              data-ocid="navbar.mobile_menu_toggle"
              onClick={() => {
                setMobileOpen((v) => !v);
                setMobileSearchOpen(false);
              }}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Expanded */}
      {mobileSearchOpen && (
        <div
          data-ocid="navbar.mobile_search"
          className="md:hidden border-t border-border bg-card px-4 py-3"
        >
          <SearchBar
            autoFocus
            onClose={() => setMobileSearchOpen(false)}
            className="w-full"
          />
        </div>
      )}

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          data-ocid="navbar.mobile_nav"
          className="md:hidden border-t border-border bg-card"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={`navbar.mobile_nav_link.${link.label.toLowerCase().replace(" ", "_")}`}
              onClick={() => setMobileOpen(false)}
              className={[
                "flex items-center gap-2 px-6 py-3 text-sm font-display font-semibold uppercase tracking-wider border-b border-border transition-smooth",
                isActive(link.to)
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
              ].join(" ")}
            >
              {link.label === "Leaderboard" && <Trophy size={13} />}
              {link.label}
            </Link>
          ))}

          {/* Mobile Auth */}
          <div className="px-6 py-3">
            {isLoggedIn ? (
              <button
                type="button"
                data-ocid="navbar.mobile_profile_button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate({ to: "/profile" });
                }}
                className="flex items-center gap-2.5 text-sm font-display font-semibold uppercase tracking-wider text-primary"
              >
                <span className="w-7 h-7 rounded-sm bg-primary/20 border border-primary/40 text-primary font-bold text-xs flex items-center justify-center">
                  {userInitial}
                </span>
                My Profile
              </button>
            ) : (
              <button
                type="button"
                data-ocid="navbar.mobile_login_button"
                onClick={() => {
                  setMobileOpen(false);
                  login();
                }}
                className="flex items-center gap-2 text-sm font-display font-semibold uppercase tracking-wider text-accent"
              >
                <LogIn size={14} />
                Login with Internet Identity
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
