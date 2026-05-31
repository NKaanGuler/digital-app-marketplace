import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { CompareBar } from "./CompareBar";

type Props = {
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
  showNav?: boolean;
};

/** Scrollable main area with optional footer + fixed bottom navigation. */
export function AppScreen({ children, className = "", footer, showNav = true }: Props) {
  return (
    <div className={`screen-shell ${className}`.trim()}>
      <div className="gradient-bg" />
      <div className="screen-scroll">{children}</div>
      {footer && <div className="screen-footer">{footer}</div>}
      {showNav && <CompareBar />}
      {showNav && <BottomNav />}
    </div>
  );
}
