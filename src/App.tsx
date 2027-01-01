import { useCallback, useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { tauri } from "./lib/tauri";
import type { AuthenticationStatus, NetworkStatus } from "./types";

export default function App() {
  const [network, setNetwork] = useState<NetworkStatus | null>(null);
  const [authentication, setAuthentication] =
    useState<AuthenticationStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const refreshStatus = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [networkStatus, authStatus] = await Promise.all([
        tauri.getNetworkStatus(),
        tauri.getAuthenticationStatus(),
      ]);
      setNetwork(networkStatus);
      setAuthentication(authStatus);
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
  }, [refreshStatus]);

  const handleConnect = async (username: string, password: string) => {
    setConnecting(true);
    setMessage("");
    setError("");
    try {
      const result = await tauri.connect(username, password);
      setMessage(result.message);
      await refreshStatus();
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setConnecting(false);
    }
  };

  return (
    <main className="app-shell">
      <Dashboard
        authentication={authentication}
        connecting={connecting}
        error={error}
        loading={loading}
        message={message}
        network={network}
        onConnect={handleConnect}
      />
    </main>
  );
}

function errorMessage(reason: unknown): string {
  return reason instanceof Error ? reason.message : String(reason);
}
