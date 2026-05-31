import type { User } from "../context/AppContext";

export type AuthProvider = "email" | "google" | "apple" | "facebook";

type StoredAccount = {
  email: string;
  password: string;
  name: string;
  provider: AuthProvider;
};

const ACCOUNTS_KEY = "dam_accounts";
const SESSION_KEY = "dam_user";

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function seedDemoAccount() {
  const accounts = loadAccounts();
  if (!accounts.some((a) => a.email === "demo@marketplace.com")) {
    accounts.push({
      email: "demo@marketplace.com",
      password: "demo1234",
      name: "Demo User",
      provider: "email",
    });
    saveAccounts(accounts);
  }
}

seedDemoAccount();

export function toSessionUser(account: StoredAccount): User {
  return {
    email: account.email,
    name: account.name,
    provider: account.provider,
  };
}

export function persistSession(user: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export type AuthResult =
  | { success: true; user: User }
  | { success: false; error: string };

/** REQ-2, REQ-5: Validate email/password before granting access. */
export function authenticateWithCredentials(
  email: string,
  password: string,
): AuthResult {
  const normalized = email.trim().toLowerCase();
  if (!normalized) {
    return { success: false, error: "Please enter your email." };
  }
  if (!password) {
    return { success: false, error: "Please enter your password." };
  }

  const account = loadAccounts().find((a) => a.email.toLowerCase() === normalized);
  if (!account) {
    return { success: false, error: "Invalid email or password. Please try again." };
  }
  if (account.password !== password) {
    return { success: false, error: "Invalid email or password. Please try again." };
  }

  const user = toSessionUser(account);
  persistSession(user);
  return { success: true, user };
}

/** REQ-3, REQ-14: Create a new account with email registration. */
export function registerAccount(
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
): AuthResult {
  const normalized = email.trim().toLowerCase();
  const trimmedName = name.trim();

  if (!trimmedName) {
    return { success: false, error: "Please enter your name." };
  }
  if (!normalized || !normalized.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters." };
  }
  if (password !== confirmPassword) {
    return { success: false, error: "Passwords do not match." };
  }

  const accounts = loadAccounts();
  if (accounts.some((a) => a.email.toLowerCase() === normalized)) {
    return { success: false, error: "An account with this email already exists." };
  }

  const account: StoredAccount = {
    email: normalized,
    password,
    name: trimmedName,
    provider: "email",
  };
  accounts.push(account);
  saveAccounts(accounts);

  const user = toSessionUser(account);
  persistSession(user);
  return { success: true, user };
}

/** REQ-4: OAuth-style social authentication (simulated for demo). */
export function authenticateWithOAuth(provider: AuthProvider): AuthResult {
  const providerEmails: Record<Exclude<AuthProvider, "email">, string> = {
    google: "user@gmail.com",
    apple: "user@icloud.com",
    facebook: "user@facebook.com",
  };

  if (provider === "email") {
    return { success: false, error: "Invalid provider." };
  }

  const email = providerEmails[provider];
  const name = `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`;
  const accounts = loadAccounts();
  let account = accounts.find((a) => a.email === email && a.provider === provider);

  if (!account) {
    account = { email, password: "", name, provider };
    accounts.push(account);
    saveAccounts(accounts);
  }

  const user = toSessionUser(account);
  persistSession(user);
  return { success: true, user };
}

/** REQ-15: Update profile name and email. */
export function updateProfile(
  currentEmail: string,
  name: string,
  newEmail: string,
): AuthResult {
  const trimmedName = name.trim();
  const normalized = newEmail.trim().toLowerCase();

  if (!trimmedName) {
    return { success: false, error: "Name cannot be empty." };
  }
  if (!normalized || !normalized.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const accounts = loadAccounts();
  const index = accounts.findIndex((a) => a.email.toLowerCase() === currentEmail.toLowerCase());

  if (index === -1) {
    return { success: false, error: "Account not found." };
  }

  const duplicate = accounts.some(
    (a, i) => i !== index && a.email.toLowerCase() === normalized,
  );
  if (duplicate) {
    return { success: false, error: "This email is already in use." };
  }

  accounts[index] = { ...accounts[index], name: trimmedName, email: normalized };
  saveAccounts(accounts);

  const user = toSessionUser(accounts[index]);
  persistSession(user);
  return { success: true, user };
}
