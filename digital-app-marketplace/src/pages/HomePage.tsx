import { Bell, Clock, Heart, Search } from "lucide-react";
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppCard } from "../components/AppCard";
import { AppScreen } from "../components/AppScreen";
import { MobileFrame } from "../components/MobileFrame";
import { useApp } from "../context/AppContext";
import { categories, getAppById, recommendedApps, searchApps } from "../data/apps";
import "./home.css";

const categoryEmojis: Record<string, string> = {
  games: "🎮",
  education: "🎓",
  business: "💼",
  design: "🎨",
  music: "🎵",
};

const categoryGradients: Record<string, string> = {
  games: "linear-gradient(135deg, #FDE68A, #FBCFE8)",
  education: "linear-gradient(135deg, #E9D5FF, #A7F3D0)",
  business: "linear-gradient(135deg, #D1FAE5, #C4B5FD)",
  design: "linear-gradient(135deg, #BFDBFE, #93C5FD)",
  music: "linear-gradient(135deg, #C4B5FD, #93C5FD)",
};

export function HomePage() {
  const navigate = useNavigate();
  const { user, searchQuery, setSearchQuery, showToast, recentlyViewed, favorites } =
    useApp();

  const filteredApps = useMemo(() => searchApps(searchQuery), [searchQuery]);

  const recentApps = recentlyViewed
    .map((id) => getAppById(id))
    .filter((a): a is NonNullable<typeof a> => !!a)
    .slice(0, 4);

  const favoriteApps = recommendedApps.filter((a) => favorites.has(a.id));

  return (
    <MobileFrame showNav>
      <AppScreen className="home-screen">
        <div className="screen-content">
          <header className="home-header">
            <div>
              <h1>Hello{user ? `, ${user.name.split(" ")[0]}` : ""}</h1>
              <p>Find your next app</p>
            </div>
            <button
              type="button"
              className="bell-btn icon-btn-round"
              aria-label="Notifications"
              onClick={() =>
                showToast("You have 3 new app recommendations waiting for you.")
              }
            >
              <Bell size={24} strokeWidth={1.75} />
            </button>
          </header>

          <div className="search-bar" role="search" onClick={() => navigate("/search")}>
            <Search size={20} />
            <input
              type="search"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => navigate("/search")}
            />
          </div>

          {recentApps.length > 0 && !searchQuery && (
            <>
              <div className="section-header">
                <h2>
                  <Clock size={18} /> Recently viewed
                </h2>
              </div>
              {recentApps.map((app, i) => (
                <AppCard key={app.id} app={app} index={i} />
              ))}
            </>
          )}

          {favoriteApps.length > 0 && !searchQuery && (
            <>
              <div className="section-header">
                <h2>
                  <Heart size={18} /> Your wishlist
                </h2>
                <Link to="/search">See all &gt;</Link>
              </div>
              {favoriteApps.map((app, i) => (
                <AppCard key={app.id} app={app} index={i} />
              ))}
            </>
          )}

          <div className="section-header">
            <h2>Categories</h2>
            <Link to="/categories">See all &gt;</Link>
          </div>
          <div className="category-row">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/category/${cat.id}`} className="category-chip">
                <div
                  className="category-icon"
                  style={{ background: categoryGradients[cat.id] }}
                >
                  {categoryEmojis[cat.id]}
                </div>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>

          <div className="section-header">
            <h2>Recommended for you</h2>
            <Link to="/search">See all &gt;</Link>
          </div>
          {filteredApps.length === 0 ? (
            <div className="empty-state">
              <p>No matching apps on home.</p>
              <button type="button" className="btn-secondary" onClick={() => setSearchQuery("")}>
                Clear filter
              </button>
            </div>
          ) : (
            filteredApps.map((app, i) => <AppCard key={app.id} app={app} index={i} />)
          )}
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
