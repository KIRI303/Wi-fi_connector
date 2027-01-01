use std::collections::VecDeque;
use std::sync::Mutex;

use crate::models::{ActivityLog, LogLevel};

const MAX_ACTIVITY_LOGS: usize = 200;

#[derive(Default)]
pub struct AppState {
    pub data: Mutex<AppData>,
}

#[derive(Default)]
pub struct AppData {
    pub auto_authentication: bool,
    pub activity_logs: VecDeque<ActivityLog>,
}

impl AppData {
    pub fn log(&mut self, level: LogLevel, message: impl Into<String>) {
        self.activity_logs.push_back(ActivityLog {
            timestamp: std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap_or_default()
                .as_millis(),
            level,
            message: message.into(),
        });

        while self.activity_logs.len() > MAX_ACTIVITY_LOGS {
            self.activity_logs.pop_front();
        }
    }
}
