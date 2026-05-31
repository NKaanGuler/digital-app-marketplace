import { Eye, EyeOff } from "lucide-react";
import { useState, type ReactNode } from "react";

type Props = {
  icon: ReactNode;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  minLength?: number;
};

export function PasswordInput({
  icon,
  placeholder,
  value,
  onChange,
  required,
  minLength,
}: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="input-field">
      {icon}
      <input
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        minLength={minLength}
        autoComplete={placeholder.includes("Confirm") ? "new-password" : "current-password"}
      />
      <button
        type="button"
        className="icon-btn"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
      </button>
    </div>
  );
}
