use axum::{
    extract::Request,
    http::{header, HeaderMap, Method, StatusCode, Uri},
    middleware::{self, Next},
    response::{IntoResponse, Response},
    Json, Router,
};

fn same_origin(headers: &HeaderMap) -> bool {
    if headers
        .get("sec-fetch-site")
        .and_then(|value| value.to_str().ok())
        == Some("cross-site")
    {
        return false;
    }
    let Some(origin) = headers.get(header::ORIGIN) else {
        return true;
    };
    let Some(host) = headers
        .get(header::HOST)
        .and_then(|value| value.to_str().ok())
    else {
        return false;
    };
    let Ok(origin) = origin.to_str().unwrap_or("").parse::<Uri>() else {
        return false;
    };
    let default_port = match origin.scheme_str() {
        Some("http") => 80,
        Some("https") => 443,
        _ => return false,
    };
    let Some(authority) = origin.authority() else {
        return false;
    };
    let Ok(request_host) = host.parse::<axum::http::uri::Authority>() else {
        return false;
    };
    !authority.as_str().contains('@')
        && authority.host().eq_ignore_ascii_case(request_host.host())
        && authority.port_u16().unwrap_or(default_port)
            == request_host.port_u16().unwrap_or(default_port)
        && origin.path() == "/"
        && origin.query().is_none()
}

async fn browser_request_guard(request: Request, next: Next) -> Response {
    if request.method() != Method::OPTIONS && !same_origin(request.headers()) {
        return (
            StatusCode::FORBIDDEN,
            Json(serde_json::json!({"error": {
                "code": "forbidden",
                "message": "Open the editor on this server to access its projects and media."
            }})),
        )
            .into_response();
    }
    next.run(request).await
}

pub(crate) fn protect(router: Router) -> Router {
    router.layer(middleware::from_fn(browser_request_guard))
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{body::Body, routing::post};
    use tower::ServiceExt;

    #[tokio::test]
    async fn protects_private_project_and_media_reads() {
        let app = protect(
            Router::new()
                .route(
                    "/editor/projects",
                    axum::routing::get(|| async { "private project" }),
                )
                .route(
                    "/editor/assets/fixture/media",
                    axum::routing::get(|| async { "private footage" }),
                ),
        );
        for path in ["/editor/projects", "/editor/assets/fixture/media"] {
            for (origin, site, expected) in [
                (
                    Some("https://outside.example"),
                    "cross-site",
                    StatusCode::FORBIDDEN,
                ),
                (None, "cross-site", StatusCode::FORBIDDEN),
                (Some("http://localhost:3000"), "same-origin", StatusCode::OK),
                (None, "same-origin", StatusCode::OK),
            ] {
                let mut request = axum::http::Request::get(path)
                    .header(header::HOST, "localhost:3000")
                    .header("sec-fetch-site", site);
                if let Some(origin) = origin {
                    request = request.header(header::ORIGIN, origin);
                }
                let response = app
                    .clone()
                    .oneshot(request.body(Body::empty()).unwrap())
                    .await
                    .unwrap();
                assert_eq!(response.status(), expected, "{path} {origin:?} {site}");
            }
        }
    }

    #[tokio::test]
    async fn rejects_cross_origin_browser_installs_before_handler_runs() {
        let app = protect(Router::new().route(
            "/editor/captions/install",
            post(|| async { StatusCode::ACCEPTED }),
        ));
        let cases = [
            (
                Some("https://outside.example"),
                Some("cross-site"),
                "localhost:3000",
                StatusCode::FORBIDDEN,
            ),
            (
                Some("http://localhost:3001"),
                Some("same-site"),
                "localhost:3000",
                StatusCode::FORBIDDEN,
            ),
            (
                Some("null"),
                Some("cross-site"),
                "localhost:3000",
                StatusCode::FORBIDDEN,
            ),
            (
                None,
                Some("cross-site"),
                "localhost:3000",
                StatusCode::FORBIDDEN,
            ),
            (
                Some("http://localhost:3000"),
                Some("same-origin"),
                "localhost:3000",
                StatusCode::ACCEPTED,
            ),
            (
                Some("https://studio.example"),
                Some("same-origin"),
                "studio.example:443",
                StatusCode::ACCEPTED,
            ),
            (
                Some("http://[::1]:3000"),
                Some("same-origin"),
                "[::1]:3000",
                StatusCode::ACCEPTED,
            ),
            (None, None, "localhost:3000", StatusCode::ACCEPTED),
        ];
        for (origin, site, host, expected) in cases {
            let mut request =
                axum::http::Request::post("/editor/captions/install").header(header::HOST, host);
            if let Some(origin) = origin {
                request = request.header(header::ORIGIN, origin);
            }
            if let Some(site) = site {
                request = request.header("sec-fetch-site", site);
            }
            let response = app
                .clone()
                .oneshot(request.body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(response.status(), expected, "{origin:?} {site:?} {host}");
        }
    }
}
