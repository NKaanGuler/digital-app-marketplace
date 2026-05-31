import { Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { AppItem } from "../data/apps";
import { AIScoreBadge } from "./AIScoreBadge";
import { AppIcon } from "./AppIcon";

type Props = {
  app: AppItem;
  onUninstall: () => void;
};

export function LibraryAppCard({ app, onUninstall }: Props) {
  return (
    <div className="glass-card library-card">
      <Link to={`/app/${app.id}`} className="library-card-link">
        <AppIcon app={app} size="md" />
        <div className="app-card-body">
          <h3>{app.name}</h3>
          <div className="cat">{app.category}</div>
          <div className="desc">{app.description}</div>
        </div>
        <div className="app-card-meta">
          <span className="rating-pill">
            <Star size={14} />
            {app.rating}
          </span>
          <AIScoreBadge score={app.aiScore} compact />
        </div>
      </Link>
      <button
        type="button"
        className="btn-uninstall"
        onClick={(e) => {
          e.preventDefault();
          onUninstall();
        }}
      >
        <Trash2 size={16} />
        Uninstall
      </button>
    </div>
  );
}
