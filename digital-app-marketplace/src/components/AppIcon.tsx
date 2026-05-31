import { useState } from "react";
import type { AppItem } from "../data/apps";
import { getBrandIcon } from "../utils/brandIcons";

type Props = {
  app: AppItem;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = { sm: 44, md: 52, lg: 80 };

export function AppIcon({ app, size = "md", className = "" }: Props) {
  const [imgFailed, setImgFailed] = useState(false);
  const px = sizes[size];
  const brand = getBrandIcon(app.iconSlug);

  if (brand && !imgFailed) {
    return (
      <div
        className={`app-icon app-icon-brand ${className}`}
        style={{
          width: px,
          height: px,
          background: `#${brand.hex}`,
        }}
        aria-hidden
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={px * 0.55}
          height={px * 0.55}
          fill="#fff"
          aria-label={app.name}
        >
          <path d={brand.path} />
        </svg>
      </div>
    );
  }

  const faviconUrl = `https://www.google.com/s2/favicons?domain=${app.domain}&sz=128`;

  if (!imgFailed) {
    return (
      <div
        className={`app-icon app-icon-img ${className}`}
        style={{ width: px, height: px, background: app.iconColor }}
      >
        <img
          src={faviconUrl}
          alt=""
          width={px - 8}
          height={px - 8}
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`app-icon ${className}`}
      style={{ width: px, height: px, background: app.iconColor }}
    >
      {app.iconLabel}
    </div>
  );
}
