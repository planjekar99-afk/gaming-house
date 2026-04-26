import { Badge } from "@/components/ui/badge";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { newsArticles } from "../data/news";
import type { NewsArticle } from "../types";

const ALL_CATEGORIES: Array<NewsArticle["category"] | "All"> = [
  "All",
  "Update",
  "Review",
  "Tournament",
  "Industry",
  "Community",
];

const categoryColors: Record<string, string> = {
  Update: "border-primary/50 text-primary",
  Review: "border-accent/50 text-accent",
  Tournament: "border-accent/50 text-accent",
  Industry: "border-primary/50 text-primary",
  Community: "border-foreground/30 text-foreground",
};

export function NewsPage() {
  const { category } = useSearch({ from: "/news" });
  const activeCategory = (category ?? "All") as NewsArticle["category"] | "All";
  const navigate = useNavigate({ from: "/news" });

  function setActiveCategory(cat: NewsArticle["category"] | "All") {
    navigate({
      search: (prev) => ({
        ...prev,
        category: cat === "All" ? undefined : cat,
      }),
    });
  }

  const filtered =
    activeCategory === "All"
      ? newsArticles
      : newsArticles.filter((a) => a.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div data-ocid="news.page" className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-foreground">
            Gaming <span className="text-primary">News</span>
          </h1>
          <p className="text-muted-foreground font-body mt-3 max-w-xl">
            Industry updates, game reviews, tournament reports, and community
            highlights.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div
        data-ocid="news.category_tabs"
        className="bg-card border-b border-border sticky top-16 z-30 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto flex gap-0 overflow-x-auto">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`news.category_tab.${cat.toLowerCase()}`}
              onClick={() =>
                setActiveCategory(cat as NewsArticle["category"] | "All")
              }
              className={[
                "flex-shrink-0 px-5 py-4 text-xs font-display font-bold uppercase tracking-widest border-b-2 transition-smooth",
                activeCategory === cat
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Featured Article */}
        {featured && (
          <Link
            to="/news/$id"
            params={{ id: featured.id }}
            data-ocid="news.featured_article"
            className="group block gaming-card overflow-hidden hover:border-primary/60 transition-smooth"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/40 hidden lg:block" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Badge
                    variant="outline"
                    className={`font-display uppercase tracking-wider text-xs ${categoryColors[featured.category] ?? ""}`}
                  >
                    {featured.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-body">
                    {featured.readTimeMinutes} min read
                  </span>
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground group-hover:text-primary transition-colors duration-200 leading-snug mb-4">
                  {featured.title}
                </h2>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
                  <span>By {featured.author}</span>
                  <span>{featured.publishedAt}</span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Article Grid */}
        {rest.length > 0 && (
          <div
            data-ocid="news.articles_grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {rest.map((article, i) => (
              <Link
                key={article.id}
                to="/news/$id"
                params={{ id: article.id }}
                data-ocid={`news.article_card.${i + 1}`}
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
                      className={`text-xs font-display uppercase tracking-wider bg-background/80 backdrop-blur-sm ${categoryColors[article.category] ?? ""}`}
                    >
                      {article.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-border text-xs text-muted-foreground font-body">
                    <span>{article.author}</span>
                    <span>{article.readTimeMinutes} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div data-ocid="news.empty_state" className="text-center py-24">
            <p className="text-muted-foreground font-body text-lg">
              No articles in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
