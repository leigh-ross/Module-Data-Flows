const url = "https://api.github.com/users/SallyMcGrath";

const response = fetch(url);

response.then((res) => {
  // util.inspect forces Node to show the hidden symbols and full depth
  console.log(require("util").inspect(res, { showHidden: true, depth: null }));
});

/*

Response {
  status: 200,
  statusText: 'OK',
  headers: Headers {
    date: 'Thu, 03 Dec 2026 13:17:19 GMT',
    'cache-control': 'public, max-age=60, s-maxage=60',
    vary: 'Accept,Accept-Encoding, Accept, X-Requested-With',
    etag: '"cf9415c19b407c4abe8319d1f3f166b0098509e106e4550c4e11c4750e04264a"',
    'last-modified': 'Wed, 18 Nov 2026 17:42:33 GMT',
    'x-github-api-version-selected': '2022-11-28',
    'access-control-expose-headers': 'ETag, Link, Location, Retry-After, X-GitHub-OTP, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Used, X-RateLimit-Resource, X-RateLimit-Reset, X-OAuth-Scopes, X-Accepted-OAuth-Scopes, X-Poll-Interval, X-GitHub-Media-Type, X-GitHub-SSO, X-GitHub-Request-Id, Deprecation, Sunset, Warning',
    'access-control-allow-origin': '*',
    'strict-transport-security': 'max-age=31536000; includeSubdomains; preload',
    'x-frame-options': 'deny',
    'x-content-type-options': 'nosniff',
    'x-xss-protection': '0',
    'referrer-policy': 'origin-when-cross-origin, strict-origin-when-cross-origin',
    'content-security-policy': "default-src 'none'",
    server: 'github.com',
    'content-type': 'application/json; charset=utf-8',
    'x-github-media-type': 'github.v3; format=json',
    'content-encoding': 'gzip',
    'accept-ranges': 'bytes',
    'x-ratelimit-limit': '60',
    'x-ratelimit-remaining': '58',
    'x-ratelimit-used': '2',
    'x-ratelimit-resource': 'core',
    'x-ratelimit-reset': '1796307386',
    'content-length': '503',
    'x-github-request-id': 'D16E:23518E:49DA70:7833C7:6B116BDF',
    'x-github-edge-region': 'southafricanorth'
  },
  body: ReadableStream { locked: false, state: 'readable', supportsBYOB: true },
  bodyUsed: false,
  ok: true,
  redirected: false,
  type: 'basic',
  url: 'https://api.github.com/users/SallyMcGrath'
}


*/
