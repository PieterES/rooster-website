#!/usr/bin/env python3
"""Read and change the Google Ads account through the Google Ads API, with the standard library only.

  python3 scripts/ads-api/ads.py login <client_secret.json> <customer id>   # once: opens the browser, stores the login
  python3 scripts/ads-api/ads.py accounts                                   # the accounts this login can reach
  python3 scripts/ads-api/ads.py search "<GAQL>"                            # rows as JSON lines
  python3 scripts/ads-api/ads.py mutate <file.json> [--apply]               # googleAds:mutate; checks only, unless --apply

The login is kept in ~/.config/gedekt-ads/ (outside the repo, readable by this user only). Access belongs to the Google
Cloud project of the OAuth client: it needs the Google Ads API enabled and Explorer access or higher for a real account.
"""
import http.server
import json
import os
import secrets
import sys
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

VERSION = "v26"
API = f"https://googleads.googleapis.com/{VERSION}"
SCOPE = "https://www.googleapis.com/auth/adwords"
HOME = os.path.expanduser("~/.config/gedekt-ads")
STORE = os.path.join(HOME, "login.json")


def post(url, data, headers=None, form=False):
    body = urllib.parse.urlencode(data).encode() if form else json.dumps(data).encode()
    req = urllib.request.Request(url, body, {"Content-Type": "application/x-www-form-urlencoded" if form else "application/json", **(headers or {})})
    try:
        with urllib.request.urlopen(req) as res:
            return json.load(res)
    except urllib.error.HTTPError as e:
        sys.exit(f"{e.code} from {url.split('?')[0]}\n{e.read().decode()[:4000]}")


def login(secret_file, customer):
    with open(secret_file) as f:
        client = json.load(f)
    client = client.get("installed") or client.get("web") or sys.exit("Not an OAuth client file (choose the type 'Desktop app').")
    state, got = secrets.token_urlsafe(16), {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            got.update(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write("<p style='font:20px sans-serif;margin:3em'>Klaar. Je kunt dit tabblad sluiten.</p>".encode())

        def log_message(self, *a):
            pass

    server = http.server.HTTPServer(("127.0.0.1", 0), Handler)
    redirect = f"http://127.0.0.1:{server.server_port}"
    url = "https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode(
        {"client_id": client["client_id"], "redirect_uri": redirect, "response_type": "code", "scope": SCOPE, "access_type": "offline", "prompt": "consent", "state": state})
    print("Opening the browser. If nothing opens, go to:\n" + url, flush=True)
    webbrowser.open(url)
    while "code" not in got and "error" not in got:
        server.handle_request()
    if got.get("state") != state or "code" not in got:
        sys.exit(f"Login failed: {got.get('error', 'state mismatch')}")
    token = post("https://oauth2.googleapis.com/token", {"code": got["code"], "client_id": client["client_id"], "client_secret": client["client_secret"], "redirect_uri": redirect, "grant_type": "authorization_code"}, form=True)
    if "refresh_token" not in token:
        sys.exit("Google gave no refresh token.")
    os.makedirs(HOME, mode=0o700, exist_ok=True)
    fd = os.open(STORE, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        json.dump({"client_id": client["client_id"], "client_secret": client["client_secret"], "refresh_token": token["refresh_token"], "customer": customer.replace("-", "")}, f)
    print(f"Stored in {STORE}")


def session():
    if not os.path.exists(STORE):
        sys.exit("Not logged in yet: run the login command first.")
    with open(STORE) as f:
        s = json.load(f)
    token = post("https://oauth2.googleapis.com/token", {"client_id": s["client_id"], "client_secret": s["client_secret"], "refresh_token": s["refresh_token"], "grant_type": "refresh_token"}, form=True)
    return s["customer"], {"Authorization": f"Bearer {token['access_token']}"}


def main():
    cmd, args = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
    if cmd == "login" and len(args) == 2:
        return login(*args)
    if cmd == "accounts":
        _, auth = session()
        req = urllib.request.Request(f"{API}/customers:listAccessibleCustomers", headers=auth)
        try:
            with urllib.request.urlopen(req) as res:
                return print(json.dumps(json.load(res), indent=2))
        except urllib.error.HTTPError as e:
            sys.exit(f"{e.code}\n{e.read().decode()[:4000]}")
    if cmd == "search" and args:
        customer, auth = session()
        page = None
        while True:
            res = post(f"{API}/customers/{customer}/googleAds:search", {"query": args[0], **({"pageToken": page} if page else {})}, auth)
            for row in res.get("results", []):
                print(json.dumps(row, ensure_ascii=False))
            page = res.get("nextPageToken")
            if not page:
                return
    if cmd == "mutate" and args:
        customer, auth = session()
        with open(args[0]) as f:
            operations = json.load(f)
        apply = "--apply" in args
        res = post(f"{API}/customers/{customer}/googleAds:mutate", {"mutateOperations": operations, "validateOnly": not apply, "partialFailure": False}, auth)
        print(json.dumps(res, indent=2, ensure_ascii=False))
        return print("Applied." if apply else "Checked only, nothing changed. Add --apply to change the account.")
    sys.exit(__doc__)


main()
