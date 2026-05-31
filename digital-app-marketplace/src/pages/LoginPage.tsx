import { Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MobileFrame } from "../components/MobileFrame";
import { PasswordInput } from "../components/PasswordInput";
import { SocialButtons } from "../components/SocialButtons";
import { useApp } from "../context/AppContext";
import "./auth.css";

export function LoginPage() {
  const navigate = useNavigate();
  const { loginWithCredentials, showToast, user } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/home" replace />;

  return (
    <MobileFrame>
      <div className="screen-auth auth-screen">
        <div className="gradient-bg" />
        <div className="screen-content">
          <div className="auth-title">
            <h1>
              Digital App
              <span className="accent">Marketplace</span>
            </h1>
          </div>
          <p className="auth-subtitle">Welcome back! Please login to continue</p>

          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              setError("");
              const result = loginWithCredentials(email, password);
              if (!result.success) {
                setError(result.error);
                return;
              }
              showToast("Welcome back!");
              navigate("/home");
            }}
          >
            <div className="input-field">
              <Mail size={20} />
              <input
                type="email"
                placeholder="enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <PasswordInput
              icon={<Lock size={20} />}
              placeholder="enter your password"
              value={password}
              onChange={setPassword}
              required
            />
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary">
              continue
            </button>
          </form>

          <p className="auth-hint">
            Demo account: <strong>demo@marketplace.com</strong> / <strong>demo1234</strong>
          </p>

          <p className="auth-divider">Or continue with</p>
          <SocialButtons mode="login" />

          <p className="auth-footer">
            Dont have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </MobileFrame>
  );
}
