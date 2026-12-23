pub struct Migration {
    pub version: u32,
    pub name: &'static str,
    pub sql: &'static str,
}

pub const MIGRATIONS: &[Migration] = &[
    Migration {
        version: 1,
        name: "ltx_video_projects",
        sql: include_str!("../../storage/migrations/001_ltx_video_projects.sql"),
    },
    Migration {
        version: 2,
        name: "ltx_video_runs_segments",
        sql: include_str!("../../storage/migrations/002_ltx_video_runs_segments.sql"),
    },
    Migration {
        version: 3,
        name: "constraints_and_indexes",
        sql: include_str!("../../storage/migrations/003_constraints_and_indexes.sql"),
    },
    Migration {
        version: 4,
        name: "runs_restart_count",
        sql: include_str!("../../storage/migrations/004_runs_restart_count.sql"),
    },
    Migration {
        version: 5,
        name: "runs_last_breach_reason",
        sql: include_str!("../../storage/migrations/005_runs_last_breach_reason.sql"),
    },
    Migration {
        version: 6,
        name: "runs_deployment_scope",
        sql: include_str!("../../storage/migrations/006_runs_deployment_scope.sql"),
    },
];
