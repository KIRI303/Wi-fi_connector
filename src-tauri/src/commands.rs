use tauri::State;

use crate::models::{
    ActivityLog, AuthenticationStatus, AutoAuthenticationSettings, ConnectResult, DisconnectResult,
    LogLevel, NetworkStatus,
};
use crate::services::{authentication, network};
use crate::state::AppState;

#[tauri::command]
pub fn get_network_status() -> NetworkStatus {
    network::get_status()
}

#[tauri::command]
pub fn get_authentication_status() -> AuthenticationStatus {
    authentication::get_status()
}

#[tauri::command(rename_all = "camelCase")]
pub fn connect(
    username: String,
    password: String,
    state: State<'_, AppState>,
) -> Result<ConnectResult, String> {
    let result = authentication::connect(&username, &password);
    drop(password);
    drop(username);

    let mut app = state
        .data
        .lock()
        .map_err(|error| format!("Could not update activity log: {error}"))?;
    app.log(LogLevel::Warning, result.message.clone());
    Ok(result)
}

#[tauri::command]
pub fn disconnect(state: State<'_, AppState>) -> Result<DisconnectResult, String> {
    let result = authentication::disconnect();
    let mut app = state
        .data
        .lock()
        .map_err(|error| format!("Could not update activity log: {error}"))?;
    app.log(LogLevel::Info, result.message.clone());
    Ok(result)
}

#[tauri::command(rename_all = "camelCase")]
pub fn set_auto_authentication(
    enabled: bool,
    state: State<'_, AppState>,
) -> Result<AutoAuthenticationSettings, String> {
    let mut app = state
        .data
        .lock()
        .map_err(|error| format!("Could not update application settings: {error}"))?;
    app.auto_authentication = enabled;
    let message = if enabled {
        "Automatic authentication is enabled for this session."
    } else {
        "Automatic authentication is disabled."
    };
    app.log(LogLevel::Info, message);

    Ok(AutoAuthenticationSettings {
        enabled,
        message: message.to_owned(),
    })
}

#[tauri::command]
pub fn get_activity_logs(state: State<'_, AppState>) -> Result<Vec<ActivityLog>, String> {
    let app = state
        .data
        .lock()
        .map_err(|error| format!("Could not read activity log: {error}"))?;
    Ok(app.activity_logs.iter().cloned().collect())
}
