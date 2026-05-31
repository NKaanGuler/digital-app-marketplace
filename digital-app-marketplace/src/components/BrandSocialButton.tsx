import type { SimpleIcon } from "simple-icons/icons";

type Props = {
  icon: SimpleIcon;
  label: string;
  onClick: () => void;
};

export function BrandSocialButton({ icon, label, onClick }: Props) {
  return (
    <button
      type="button"
      className="social-btn social-btn-brand"
      aria-label={label}
      onClick={onClick}
      style={{ background: `#${icon.hex}` }}
    >
      <svg viewBox="0 0 24 24" width={22} height={22} fill="#fff" aria-hidden>
        <path d={icon.path} />
      </svg>
    </button>
  );
}
