import { ChevronLeft, ChevronRight, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppScreen } from "../components/AppScreen";
import { MobileFrame } from "../components/MobileFrame";
import { categories, getCategoryAppCount } from "../data/apps";
import "./categories.css";

const categoryEmojis: Record<string, string> = {
  games: "🎮",
  education: "🎓",
  business: "💼",
  design: "🎨",
  music: "🎵",
};

export function CategoriesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <MobileFrame showNav>
      <AppScreen className="categories-screen">
        <div className="screen-content">
          <div className="page-nav">
            <Link to="/home" className="back-btn" aria-label="Go back">
              <ChevronLeft size={20} />
            </Link>
          </div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Browse apps by category.</p>

          <div className="category-search">
            <Search size={20} color="#6b7280" />
            <input
              type="search"
              placeholder="Search categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="category-grid">
            {filtered.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="category-card"
                style={{ background: cat.gradient }}
              >
                <div className="category-card-icon">{categoryEmojis[cat.id]}</div>
                <h3>{cat.name}</h3>
                <p>{getCategoryAppCount(cat.id)}</p>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <p>No categories match your search.</p>
            </div>
          )}

          <button
            type="button"
            className="discover-banner"
            onClick={() => navigate("/search")}
          >
            <div className="discover-icon">
              <Star size={22} fill="#fbbf24" color="#fbbf24" />
            </div>
            <div className="text">
              <h3>Discover more</h3>
              <p>Find the perfect apps for your needs.</p>
            </div>
            <span className="discover-arrow">
              <ChevronRight size={18} />
            </span>
          </button>
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
