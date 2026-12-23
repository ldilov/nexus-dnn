ALTER TABLE ext_nexus_video_ltx23__runs ADD COLUMN deployment_id TEXT;
CREATE INDEX ext_nexus_video_ltx23__runs_deployment_history
    ON ext_nexus_video_ltx23__runs (deployment_id, created_at DESC, id DESC);
