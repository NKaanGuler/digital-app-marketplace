import { Download, LogOut, Mail, Pencil, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppScreen } from "../components/AppScreen";
import { LibraryAppCard } from "../components/LibraryAppCard";
import { MobileFrame } from "../components/MobileFrame";
import { ProviderBadge, UserAvatar } from "../components/UserAvatar";
import { useApp } from "../context/AppContext";
import { recommendedApps } from "../data/apps";
import "./profile.css";

export function ProfilePage() {
  const { user, logout, installedApps, uninstallApp, updateProfile, showToast } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
  }, [user]);

  const library = recommendedApps.filter((a) => installedApps.has(a.id));

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");
    const result = updateProfile(name, email);
    if (!result.success) {
      setProfileError(result.error);
      return;
    }
    showToast("Profile updated successfully");
    setEditing(false);
  };

  return (
    <MobileFrame showNav>
      <AppScreen className="profile-screen">
        <div className="screen-content">
          <header className="profile-header">
            <UserAvatar user={user} size={64} provider={user?.provider} />
            <ProviderBadge provider={user?.provider} />
            <div>
              <h1>{user?.name ?? "Guest"}</h1>
              <p>
                <Mail size={14} /> {user?.email}
              </p>
            </div>
          </header>

          <section className="profile-section">
            <div className="section-header">
              <h2>
                <User size={18} /> Profile
              </h2>
              {!editing && (
                <button
                  type="button"
                  className="link-btn profile-edit-btn"
                  onClick={() => setEditing(true)}
                >
                  <Pencil size={14} /> Edit
                </button>
              )}
            </div>

            {editing ? (
              <form className="profile-edit-form" onSubmit={handleSaveProfile}>
                <div className="input-field">
                  <User size={20} />
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-field">
                  <Mail size={20} />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                {profileError && (
                  <p className="form-error" role="alert">
                    {profileError}
                  </p>
                )}
                <div className="profile-edit-actions">
                  <button type="submit" className="btn-primary">
                    Save changes
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setEditing(false);
                      setName(user?.name ?? "");
                      setEmail(user?.email ?? "");
                      setProfileError("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="profile-readonly-hint">Tap Edit to update your name or email.</p>
            )}
          </section>

          <section className="profile-section">
            <h2>
              <Download size={18} /> My library ({library.length})
            </h2>
            {library.length === 0 ? (
              <div className="empty-library">
                <p>No apps installed yet.</p>
                <Link to="/home" className="btn-secondary">
                  Browse apps
                </Link>
              </div>
            ) : (
              library.map((app) => (
                <LibraryAppCard
                  key={app.id}
                  app={app}
                  onUninstall={() => uninstallApp(app.id, app.name)}
                />
              ))
            )}
          </section>

          <section className="profile-section">
            <button type="button" className="profile-action" onClick={handleLogout}>
              <LogOut size={18} />
              Log out
            </button>
          </section>
        </div>
      </AppScreen>
    </MobileFrame>
  );
}
