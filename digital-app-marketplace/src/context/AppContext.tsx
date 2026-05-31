import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  authenticateWithCredentials,
  authenticateWithOAuth,
  clearSession,
  loadSession,
  registerAccount,
  updateProfile as updateProfileService,
  type AuthProvider,
  type AuthResult,
} from "../services/auth";

export type User = {
  name: string;
  email: string;
  provider?: AuthProvider;
};

type Toast = {
  id: number;
  message: string;
};

type AppContextValue = {
  user: User | null;
  loginWithCredentials: (email: string, password: string) => AuthResult;
  registerNewAccount: (
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
  ) => AuthResult;
  loginWithOAuth: (provider: Exclude<AuthProvider, "email">) => AuthResult;
  updateProfile: (name: string, email: string) => AuthResult;
  logout: () => void;
  installedApps: Set<string>;
  installApp: (id: string, name: string) => void;
  uninstallApp: (id: string, name: string) => void;
  isInstalled: (id: string) => boolean;
  favorites: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string, name: string) => void;
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  compareQueue: string[];
  toggleCompare: (id: string, name: string) => void;
  clearCompare: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  showToast: (message: string) => void;
  toasts: Toast[];
  dismissToast: (id: number) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

let toastId = 0;

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => loadSession());
  const [installedApps, setInstalledApps] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("dam_installed");
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("dam_favorites");
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem("dam_recent");
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [compareQueue, setCompareQueue] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const applyAuthResult = useCallback((result: AuthResult): AuthResult => {
    if (result.success) setUser(result.user);
    return result;
  }, []);

  const loginWithCredentials = useCallback(
    (email: string, password: string) =>
      applyAuthResult(authenticateWithCredentials(email, password)),
    [applyAuthResult],
  );

  const registerNewAccount = useCallback(
    (name: string, email: string, password: string, confirmPassword: string) =>
      applyAuthResult(registerAccount(name, email, password, confirmPassword)),
    [applyAuthResult],
  );

  const loginWithOAuth = useCallback(
    (provider: Exclude<AuthProvider, "email">) =>
      applyAuthResult(authenticateWithOAuth(provider)),
    [applyAuthResult],
  );

  const updateProfile = useCallback(
    (name: string, email: string) => {
      if (!user) return { success: false, error: "Not logged in." } as AuthResult;
      return applyAuthResult(updateProfileService(user.email, name, email));
    },
    [user, applyAuthResult],
  );

  const logout = useCallback(() => {
    setUser(null);
    clearSession();
  }, []);

  const persistInstalled = useCallback((next: Set<string>) => {
    localStorage.setItem("dam_installed", JSON.stringify([...next]));
  }, []);

  const installApp = useCallback(
    (id: string, name: string) => {
      setInstalledApps((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        persistInstalled(next);
        return next;
      });
      showToast(`${name} added to your library`);
    },
    [showToast, persistInstalled],
  );

  const uninstallApp = useCallback(
    (id: string, name: string) => {
      setInstalledApps((prev) => {
        if (!prev.has(id)) return prev;
        const next = new Set(prev);
        next.delete(id);
        persistInstalled(next);
        return next;
      });
      showToast(`${name} removed from your library`);
    },
    [showToast, persistInstalled],
  );

  const isInstalled = useCallback(
    (id: string) => installedApps.has(id),
    [installedApps],
  );

  const persistFavorites = useCallback((next: Set<string>) => {
    localStorage.setItem("dam_favorites", JSON.stringify([...next]));
  }, []);

  const isFavorite = useCallback((id: string) => favorites.has(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: string, name: string) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast(`${name} removed from wishlist`);
        } else {
          next.add(id);
          showToast(`${name} saved to wishlist`);
        }
        persistFavorites(next);
        return next;
      });
    },
    [showToast, persistFavorites],
  );

  const addRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 8);
      localStorage.setItem("dam_recent", JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleCompare = useCallback(
    (id: string, name: string) => {
      setCompareQueue((prev) => {
        if (prev.includes(id)) {
          showToast(`${name} removed from compare`);
          return prev.filter((x) => x !== id);
        }
        if (prev.length >= 2) {
          showToast("Compare supports up to 2 apps. Remove one first.");
          return prev;
        }
        showToast(`${name} added to compare (${prev.length + 1}/2)`);
        return [...prev, id];
      });
    },
    [showToast],
  );

  const clearCompare = useCallback(() => setCompareQueue([]), []);

  const value = useMemo(
    () => ({
      user,
      loginWithCredentials,
      registerNewAccount,
      loginWithOAuth,
      updateProfile,
      logout,
      installedApps,
      installApp,
      uninstallApp,
      isInstalled,
      favorites,
      isFavorite,
      toggleFavorite,
      recentlyViewed,
      addRecentlyViewed,
      compareQueue,
      toggleCompare,
      clearCompare,
      searchQuery,
      setSearchQuery,
      showToast,
      toasts,
      dismissToast,
    }),
    [
      user,
      loginWithCredentials,
      registerNewAccount,
      loginWithOAuth,
      updateProfile,
      logout,
      installedApps,
      installApp,
      uninstallApp,
      isInstalled,
      favorites,
      isFavorite,
      toggleFavorite,
      recentlyViewed,
      addRecentlyViewed,
      compareQueue,
      toggleCompare,
      clearCompare,
      searchQuery,
      showToast,
      toasts,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
