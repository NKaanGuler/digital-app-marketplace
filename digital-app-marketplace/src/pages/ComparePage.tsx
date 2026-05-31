import { ArrowLeft, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { AIScoreBadge } from "../components/AIScoreBadge";
import { AppIcon } from "../components/AppIcon";
import { AppScreen } from "../components/AppScreen";
import { MobileFrame } from "../components/MobileFrame";
import { useApp } from "../context/AppContext";
import { getAppById } from "../data/apps";
import "./compare.css";

export function ComparePage() {
  const { compareQueue, clearCompare } = useApp();
  const apps = compareQueue.map((id) => getAppById(id)).filter(Boolean);

  if (apps.length < 2) {
    return (
      <MobileFrame showNav>
        <AppScreen>
          <div className="screen-content">
            <p>Select 2 apps to compare from any app detail page.</p>
            <Link to="/home" className="btn-secondary">
              Browse apps
            </Link>
          </div>
        </AppScreen>
      </MobileFrame>
    );
  }

  const [a, b] = apps;
  const winner =
    a!.aiScore > b!.aiScore ? a : b!.aiScore > a!.aiScore ? b : null;

  return (
    <MobileFrame showNav>
      <AppScreen className="compare-screen">
        <div className="screen-content">
          <Link to="/home" className="back-btn compare-back">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="page-title">App Compare</h1>
          <p className="page-subtitle">Side-by-side AI &amp; ratings</p>

          <div className="compare-grid">
            {[a!, b!].map((app) => (
              <div
                key={app.id}
                className={`compare-card ${winner?.id === app.id ? "compare-card--winner" : ""}`}
              >
                {winner?.id === app.id && <span className="compare-winner-badge">Best match</span>}
                <AppIcon app={app} size="lg" />
                <h3>{app.name}</h3>
                <p className="compare-cat">{app.category}</p>
                <div className="compare-stat">
                  <Star size={14} fill="#fbbf24" color="#fbbf24" />
                  {app.rating}
                </div>
                <AIScoreBadge score={app.aiScore} />
                <p className="compare-downloads">{app.downloads} downloads</p>
                <Link to={`/app/${app.id}`} className="btn-secondary compare-view-btn">
                  View app
                </Link>
              </div>
            ))}
          </div>

          <div className="compare-verdict glass-card">
            <h3>AI verdict</h3>
            <p>
              {winner
                ? `${winner.name} leads with a ${winner.aiScore}% AI match vs ${winner.id === a!.id ? b!.aiScore : a!.aiScore}% — better fit for discovery and engagement signals.`
                : "Both apps score equally — pick based on category and reviews."}
            </p>
          </div>

          <button type="button" className="btn-secondary" onClick={clearCompare}>
            Clear comparison
          </button>
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
