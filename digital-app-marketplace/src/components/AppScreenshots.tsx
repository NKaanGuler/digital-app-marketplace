import type { AppItem } from "../data/apps";
import { AppIcon } from "./AppIcon";

type Props = {
  app: AppItem;
};

const labels = ["Home", "Discover", "Player"];

/** REQ-11: Display application screenshots (styled previews). */
export function AppScreenshots({ app }: Props) {
  return (
    <div className="preview-scroll">
      {labels.map((label) => (
        <figure key={label} className="preview-shot-wrap">
          <div
            className="preview-shot"
            style={{
              background: `linear-gradient(165deg, ${app.iconColor} 0%, #1a1a2e 55%, #0f172a 100%)`,
            }}
            role="img"
            aria-label={`${app.name} ${label} screenshot`}
          >
            <div className="preview-shot-ui">
              <AppIcon app={app} size="sm" />
              <span className="preview-shot-label">{label}</span>
            </div>
          </div>
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
