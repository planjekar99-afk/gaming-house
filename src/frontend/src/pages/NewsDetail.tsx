import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { getRouteApi } from "@tanstack/react-router";
import { ArrowLeft, Clock, Tag, User } from "lucide-react";
import { getArticleById, newsArticles } from "../data/news";

const routeApi = getRouteApi("/news/$id");

const categoryColors: Record<string, string> = {
  Update: "border-primary/50 text-primary",
  Review: "border-accent/50 text-accent",
  Tournament: "border-accent/50 text-accent",
  Industry: "border-primary/50 text-primary",
  Community: "border-foreground/30 text-foreground",
};

export function NewsDetailPage() {
  const { id } = routeApi.useParams();
  const article = getArticleById(id);

  if (!article) {
    return (
      <div
        data-ocid="news_detail.not_found"
        className="min-h-screen bg-background flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="font-display font-bold text-3xl uppercase text-foreground mb-4">
            Article Not Found
          </h2>
          <Link to="/news" data-ocid="news_detail.back_link">
            <button
              type="button"
              className="font-display font-semibold uppercase tracking-wider text-sm text-primary hover:text-accent flex items-center gap-2 mx-auto"
            >
              <ArrowLeft size={14} />
              Back to News
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = newsArticles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  return (
    <div data-ocid="news_detail.page" className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[45vh] lg:h-[55vh] overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 lg:px-12 pb-8">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/news"
              data-ocid="news_detail.back_link"
              className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors duration-200 mb-4"
            >
              <ArrowLeft size={12} />
              Back to News
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Badge
                variant="outline"
                className={`font-display uppercase tracking-wider text-xs ${categoryColors[article.category] ?? ""}`}
              >
                {article.category}
              </Badge>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Meta */}
        <div
          data-ocid="news_detail.meta"
          className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground font-body border-b border-border pb-8 mb-8"
        >
          <span className="flex items-center gap-1.5">
            <User size={13} />
            {article.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            {article.readTimeMinutes} min read
          </span>
          <span>{article.publishedAt}</span>
        </div>

        {/* Content */}
        <div
          data-ocid="news_detail.content"
          className="font-body text-foreground leading-relaxed text-base space-y-4 mb-12"
        >
          {article.content.split("\n\n").map((para) => (
            <p key={para.slice(0, 40)} className="leading-7">
              {para}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <Tag size={13} className="text-muted-foreground" />
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-display font-semibold uppercase tracking-wider border border-border px-3 py-1 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div data-ocid="news_detail.related_section">
            <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground mb-5">
              More {article.category} Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((related, i) => (
                <Link
                  key={related.id}
                  to="/news/$id"
                  params={{ id: related.id }}
                  data-ocid={`news_detail.related_article.${i + 1}`}
                  className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={related.coverImage}
                      alt={related.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-display font-bold text-xs uppercase tracking-wide text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {related.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
