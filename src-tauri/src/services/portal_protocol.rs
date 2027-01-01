#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum TlsTrust {
    Unverified,
    SystemRootsConfirmed,
}

#[derive(Debug, Clone, Copy)]
pub struct PortalProtocolConfig {
    pub base_url: Option<&'static str>,
    pub login_path: Option<&'static str>,
    pub mode: Option<u16>,
    pub product_type: Option<&'static str>,
    pub tls_trust: TlsTrust,
}

pub const OBSERVED_PORTAL: PortalProtocolConfig = PortalProtocolConfig {
    base_url: None,
    login_path: None,
    mode: None,
    product_type: None,
    tls_trust: TlsTrust::Unverified,
};

impl PortalProtocolConfig {
    pub fn is_ready(self) -> bool {
        self.base_url.is_some_and(|value| !value.trim().is_empty())
            && self
                .login_path
                .is_some_and(|value| !value.trim().is_empty())
            && self.mode.is_some()
            && self
                .product_type
                .is_some_and(|value| !value.trim().is_empty())
            && self.tls_trust == TlsTrust::SystemRootsConfirmed
    }

    pub fn status_message(self) -> String {
        if self.is_ready() {
            return "Portal settings are present, but the HTTPS client has not been implemented. No login request was sent.".to_owned();
        }

        "No login request was sent. Sign-in remains disabled until portal settings and TLS trust are confirmed."
            .to_owned()
    }
}

#[cfg(test)]
mod tests {
    use super::OBSERVED_PORTAL;

    #[test]
    fn observed_apk_settings_are_not_ready_for_authentication() {
        assert!(!OBSERVED_PORTAL.is_ready());
    }
}
