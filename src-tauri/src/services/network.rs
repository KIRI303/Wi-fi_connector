use crate::models::{NetworkState, NetworkStatus};

pub fn get_status() -> NetworkStatus {
    NetworkStatus {
        state: NetworkState::Unknown,
        ssid: None,
        message: "Wi-Fi discovery is not configured yet.".to_owned(),
    }
}
