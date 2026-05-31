import { Heart } from "lucide-react";
import { useApp } from "../context/AppContext";

type Props = {
  appId: string;
  appName: string;
  className?: string;
};

export function FavoriteButton({ appId, appName, className = "" }: Props) {
  const { isFavorite, toggleFavorite } = useApp();
  const active = isFavorite(appId);

  return (
    <button
      type="button"
      className={`favorite-btn ${active ? "favorite-btn--active" : ""} ${className}`}
      aria-label={active ? `Remove ${appName} from wishlist` : `Save ${appName} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(appId, appName);
      }}
    >
      <Heart size={18} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
