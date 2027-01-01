mod commands;
mod models;
mod services;
mod state;

use state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(AppState::default())
        .invoke_handler(tauri::generate_handler![
            commands::get_network_status,
            commands::get_authentication_status,
            commands::connect,
            commands::disconnect,
            commands::set_auto_authentication,
            commands::get_activity_logs,
        ])
        .run(tauri::generate_context!())
        .expect("error while running CampusConnect");
}
