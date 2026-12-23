use std::sync::LazyLock;

use regex::Regex;

const INSPECT_CHARS: usize = 65_536;

static PATTERNS: LazyLock<Vec<(Regex, &str)>> = LazyLock::new(|| {
    [
        (r#"(?i)\b(authorization)["']?\s*[:=]\s*["']?(?:(?:bearer|token|basic)["']?\s+)?["']?[^\s"',;}\]]+"#, "${1}=<redacted>"),
        (r#"(?i)\b(bearer)\s+["']?[A-Za-z0-9._/+=-]+"#, "${1} <redacted>"),
        (r#"(?i)\b(access_token|refresh_token|hf_token|token|api_key|api-key|apikey|password|secret|client_secret|prompt|negative_prompt|style_prompt|character_prompt)["']?\s*[:=]\s*(?:"[^"]*(?:"|$)|'[^']*(?:'|$)|[^\s"',;}\]]+)"#, "${1}=<redacted>"),
        (r"\b(?:hf_|sk-|ghp_|gho_|github_pat_)[A-Za-z0-9_-]{8,}", "<redacted>"),
        (r"(?i)(https?://)[^/\s:@]+:[^@\s/]+@", "${1}<redacted>@"),
        (r"(?s)-----BEGIN(?: [A-Z]+)? PRIVATE KEY-----.*?(?:-----END(?: [A-Z]+)? PRIVATE KEY-----|$)", "<redacted private key>"),
    ].into_iter().map(|(pattern, replacement)|
        (Regex::new(pattern).expect("valid diagnostic redaction pattern"), replacement)).collect()
});

pub fn scrub(message: &str) -> String {
    let mut message: String = message.chars().take(INSPECT_CHARS).collect();
    for (pattern, replacement) in PATTERNS.iter() {
        message = pattern.replace_all(&message, *replacement).into_owned();
    }
    message
}

#[cfg(test)]
mod tests {
    use super::scrub;

    #[test]
    fn credentials_in_raw_exception_strings_are_masked() {
        for message in [
            "HTTP 401: Authorization: Bearer secret-token-value",
            "HTTP 401: 'Authorization': 'Token secret-token-value'",
            "HTTP 401: \"Authorization\": \"Basic secret-token-value\"",
            "token=secret-token-value while model loads",
            "password='secret-token-value with spaces'",
            "api_key=secret-token-value",
            "secret hf_secret-token-value",
            "fetch https://alice:secret-token-value@example.com/model",
            "-----BEGIN RSA PRIVATE KEY-----\nsecret-token-value\n-----END RSA PRIVATE KEY-----",
        ] {
            let redacted = scrub(message);
            assert!(!redacted.contains("secret-token-value"), "{redacted}");
            assert!(redacted.contains("redacted"));
        }
    }

    #[test]
    fn counts_and_useful_context_remain_visible() {
        assert_eq!(
            scrub("OOM during render; prompt_len=123 token_count=48 step=4"),
            "OOM during render; prompt_len=123 token_count=48 step=4"
        );
        assert_eq!(
            scrub("prompt='private request text' during render"),
            "prompt=<redacted> during render"
        );
    }

    #[test]
    fn quoted_authorization_schemes_do_not_leave_credentials_behind() {
        for scheme in ["Bearer", "Token", "Basic"] {
            for outer in ["", "'", "\""] {
                for inner in ["", "'", "\""] {
                    let message = format!("'Authorization': {outer}{scheme} {inner}sensitive-token-value{inner}{outer}");
                    assert!(
                        !scrub(&message).contains("sensitive-token-value"),
                        "{message}"
                    );
                }
            }
        }
    }
}
