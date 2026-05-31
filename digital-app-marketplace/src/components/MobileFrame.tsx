import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  showNav?: boolean;
};

export function MobileFrame({ children, showNav = false }: Props) {
  return (
    <div className="app-shell">
      <div className="phone-frame">
        <div className="status-bar">
          <span>9:41</span>
          <div className="status-icons">
            <span>▮▮▮</span>
            <span>WiFi</span>
            <span>▮</span>
          </div>
        </div>
        {children}
        {showNav && <div className="home-indicator" aria-hidden="true" />}
      </div>
    </div>
  );
}
