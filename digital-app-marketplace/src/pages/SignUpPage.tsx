import { Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MobileFrame } from "../components/MobileFrame";
import { PasswordInput } from "../components/PasswordInput";
import { SocialButtons } from "../components/SocialButtons";
import { useApp } from "../context/AppContext";
import "./auth.css";

export function SignUpPage() {
  const navigate = useNavigate();
  const { registerNewAccount, showToast, user } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [showTerms, setShowTerms] = useState(false);

  if (user) return <Navigate to="/home" replace />;

  return (
    <MobileFrame>
      <div className="screen-auth auth-screen">
        <div className="gradient-bg" />
        <div className="screen-content">
          <div className="auth-title signup-title">
            <h1>
              Create Your <span className="accent">Account</span>
            </h1>
          </div>
          <p className="auth-subtitle">
            Join thousands of users discovering the best apps every day.
          </p>

          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              setError("");
              if (!agreed) {
                setError("Please accept the Terms of Service.");
                return;
              }
              const result = registerNewAccount(name, email, password, confirm);
              if (!result.success) {
                setError(result.error);
                return;
              }
              showToast("Account created successfully!");
              navigate("/home");
            }}
          >
            <div className="input-field">
              <User size={20} />
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="input-field">
              <Mail size={20} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <PasswordInput
              icon={<Lock size={20} />}
              placeholder="Create a password"
              value={password}
              onChange={setPassword}
              required
              minLength={6}
            />
            <PasswordInput
              icon={<Lock size={20} />}
              placeholder="Confirm your password"
              value={confirm}
              onChange={setConfirm}
              required
              minLength={6}
            />

            <label className="terms-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>
                I agree to the{" "}
                <button type="button" className="link-btn" onClick={() => setShowTerms(true)}>
                  Terms of Service
                </button>{" "}
                and{" "}
                <button type="button" className="link-btn" onClick={() => setShowTerms(true)}>
                  Privacy Policy
                </button>
              </span>
            </label>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary">
              create account
            </button>
          </form>

          <p className="auth-divider">Or sign up with</p>
          <SocialButtons mode="signup" />

          <p className="auth-footer">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>

      {showTerms && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <h3>Terms &amp; Privacy</h3>
            <p>
              This is a demo marketplace. By using the app you agree to sample terms for
              educational purposes only. Account data is stored locally in your browser.
            </p>
            <button type="button" className="btn-primary" onClick={() => setShowTerms(false)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </MobileFrame>
  );
}
