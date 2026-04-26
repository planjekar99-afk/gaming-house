import { Link } from "@tanstack/react-router";
import { Gamepad2, Shield, Trophy, Users } from "lucide-react";

const values = [
  {
    icon: Gamepad2,
    title: "Curated Library",
    description:
      "Every game is hand-picked for quality. We don't dilute our library with shovelware — only titles worth your time make the cut.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your identity is yours. Player IDs are private by design — we never expose personal information to other users or third parties.",
  },
  {
    icon: Trophy,
    title: "Fair Competition",
    description:
      "Our tournament system is built on transparent rules and anti-cheat measures. Every competition is fair, every reward is earned.",
  },
  {
    icon: Users,
    title: "Real Community",
    description:
      "From casual players to esports athletes, Gaming House brings together a global community united by a love of gaming.",
  },
];

export function AboutPage() {
  return (
    <div data-ocid="about.page" className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-5xl sm:text-6xl uppercase tracking-tight text-foreground">
            About <span className="text-primary">Gaming House</span>
          </h1>
          <p className="text-muted-foreground font-body mt-5 text-lg leading-relaxed max-w-2xl">
            We're building the place where serious gamers find their next
            obsession. No bloat, no noise — just great games, fair play, and a
            community that has your back.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section
        data-ocid="about.mission_section"
        className="bg-background border-b border-border py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div
            className="border-l-2 border-primary pl-8 py-2"
            style={{ boxShadow: "-4px 0 20px oklch(var(--primary) / 0.12)" }}
          >
            <p className="font-display font-bold text-2xl sm:text-3xl text-foreground leading-snug">
              "The gaming industry moves fast. Gaming House is the hub that
              keeps you ahead — always informed, always ready to play."
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        data-ocid="about.values_section"
        className="bg-muted/20 border-b border-border py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground mb-10">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  data-ocid={`about.value_card.${i + 1}`}
                  className="gaming-card p-6 space-y-4 hover:border-primary/40 transition-smooth"
                >
                  <div className="w-10 h-10 border border-primary/40 flex items-center justify-center text-primary">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-foreground">
                    {v.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Free Trial Model */}
      <section
        data-ocid="about.model_section"
        className="bg-background border-b border-border py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground mb-6">
            Try Before You Buy
          </h2>
          <p className="font-body text-muted-foreground text-base leading-relaxed mb-8 max-w-2xl">
            Every game in our library comes with a free trial — no credit card,
            no commitment. Explore the full game experience and only purchase
            when you know you love it. We believe in earning your money, not
            trapping it.
          </p>
          <Link to="/games" data-ocid="about.explore_games_link">
            <button type="button" className="gaming-button text-sm">
              Explore Games
            </button>
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section
        data-ocid="about.contact_section"
        className="bg-muted/20 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="font-body text-muted-foreground text-base mb-6">
            Have questions, feedback, or partnership inquiries? We'd love to
            hear from you.
          </p>
          <a
            href="mailto:contact@gaminghouse.gg"
            data-ocid="about.contact_email_link"
            className="inline-flex items-center gap-2 font-display font-bold text-sm uppercase tracking-widest text-primary border border-primary/40 px-6 py-3 hover:bg-primary/5 transition-smooth"
          >
            contact@gaminghouse.gg
          </a>
        </div>
      </section>
    </div>
  );
}
