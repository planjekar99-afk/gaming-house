import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Play, Star } from "lucide-react";
import { games } from "../data/games";
import { newsArticles } from "../data/news";

const categoryColors: Record<string, string> = {
  Action: "text-accent border-accent/40",
  Strategy: "text-primary border-primary/40",
  Casual: "text-primary border-primary/40",
  Multiplayer: "text-accent border-accent/40",
  Indie: "text-foreground border-border",
  RPG: "text-accent border-accent/40",
};

export function HomePage() {
  const featuredGame = games[0];
  const gridGames = games.slice(1);
  const latestNews = newsArticles.slice(0, 3);

  return (
    <div data-ocid="home.page" className="bg-background">
      {/* Hero Section */}
      <section
        data-ocid="home.hero_section"
        className="min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row items-center gap-0 overflow-hidden"
      >
        {/* Left: Featured Game */}
        <div className="relative w-full lg:w-1/2 h-[50vh] lg:h-[calc(100vh-4rem)] overflow-hidden">
          <img
            src={featuredGame.coverImage}
            alt={featuredGame.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60 hidden lg:block" />
          {/* Neon border accent */}
          <div
            className="absolute inset-0 border-r-0 lg:border-r border-primary/30 pointer-events-none"
            style={{ boxShadow: "inset 0 0 60px oklch(var(--primary) / 0.08)" }}
          />
        </div>

        {/* Right: Hero Content */}
        <div className="w-full lg:w-1/2 px-8 lg:px-12 xl:px-16 py-12 lg:py-20 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-display font-bold uppercase tracking-widest text-accent border border-accent/40 px-2.5 py-1">
              Featured
            </span>
            <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
              {featuredGame.category}
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-6xl uppercase tracking-tight text-foreground leading-none mb-6">
            Explore the New Era <span className="text-primary">of Gaming</span>
          </h1>

          <p className="font-body text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
            Discover upcoming titles, epic adventures, and compete in
            tournaments on Gaming House.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/games" data-ocid="home.hero_cta_games">
              <Button
                data-ocid="home.hero_explore_button"
                className="gaming-button bg-accent text-accent-foreground hover:bg-accent/90 uppercase tracking-widest font-display font-bold text-sm px-8 py-5 h-auto rounded-sm border-accent"
              >
                Explore Games
              </Button>
            </Link>
            <Link
              to={"/games/$id"}
              params={{ id: featuredGame.id }}
              data-ocid="home.hero_featured_link"
            >
              <Button
                variant="ghost"
                className="flex items-center gap-2 font-display font-semibold text-sm uppercase tracking-wider text-primary hover:text-primary hover:bg-primary/5 h-auto py-3 px-4"
              >
                <Play size={14} fill="currentColor" />
                Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section
        data-ocid="home.games_section"
        className="bg-muted/20 border-t border-border py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground">
                Featured Games
              </h2>
              <p className="text-muted-foreground font-body text-sm mt-1">
                Try free — buy when you love it
              </p>
            </div>
            <Link
              to="/games"
              data-ocid="home.view_all_games_link"
              className="flex items-center gap-1 text-sm font-display font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors duration-200"
            >
              View All <ChevronRight size={14} />
            </Link>
          </div>

          <div
            data-ocid="home.games_grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {gridGames.map((game, i) => (
              <Link
                key={game.id}
                to="/games/$id"
                params={{ id: game.id }}
                data-ocid={`home.game_card.${i + 1}`}
                className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute top-2 left-2">
                    <span
                      className={`text-xs font-display font-bold uppercase tracking-wider border px-2 py-0.5 bg-background/80 backdrop-blur-sm ${categoryColors[game.category] ?? "text-foreground border-border"}`}
                    >
                      {game.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-foreground group-hover:text-primary transition-colors duration-200 truncate">
                    {game.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground font-body">
                      <Star size={11} className="text-accent fill-accent" />
                      {game.rating}
                    </div>
                    <span className="text-xs font-display font-bold text-primary uppercase tracking-wider border border-primary/30 px-2 py-0.5">
                      View Details
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section
        data-ocid="home.news_section"
        className="bg-background border-t border-border py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground">
                Latest News
              </h2>
              <p className="text-muted-foreground font-body text-sm mt-1">
                Stay ahead of the game
              </p>
            </div>
            <Link
              to="/news"
              data-ocid="home.view_all_news_link"
              className="flex items-center gap-1 text-sm font-display font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors duration-200"
            >
              All News <ChevronRight size={14} />
            </Link>
          </div>

          <div
            data-ocid="home.news_grid"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {latestNews.map((article, i) => (
              <Link
                key={article.id}
                to="/news/$id"
                params={{ id: article.id }}
                data-ocid={`home.news_card.${i + 1}`}
                className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden flex-shrink-0">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge
                      variant="outline"
                      className="text-xs font-display uppercase tracking-wider border-accent/50 text-accent bg-background/80 backdrop-blur-sm"
                    >
                      {article.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body line-clamp-2 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground font-body">
                      {article.author}
                    </span>
                    <span className="text-xs text-muted-foreground font-body">
                      {article.readTimeMinutes} min read
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
