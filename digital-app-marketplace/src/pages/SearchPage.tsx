import { Search } from "lucide-react";
import { useMemo } from "react";
import { AppCard } from "../components/AppCard";
import { AppScreen } from "../components/AppScreen";
import { MobileFrame } from "../components/MobileFrame";
import { useApp } from "../context/AppContext";
import { searchApps } from "../data/apps";
import "./home.css";
import "./search.css";

export function SearchPage() {
  const { searchQuery, setSearchQuery } = useApp();

  const results = useMemo(() => searchApps(searchQuery), [searchQuery]);

  return (
    <MobileFrame showNav>
      <AppScreen className="search-screen">
        <div className="screen-content">
          <header className="home-header">
            <div>
              <h1>Search</h1>
              <p>Find apps by name or category</p>
            </div>
          </header>

          <div className="search-bar search-bar-focused">
            <Search size={20} />
            <input
              type="search"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              <p>No apps match &ldquo;{searchQuery}&rdquo;</p>
              <button type="button" className="btn-secondary" onClick={() => setSearchQuery("")}>
                Clear search
              </button>
            </div>
          ) : (
            <>
              <p className="results-count">
                {results.length} app{results.length !== 1 ? "s" : ""} found
              </p>
              {results.map((app, i) => (
                <AppCard key={app.id} app={app} index={i} />
              ))}
            </>
          )}
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
