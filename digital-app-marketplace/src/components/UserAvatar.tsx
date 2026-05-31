import type { User } from "../context/AppContext";
import { socialBrandIcons } from "../utils/brandIcons";
import type { AuthProvider } from "../services/auth";

type Props = {
  user: User | null;
  size?: number;
  provider?: AuthProvider;
};

export function UserAvatar({ user, size = 64, provider }: Props) {
  if (!user) {
    return (
      <div className="avatar avatar-fallback" style={{ width: size, height: size }}>
        ?
      </div>
    );
  }

  const socialIcon =
    provider && provider !== "email"
      ? socialBrandIcons[provider as keyof typeof socialBrandIcons]
      : undefined;

  if (socialIcon) {
    return (
      <div
        className="avatar avatar-social"
        style={{
          width: size,
          height: size,
          background: `#${socialIcon.hex}`,
        }}
        aria-label={`${user.name} avatar`}
      >
        <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="#fff">
          <path d={socialIcon.path} />
        </svg>
      </div>
    );
  }

  const seed = encodeURIComponent(user.email || user.name);
  const dicebear = `https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&backgroundColor=8b5cf6,3b82f6`;

  return (
    <img
      src={dicebear}
      alt=""
      className="avatar avatar-img"
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}

/** Small provider badge on profile when logged in via social */
export function ProviderBadge({ provider }: { provider?: AuthProvider }) {
  if (!provider || provider === "email") return null;
  const icon = socialBrandIcons[provider as keyof typeof socialBrandIcons];
  if (!icon) return null;
  return (
    <span
      className="provider-badge"
      style={{ background: `#${icon.hex}` }}
      title={`Signed in with ${provider}`}
    >
      <svg viewBox="0 0 24 24" width={12} height={12} fill="#fff">
        <path d={icon.path} />
      </svg>
    </span>
  );
}
