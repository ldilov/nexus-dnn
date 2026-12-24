-- A take is one rendered utterance of a storyboard line; both values are opaque to the server.
ALTER TABLE ext_emotion_tts__utterances
    ADD COLUMN line_id TEXT;
ALTER TABLE ext_emotion_tts__utterances
    ADD COLUMN line_inputs_json TEXT;
CREATE INDEX IF NOT EXISTS ext_emotion_tts_idx_utterances_line
    ON ext_emotion_tts__utterances (line_id)
    WHERE line_id IS NOT NULL;
