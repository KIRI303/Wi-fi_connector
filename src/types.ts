export type NetworkState = "unknown" | "disconnected" | "connected";
export type AuthenticationState =
  | "notConfigured"
  | "notAuthenticated"
  | "authenticated";
export type LogLevel = "info" | "warning" | "error";
export interface NetworkStatus {
  state: NetworkState;
  ssid: string | null;
  message: string;
}

export interface AuthenticationStatus {
  state: AuthenticationState;
  message: string;
}

export interface ConnectResult {
  attempted: boolean;
  authenticated: boolean;
  message: string;
}

export interface DisconnectResult {
  disconnected: boolean;
  message: string;
}

export interface AutoAuthenticationSettings {
  enabled: boolean;
  message: string;
}

export interface ActivityLog {
  timestamp: number;
  level: LogLevel;
  message: string;
}
