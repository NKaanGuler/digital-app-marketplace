import { GitCompare, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { AppItem } from "../data/apps";
import { useApp } from "../context/AppContext";
import { AIScoreBadge } from "./AIScoreBadge";
import { AppIcon } from "./AppIcon";
import { FavoriteButton } from "./FavoriteButton";

type Props = {
  app: AppItem;
  index?: number;
};

export function AppCard({ app, index = 0 }: Props) {
  const { compareQueue, toggleCompare } = useApp();
  const inCompare = compareQueue.includes(app.id);

  return (
    <Link
      to={`/app/${app.id}`}
      className="glass-card app-card animate-stagger-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <AppIcon app={app} size="md" />
      <div className="app-card-body">
        <h3>{app.name}</h3>
        <div className="cat">{app.category}</div>
        <div className="desc">{app.description}</div>
      </div>
      <div className="app-card-actions">
        <FavoriteButton appId={app.id} appName={app.name} />
        <button
          type="button"
          className={`compare-toggle ${inCompare ? "compare-toggle--active" : ""}`}
          aria-label={inCompare ? "Remove from compare" : "Add to compare"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleCompare(app.id, app.name);
          }}
        >
          <GitCompare size={16} />
        </button>
        <div className="app-card-meta">
          <span className="rating-pill">
            <Star size={14} />
            {app.rating}
          </span>
          <AIScoreBadge score={app.aiScore} compact />
        </div>
      </div>
    </Link>
  );
}
