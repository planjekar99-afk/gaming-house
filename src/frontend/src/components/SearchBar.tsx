import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { games } from "../data/games";
import { newsArticles } from "../data/news";
import type { SearchResult } from "../types";

function buildResults(query: string): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const gameResults: SearchResult[] = games
    .filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q)),
    )
    .slice(0, 5)
    .map((g) => ({
      type: "game",
      id: g.id,
      title: g.title,
      subtitle: g.category,
      image: g.coverImage,
      href: `/games/${g.id}`,
    }));

  const newsResults: SearchResult[] = newsArticles
    .filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q)),
    )
    .slice(0, 5)
    .map((n) => ({
      type: "news",
      id: n.id,
      title: n.title,
      subtitle: n.category,
      image: n.coverImage,
      href: `/news/${n.id}`,
    }));

  return [...gameResults, ...newsResults];
}

interface SearchBarProps {
  onClose?: () => void;
  autoFocus?: boolean;
  className?: string;
}

export function SearchBar({
  onClose,
  autoFocus,
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const r = buildResults(query);
    setResults(r);
    setOpen(r.length > 0 && query.length > 0);
    setActiveIdx(-1);
  }, [query]);

  function handleNavigate(result: SearchResult) {
    setOpen(false);
    setQuery("");
    onClose?.();
    if (result.type === "game") {
      navigate({ to: "/games/$id", params: { id: result.id } });
    } else {
      navigate({ to: "/news/$id", params: { id: result.id } });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (activeIdx >= 0 && results[activeIdx]) {
        handleNavigate(results[activeIdx]);
      } else if (query.trim()) {
        setOpen(false);
        onClose?.();
        navigate({ to: "/search", search: { q: query.trim() } });
        setQuery("");
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      onClose?.();
    }
  }

  return (
    <div className={`relative ${className}`} data-ocid="search.container">
      <div className="relative flex items-center">
        <Search
          size={14}
          className="absolute left-3 text-muted-foreground pointer-events-none"
        />
        <input
          ref={inputRef}
          type="text"
          data-ocid="search.search_input"
          placeholder="Search games, news…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setOpen(results.length > 0)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          className="w-full bg-muted/40 border border-border text-foreground text-sm placeholder:text-muted-foreground pl-8 pr-8 py-1.5 rounded-sm focus:outline-none focus:border-primary/60 focus:bg-muted/60 transition-colors duration-200 font-body"
        />
        {query && (
          <button
            type="button"
            data-ocid="search.clear_button"
            onClick={() => {
              setQuery("");
              setOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-2.5 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {open && (
        <div
          data-ocid="search.dropdown"
          className="absolute top-full mt-1 left-0 right-0 z-[100] bg-popover border border-border rounded-sm shadow-lg overflow-hidden"
          style={{ minWidth: "280px" }}
        >
          {results.map((result, i) => (
            <button
              key={result.href}
              type="button"
              data-ocid={`search.result.${i + 1}`}
              onMouseDown={() => handleNavigate(result)}
              className={[
                "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors duration-150 border-b border-border last:border-0",
                activeIdx === i
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-muted/60 text-foreground",
              ].join(" ")}
            >
              <div className="w-10 h-7 flex-shrink-0 overflow-hidden rounded-sm bg-muted">
                <img
                  src={result.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-xs uppercase tracking-wide truncate">
                  {result.title}
                </p>
                <p className="text-xs text-muted-foreground font-body truncate">
                  {result.type === "game" ? "Game" : "News"} · {result.subtitle}
                </p>
              </div>
            </button>
          ))}
          {query.trim() && (
            <button
              type="button"
              data-ocid="search.view_all_button"
              onMouseDown={() => {
                setOpen(false);
                onClose?.();
                navigate({ to: "/search", search: { q: query.trim() } });
                setQuery("");
              }}
              className="w-full px-3 py-2.5 text-left text-xs font-display font-semibold uppercase tracking-wider text-primary hover:bg-primary/5 transition-colors"
            >
              View all results for "{query}"
            </button>
          )}
        </div>
      )}
    </div>
  );
}
