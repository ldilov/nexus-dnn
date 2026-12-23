CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__editor_projects(id TEXT PRIMARY KEY,scope TEXT,revision INTEGER NOT NULL,payload TEXT NOT NULL,updated_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS ext_ltx_editor_project_scope ON ext_nexus_video_ltx23__editor_projects(scope,updated_at);
CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__editor_assets(id TEXT PRIMARY KEY,scope TEXT,payload TEXT NOT NULL,created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS ext_ltx_editor_asset_scope ON ext_nexus_video_ltx23__editor_assets(scope);
CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__editor_uploads(id TEXT PRIMARY KEY,scope TEXT,name TEXT NOT NULL,byte_length INTEGER NOT NULL,status TEXT NOT NULL,received TEXT NOT NULL DEFAULT '[]',completion TEXT,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__editor_jobs(id TEXT PRIMARY KEY,scope TEXT,project_id TEXT,request_key TEXT,request_json TEXT NOT NULL,payload TEXT NOT NULL,status TEXT NOT NULL,snapshot TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(scope,project_id,request_key));
CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__editor_transcripts(job_id TEXT PRIMARY KEY,payload TEXT NOT NULL);
