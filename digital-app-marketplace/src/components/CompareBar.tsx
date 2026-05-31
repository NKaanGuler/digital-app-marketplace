import { GitCompare, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getAppById } from "../data/apps";
import { AppIcon } from "./AppIcon";

export function CompareBar() {
  const { compareQueue, clearCompare, toggleCompare } = useApp();

  if (compareQueue.length === 0) return null;

  return (
    <div className="compare-bar animate-slide-up">
      <div className="compare-bar-apps">
        {compareQueue.map((id) => {
          const app = getAppById(id);
          if (!app) return null;
          return (
            <div key={id} className="compare-bar-chip">
              <AppIcon app={app} size="sm" />
              <button
                type="button"
                aria-label={`Remove ${app.name}`}
                onClick={() => toggleCompare(id, app.name)}
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
        {compareQueue.length === 1 && (
          <span className="compare-bar-hint">Add 1 more app</span>
        )}
      </div>
      {compareQueue.length === 2 ? (
        <Link to="/compare" className="compare-bar-btn">
          <GitCompare size={16} />
          Compare
        </Link>
      ) : (
        <span className="compare-bar-btn compare-bar-btn--disabled">Compare</span>
      )}
      <button type="button" className="compare-bar-clear" onClick={clearCompare}>
        Clear
      </button>
    </div>
  );
}
