import { useNavigate } from "react-router-dom";
import type { AuthProvider } from "../services/auth";
import { socialBrandIcons } from "../utils/brandIcons";
import { useApp } from "../context/AppContext";
import { BrandSocialButton } from "./BrandSocialButton";

type Props = {
  mode?: "login" | "signup";
};

const providers: Array<{ id: Exclude<AuthProvider, "email">; label: string }> = [
  { id: "google", label: "Continue with Google" },
  { id: "apple", label: "Continue with Apple" },
  { id: "facebook", label: "Continue with Facebook" },
];

export function SocialButtons({ mode = "login" }: Props) {
  const navigate = useNavigate();
  const { loginWithOAuth, showToast } = useApp();

  const handleSocial = (provider: Exclude<AuthProvider, "email">) => {
    const result = loginWithOAuth(provider);
    if (result.success) {
      const label = provider.charAt(0).toUpperCase() + provider.slice(1);
      showToast(`Signed ${mode === "signup" ? "up" : "in"} with ${label}`);
      navigate("/home");
    }
  };

  return (
    <div className="social-row">
      {providers.map(({ id, label }) => (
        <BrandSocialButton
          key={id}
          icon={socialBrandIcons[id]}
          label={label}
          onClick={() => handleSocial(id)}
        />
      ))}
    </div>
  );
}
