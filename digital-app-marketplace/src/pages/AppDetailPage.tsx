import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Download,
  MoreHorizontal,
  Share2,
  Star,
  GitCompare,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AIInsightCard } from "../components/AIInsightCard";
import { AIScoreBadge } from "../components/AIScoreBadge";
import { AppIcon } from "../components/AppIcon";
import { AppReviews } from "../components/AppReviews";
import { FavoriteButton } from "../components/FavoriteButton";
import { AppScreen } from "../components/AppScreen";
import { AppScreenshots } from "../components/AppScreenshots";
import { MobileFrame } from "../components/MobileFrame";
import { useApp } from "../context/AppContext";
import { getAppById } from "../data/apps";
import "./detail.css";

const ratingDistribution = [
  { stars: 5, pct: 72 },
  { stars: 4, pct: 18 },
  { stars: 3, pct: 5 },
  { stars: 2, pct: 3 },
  { stars: 1, pct: 2 },
];

function categoryIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes("music") || c.includes("entertainment") || c.includes("video")) return "🎵";
  if (c.includes("education")) return "🎓";
  if (c.includes("game")) return "🎮";
  if (c.includes("design") || c.includes("social")) return "🎨";
  if (c.includes("business") || c.includes("productivity") || c.includes("communication"))
    return "💼";
  return "📱";
}

export function AppDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    installApp,
    uninstallApp,
    isInstalled,
    showToast,
    addRecentlyViewed,
    toggleCompare,
    compareQueue,
  } = useApp();
  const app = getAppById(id ?? "");
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const installed = app ? isInstalled(app.id) : false;
  const inCompare = app ? compareQueue.includes(app.id) : false;

  useEffect(() => {
    if (app) addRecentlyViewed(app.id);
  }, [app, addRecentlyViewed]);

  if (!app) {
    return (
      <MobileFrame>
        <div className="screen-auth">
          <div className="screen-content">
            <p>App not found.</p>
            <Link to="/home" className="btn-secondary">
              Back to home
            </Link>
          </div>
        </div>
      </MobileFrame>
    );
  }

  const fullText = app.longDescription ?? app.description;

  const handleInstallAction = () => {
    if (installed) {
      uninstallApp(app.id, app.name);
      return;
    }
    installApp(app.id, app.name);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: app.name, text: app.description, url });
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    }
    setMenuOpen(false);
  };

  const installFooter = (
    <div className="install-bar">
      <button
        type="button"
        className={`install-btn ${installed ? "install-btn-uninstall" : ""}`}
        onClick={handleInstallAction}
      >
        {installed ? (
          <>
            <Trash2 size={18} /> Uninstall
          </>
        ) : (
          <>
            <Download size={18} /> Install
          </>
        )}
      </button>
      {installed && (
        <p className="install-hint">
          <Check size={14} /> In your library — tap Uninstall to remove
        </p>
      )}
    </div>
  );

  return (
    <MobileFrame showNav>
      <AppScreen className="detail-screen" footer={installFooter}>
        <div className="screen-content">
          <div className="detail-top">
            <button
              type="button"
              className="back-btn"
              aria-label="Go back"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="detail-menu-wrap">
              <button
                type="button"
                aria-label="More options"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <MoreHorizontal size={20} />
              </button>
              {menuOpen && (
                <div className="action-menu">
                  <button type="button" onClick={handleShare}>
                    <Share2 size={16} /> Share app
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleCompare(app.id, app.name);
                      setMenuOpen(false);
                    }}
                  >
                    <GitCompare size={16} />{" "}
                    {inCompare ? "Remove from compare" : "Add to compare"}
                  </button>
                  {installed && (
                    <button
                      type="button"
                      onClick={() => {
                        uninstallApp(app.id, app.name);
                        setMenuOpen(false);
                      }}
                    >
                      <Trash2 size={16} /> Uninstall
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      showToast("Thanks for your report. We'll review this app.");
                      setMenuOpen(false);
                    }}
                  >
                    Report issue
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="app-hero">
            <AppIcon app={app} size="lg" className="app-hero-icon-wrap" />
            <div className="app-hero-info">
              <div className="app-hero-title-row">
                <h1>{app.name}</h1>
                <FavoriteButton appId={app.id} appName={app.name} />
              </div>
              <div className="meta">
                {app.category}
                <br />
                {app.developer}
              </div>
              <AIScoreBadge score={app.aiScore} />
            </div>
          </div>

          <AIInsightCard score={app.aiScore} insight={app.aiInsight} />

          <div className="stats-row">
            <div className="stat-item">
              <div className="value">
                <Star size={16} fill="#fbbf24" color="#fbbf24" />
                {app.rating}
              </div>
              <div className="label">{app.ratingCount} Ratings</div>
            </div>
            <div className="stat-item">
              <div className="value">
                <Download size={16} color="#3b82f6" />
                {app.downloads}
              </div>
              <div className="label">Downloads</div>
            </div>
            <div className="stat-item">
              <div className="value stat-emoji">{categoryIcon(app.category)}</div>
              <div className="label">Category</div>
            </div>
          </div>

          <div className="about-card">
            <h2>About this app</h2>
            <p className={expanded ? "about-expanded" : "about-clamped"}>{fullText}</p>
            <button
              type="button"
              className="read-more"
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? "Show less" : "Read more..."}{" "}
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          <section className="preview-section">
            <h2>Preview</h2>
            <AppScreenshots app={app} />
          </section>

          <div className="reviews-card">
            <div className="reviews-header">
              <h2>Ratings &amp; Reviews</h2>
              <button
                type="button"
                className="link-btn"
                onClick={() => showToast(`Showing all reviews for ${app.name}`)}
              >
                See all
              </button>
            </div>
            <div className="reviews-body">
              <div>
                <div className="reviews-score">
                  {app.rating}
                  <span>out of 5</span>
                </div>
              </div>
              <div className="rating-bars">
                {ratingDistribution.map((row) => (
                  <div key={row.stars} className="rating-bar-row">
                    <span>{row.stars}</span>
                    <div className="bar">
                      <div className="fill" style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="reviews-total">{app.ratingCount} ratings</div>
            </div>
            <AppReviews appId={app.id} />
          </div>
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
