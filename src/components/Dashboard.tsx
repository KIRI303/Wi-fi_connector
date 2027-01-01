import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Wifi } from "lucide-react";
import type { AuthenticationStatus, NetworkStatus } from "../types";
import wifiLogo from "../assets/copulifi-wifi-transparent.png";

interface DashboardProps {
  network: NetworkStatus | null;
  authentication: AuthenticationStatus | null;
  loading: boolean;
  connecting: boolean;
  message: string;
  error: string;
  onConnect: (username: string, password: string) => Promise<void>;
}

export function Dashboard({
  network,
  authentication,
  loading,
  connecting,
  message,
  error,
  onConnect,
}: DashboardProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const handleConnect = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    if (!username.trim() || !password) {
      setFormError("Enter your username and password.");
      return;
    }
    try {
      await onConnect(username.trim(), password);
    } finally {
      setPassword("");
    }
  };

  const networkLabel =
    network?.state === "connected"
      ? "Connected"
      : network?.state === "disconnected"
        ? "Not connected"
        : network
          ? "Unknown"
          : loading
            ? "Checking…"
            : "Unavailable";

  const authenticationLabel =
    authentication?.state === "authenticated"
      ? "Connected"
      : authentication?.state === "notAuthenticated"
        ? "Not connected"
        : authentication
          ? "Not configured"
          : loading
            ? "Checking…"
            : "Unavailable";

  const feedback = formError || error || message;

  return (
    <section aria-label="copulifi dashboard" className="dashboard">
      <header className="brand">
        <img alt="" className="brand-logo" src={wifiLogo} />
        <h1>copulifi</h1>
      </header>

      <section aria-live="polite" className="connection-status">
        <div className="status-heading">Connection status</div>
        <div className="status-line">
          <span
            aria-hidden="true"
            className={`status-indicator ${
              network?.state === "connected"
                ? "status-connected"
                : network?.state === "disconnected"
                  ? "status-disconnected"
                  : "status-unknown"
            }`}
          />
          <span className="network-label">
            <Wifi aria-hidden="true" size={16} />
            Wi-Fi
          </span>
          <strong>{networkLabel}</strong>
        </div>
        <p className="status-detail">
          {network?.message ??
            (loading ? "Checking network status…" : "Could not read network status.")}
        </p>
        <div className="portal-status">
          <span>Campus login</span>
          <span>{authenticationLabel}</span>
        </div>
        <p className="portal-notice">
          Sign-in is disabled in this test build. No login request is sent.
        </p>
      </section>

      <form className="connect-form" onSubmit={(event) => void handleConnect(event)}>
        <label htmlFor="username">Username</label>
        <input
          autoComplete="username"
          id="username"
          name="username"
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Enter your username"
          value={username}
        />

        <label htmlFor="password">Password</label>
        <div className="password-field">
          <input
            autoComplete="current-password"
            id="password"
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            value={password}
          />
          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="password-toggle"
            onClick={() => setShowPassword((visible) => !visible)}
            type="button"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        {feedback && (
          <p className={`feedback ${error || formError ? "feedback-error" : ""}`} role={error || formError ? "alert" : "status"}>
            {feedback}
          </p>
        )}

        <button className="connect-button" disabled={connecting} type="submit">
          {connecting ? "Connecting…" : "Connect"}
        </button>
      </form>
    </section>
  );
}
