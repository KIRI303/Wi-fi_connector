use crate::models::{AuthenticationState, AuthenticationStatus, ConnectResult, DisconnectResult};
use crate::services::portal_protocol::OBSERVED_PORTAL;

pub fn get_status() -> AuthenticationStatus {
    AuthenticationStatus {
        state: AuthenticationState::NotConfigured,
        message: OBSERVED_PORTAL.status_message(),
    }
}

pub fn connect(_username: &str, _password: &str) -> ConnectResult {
    ConnectResult {
        attempted: false,
        authenticated: false,
        message: OBSERVED_PORTAL.status_message(),
    }
}

pub fn disconnect() -> DisconnectResult {
    DisconnectResult {
        disconnected: false,
        message: "No CampusConnect-managed session is active.".to_owned(),
    }
}

#[cfg(test)]
mod tests {
    use super::connect;

    #[test]
    fn connect_does_not_attempt_authentication_without_a_configured_protocol() {
        let result = connect("test-username", "test-password");

        assert!(!result.attempted);
        assert!(!result.authenticated);
        assert!(result.message.contains("Sign-in remains disabled"));
        assert!(result.message.contains("No login request was sent"));
    }
}
