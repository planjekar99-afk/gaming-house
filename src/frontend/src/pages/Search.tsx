import { Badge } from "@/components/ui/badge";
import { Link, getRouteApi, useNavigate } from "@tanstack/react-router";
import { FileSearch, Newspaper, Star, Swords } from "lucide-react";
import { games } from "../data/games";
import { newsArticles } from "../data/news";

const routeApi = getRouteApi("/search");

type FilterTab = "all" | "games" | "news";

export function SearchPage() {
  const { q = "", tab } = routeApi.useSearch() as { q?: string; tab?: string };
  const navigate = useNavigate();
  const query = q.toLowerCase().trim();
  const activeTab: FilterTab = tab === "games" || tab === "news" ? tab : "all";

  const gameResults = query
    ? games.filter(
        (g) =>
          g.title.toLowerCase().includes(query) ||
          g.description.toLowerCase().includes(query) ||
          g.category.toLowerCase().includes(query) ||
          g.developer.toLowerCase().includes(query) ||
          g.tags.some((t) => t.toLowerCase().includes(query)),
      )
    : [];

  const newsResults = query
    ? newsArticles.filter(
        (n) =>
          n.title.toLowerCase().includes(query) ||
          n.excerpt.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query) ||
          n.category.toLowerCase().includes(query) ||
          n.tags.some((t) => t.toLowerCase().includes(query)),
      )
    : [];

  const visibleGames = activeTab === "news" ? [] : gameResults;
  const visibleNews = activeTab === "games" ? [] : newsResults;
  const total = gameResults.length + newsResults.length;
  const visibleTotal = visibleGames.length + visibleNews.length;

  function setTab(value: FilterTab) {
    navigate({
      to: "/search",
      search: { q: q || undefined, tab: value === "all" ? undefined : value },
    });
  }

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: "All Results", count: total },
    { id: "games", label: "Games", count: gameResults.length },
    { id: "news", label: "News", count: newsResults.length },
  ];

  return (
    <div data-ocid="search.page" className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-foreground">
            Search <span className="text-primary">Results</span>
          </h1>
          {q ? (
            <p className="text-muted-foreground font-body mt-2">
              {total} result{total !== 1 ? "s" : ""} for{" "}
              <span className="text-foreground font-semibold">"{q}"</span>
            </p>
          ) : (
            <p className="text-muted-foreground font-body mt-2">
              Use the search bar above to find games and news.
            </p>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      {q && total > 0 && (
        <div className="border-b border-border bg-card/60 sticky top-0 z-10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-ocid="search.filter.tab"
              className="flex gap-1 overflow-x-auto scrollbar-none py-0"
              style={{ scrollbarWidth: "none" }}
            >
              {tabs.map((tabItem) => (
                <button
                  key={tabItem.id}
                  data-ocid={`search.tab.${tabItem.id}`}
                  type="button"
                  onClick={() => setTab(tabItem.id)}
                  className={`flex items-center gap-2 px-4 py-3.5 font-display font-bold text-xs uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tabItem.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tabItem.label}
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-sm font-mono ${
                      activeTab === tabItem.id
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tabItem.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* No results */}
        {q && visibleTotal === 0 && (
          <div
            data-ocid="search.empty_state"
            className="text-center py-24 space-y-4"
          >
            <FileSearch
              size={48}
              className="mx-auto text-muted-foreground/40"
            />
            <p className="font-display font-bold text-xl uppercase tracking-wide text-foreground">
              No Results Found
            </p>
            <p className="text-muted-foreground font-body max-w-sm mx-auto">
              {activeTab === "all"
                ? "Try different keywords or browse the"
                : `No ${activeTab} match that query. Try`}{" "}
              {activeTab === "all" ? (
                <Link to="/games" className="text-primary hover:underline">
                  games directory
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setTab("all")}
                  className="text-primary hover:underline"
                >
                  all results
                </button>
              )}
              .
            </p>
          </div>
        )}

        {/* No query */}
        {!q && (
          <div
            data-ocid="search.empty_state"
            className="text-center py-24 space-y-4"
          >
            <FileSearch
              size={48}
              className="mx-auto text-muted-foreground/40"
            />
            <p className="font-display font-bold text-xl uppercase tracking-wide text-foreground">
              Start Searching
            </p>
            <p className="text-muted-foreground font-body max-w-sm mx-auto">
              Search for games by title, genre, or tags. Find the latest news
              and updates from the underground.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {[
                "Action",
                "Cyberpunk",
                "Battle Royale",
                "Strategy",
                "Indie",
              ].map((tag) => (
                <Link
                  key={tag}
                  to="/search"
                  search={{ q: tag.toLowerCase() }}
                  className="px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wide border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors rounded-sm"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Game Results */}
        {visibleGames.length > 0 && (
          <section data-ocid="search.games_section">
            <div className="flex items-center gap-2.5 mb-6">
              <Swords size={16} className="text-primary" />
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground">
                Games ({visibleGames.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleGames.map((game, i) => (
                <Link
                  key={game.id}
                  to="/games/$id"
                  params={{ id: game.id }}
                  data-ocid={`search.game_result.${i + 1}`}
                  className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth flex gap-4 p-4"
                >
                  <div className="w-20 h-16 flex-shrink-0 overflow-hidden rounded-sm bg-muted">
                    <img
                      src={game.coverImage}
                      alt={game.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="font-display font-bold text-sm uppercase tracking-wide text-foreground group-hover:text-primary transition-colors truncate">
                        {game.title}
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-0.5 line-clamp-2">
                        {game.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Badge
                        variant="outline"
                        className="text-[10px] font-display uppercase border-primary/40 text-primary px-1.5 py-0"
                      >
                        {game.category}
                      </Badge>
                      <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground font-mono ml-auto">
                        <Star
                          size={10}
                          className="text-yellow-400 fill-yellow-400"
                        />
                        {game.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* News Results */}
        {visibleNews.length > 0 && (
          <section data-ocid="search.news_section">
            <div className="flex items-center gap-2.5 mb-6">
              <Newspaper size={16} className="text-accent" />
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground">
                News ({visibleNews.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleNews.map((article, i) => (
                <Link
                  key={article.id}
                  to="/news/$id"
                  params={{ id: article.id }}
                  data-ocid={`search.news_result.${i + 1}`}
                  className="group gaming-card overflow-hidden hover:border-accent/60 transition-smooth"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant="outline"
                        className="text-[10px] font-display uppercase border-accent/40 text-accent px-1.5 py-0"
                      >
                        {article.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {article.readTimeMinutes}m read
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm uppercase tracking-wide text-foreground group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-1 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
