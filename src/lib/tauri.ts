import { invoke } from "@tauri-apps/api/core";
import type {
  ActivityLog,
  AuthenticationStatus,
  AutoAuthenticationSettings,
  ConnectResult,
  DisconnectResult,
  NetworkStatus,
} from "../types";

export const tauri = {
  getNetworkStatus: () => invoke<NetworkStatus>("get_network_status"),
  getAuthenticationStatus: () =>
    invoke<AuthenticationStatus>("get_authentication_status"),
  connect: (username: string, password: string) =>
    invoke<ConnectResult>("connect", { username, password }),
  disconnect: () => invoke<DisconnectResult>("disconnect"),
  setAutoAuthentication: (enabled: boolean) =>
    invoke<AutoAuthenticationSettings>("set_auto_authentication", { enabled }),
  getActivityLogs: () => invoke<ActivityLog[]>("get_activity_logs"),
};
