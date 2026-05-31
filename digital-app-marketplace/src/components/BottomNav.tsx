import { Grid2X2, Home, Search, User } from "lucide-react";
import { NavLink } from "react-router-dom";

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <NavLink to="/home" end className={({ isActive }) => (isActive ? "active" : "")}>
        <Home size={24} strokeWidth={1.75} />
        <span className="sr-only">Home</span>
      </NavLink>
      <NavLink to="/categories" className={({ isActive }) => (isActive ? "active" : "")}>
        <Grid2X2 size={24} strokeWidth={1.75} />
        <span className="sr-only">Categories</span>
      </NavLink>
      <NavLink to="/search" className={({ isActive }) => (isActive ? "active" : "")}>
        <Search size={24} strokeWidth={1.75} />
        <span className="sr-only">Search</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => (isActive ? "active" : "")}>
        <User size={24} strokeWidth={1.75} />
        <span className="sr-only">Profile</span>
      </NavLink>
    </nav>
  );
}
