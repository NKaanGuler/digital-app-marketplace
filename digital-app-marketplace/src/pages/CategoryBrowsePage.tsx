import { ChevronLeft, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AppCard } from "../components/AppCard";
import { AppScreen } from "../components/AppScreen";
import { MobileFrame } from "../components/MobileFrame";
import { getAppsByCategory, getCategoryAppCount, getCategoryById } from "../data/apps";
import "./categories.css";
import "./home.css";

const categoryEmojis: Record<string, string> = {
  games: "🎮",
  education: "🎓",
  business: "💼",
  design: "🎨",
  music: "🎵",
};

export function CategoryBrowsePage() {
  const { id } = useParams();
  const category = getCategoryById(id ?? "");
  const [filter, setFilter] = useState("");

  const apps = useMemo(() => {
    const list = getAppsByCategory(id ?? "");
    const q = filter.trim().toLowerCase();
    if (!q) return list;
    return list.filter((a) => a.name.toLowerCase().includes(q));
  }, [id, filter]);

  if (!category) {
    return (
      <MobileFrame>
        <div className="screen-auth">
          <div className="screen-content">
            <p>Category not found.</p>
            <Link to="/categories">Back to categories</Link>
          </div>
        </div>
      </MobileFrame>
    );
  }

  return (
    <MobileFrame showNav>
      <AppScreen className="categories-screen">
        <div className="screen-content">
          <div className="page-nav">
            <Link to="/categories" className="back-btn" aria-label="Back to categories">
              <ChevronLeft size={20} />
            </Link>
          </div>
          <div className="category-browse-hero" style={{ background: category.gradient }}>
            <span className="category-browse-emoji">{categoryEmojis[category.id]}</span>
            <h1 className="page-title">{category.name}</h1>
            <p className="page-subtitle">{getCategoryAppCount(category.id)}</p>
          </div>

          <div className="category-search">
            <Search size={20} color="#6b7280" />
            <input
              type="search"
              placeholder={`Search in ${category.name}...`}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          {apps.length === 0 ? (
            <div className="empty-state">
              <p>No apps in this category yet.</p>
              <Link to="/home" className="btn-secondary">
                Explore home
              </Link>
            </div>
          ) : (
            apps.map((app, i) => <AppCard key={app.id} app={app} index={i} />)
          )}
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
