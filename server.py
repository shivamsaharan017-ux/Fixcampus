#!/usr/bin/env python3
"""FixCampus demo server: standard-library HTTP + SQLite, no package install."""
from __future__ import annotations

import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import urllib.parse
from datetime import datetime, timedelta, timezone
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
DESIGN = ROOT / "design-system" / "fixcampus"
DATA = ROOT / "data"
DB = DATA / "fixcampus.sqlite3"
HOST = os.environ.get("FIXCAMPUS_HOST", "127.0.0.1")
PORT = int(os.environ.get("FIXCAMPUS_PORT", "8765"))
SESSIONS: dict[str, int] = {}
PBKDF2_ROUNDS = 180_000
STATUSES = {"Pending", "In Progress", "Resolved"}


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def ago(hours: int) -> str:
    return (datetime.now(timezone.utc) - timedelta(hours=hours)).isoformat(timespec="seconds")


def connect() -> sqlite3.Connection:
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def password_hash(password: str, salt: bytes | None = None) -> str:
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, PBKDF2_ROUNDS)
    return f"{salt.hex()}:{derived.hex()}"


def password_matches(password: str, stored: str) -> bool:
    try:
        salt_hex, digest_hex = stored.split(":", 1)
        actual = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt_hex), PBKDF2_ROUNDS)
        return hmac.compare_digest(actual.hex(), digest_hex)
    except (ValueError, TypeError):
        return False


def init_db() -> None:
    DATA.mkdir(exist_ok=True)
    with connect() as db:
        db.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL CHECK(role IN ('student','admin')),
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS complaints (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ref TEXT NOT NULL UNIQUE,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                category TEXT NOT NULL,
                location TEXT NOT NULL,
                urgency TEXT NOT NULL CHECK(urgency IN ('Low','Normal','Urgent')),
                status TEXT NOT NULL CHECK(status IN ('Pending','In Progress','Resolved')),
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                complaint_id INTEGER NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
                actor TEXT NOT NULL,
                status TEXT NOT NULL,
                note TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS comments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                complaint_id INTEGER NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                body TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS supports (
                complaint_id INTEGER NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                PRIMARY KEY (complaint_id, user_id)
            );
        """)
        if db.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 0:
            db.execute("INSERT INTO users(name,email,password_hash,role,created_at) VALUES(?,?,?,?,?)",
                       ("Aarav Mehta", "student@fixcampus.demo", password_hash("campus123"), "student", ago(800)))
            db.execute("INSERT INTO users(name,email,password_hash,role,created_at) VALUES(?,?,?,?,?)",
                       ("Riya Sharma", "admin@fixcampus.demo", password_hash("campus123"), "admin", ago(1000)))
            db.execute("INSERT INTO users(name,email,password_hash,role,created_at) VALUES(?,?,?,?,?)",
                       ("Nisha Rao", "member@fixcampus.demo", password_hash("campus123"), "student", ago(760)))
            student_id = db.execute("SELECT id FROM users WHERE role='student'").fetchone()[0]
            supporter_id = db.execute("SELECT id FROM users WHERE email='member@fixcampus.demo'").fetchone()[0]
            admin = "Riya Sharma"
            samples = [
                ("Wi-Fi drops in the library", "The connection keeps dropping on the second floor during afternoon study hours.", "Wi-Fi & IT", "Central Library · Level 2", "Urgent", "In Progress", 5, "IT support is checking the access point near the east wing."),
                ("Water leak near Block C washroom", "A tap is leaking continuously beside the accessible washroom.", "Plumbing", "Block C · Ground floor", "Urgent", "Pending", 3, "Your report is in the facilities queue."),
                ("Projector not connecting", "The HDMI input in Room 204 shows no signal after reconnecting.", "Classrooms", "Academic Block · Room 204", "Normal", "Resolved", 48, "The adapter was replaced and the projector is working."),
                ("Broken light on the north path", "The lamp between the hostel and cafeteria has been out for two nights.", "Electrical", "North walkway", "Normal", "In Progress", 14, "A replacement fixture has been scheduled."),
                ("Need more study seats", "The quiet study area fills up before 6 pm on weekdays.", "Library", "Central Library · Level 1", "Low", "Pending", 28, "Your report is in the facilities queue."),
                ("Door closer is too heavy", "The main door at the east entrance is difficult to open.", "Accessibility", "Science Block · East entrance", "Urgent", "Resolved", 96, "Facilities adjusted the door closer this morning."),
                ("AC not cooling in lab", "The temperature in the computer lab stays warm during afternoon classes.", "Classrooms", "IT Block · Lab 3", "Normal", "In Progress", 9, "A technician has been assigned to inspect the unit."),
                ("Bins overflowing near canteen", "The recycling bins are full after lunch and need an extra collection.", "Cleaning", "Cafeteria · South exit", "Low", "Resolved", 72, "An additional collection round has been added."),
            ]
            for title, description, category, location, urgency, status, hours, note in samples:
                created = ago(hours)
                cur = db.execute("""INSERT INTO complaints(ref,user_id,title,description,category,location,urgency,status,created_at,updated_at)
                    VALUES(?,?,?,?,?,?,?,?,?,?)""", (f"FC-{secrets.randbelow(8000)+1000}", student_id, title, description, category, location, urgency, status, created, created))
                cid = cur.lastrowid
                db.execute("INSERT INTO history(complaint_id,actor,status,note,created_at) VALUES(?,?,?,?,?)",
                           (cid, "Aarav Mehta", "Pending", "Complaint submitted", created))
                if status != "Pending":
                    second = ago(max(1, hours // 2))
                    db.execute("INSERT INTO history(complaint_id,actor,status,note,created_at) VALUES(?,?,?,?,?)",
                               (cid, admin, status, note, second))
            first = db.execute("SELECT id FROM complaints ORDER BY id LIMIT 1").fetchone()[0]
            db.execute("INSERT INTO supports(complaint_id,user_id) VALUES(?,?)", (first, supporter_id))
            db.execute("INSERT INTO comments(complaint_id,user_id,body,created_at) VALUES(?,?,?,?)",
                       (first, supporter_id, "I can confirm it drops during my afternoon class too.", ago(4)))


def clean_user(row: sqlite3.Row | None) -> dict | None:
    if not row:
        return None
    return {"id": row["id"], "name": row["name"], "email": row["email"], "role": row["role"]}


class Handler(BaseHTTPRequestHandler):
    server_version = "FixCampus/1.0"

    def log_message(self, fmt: str, *args) -> None:
        print(f"[{self.log_date_time_string()}] {fmt % args}")

    def json_body(self) -> dict:
        try:
            size = min(int(self.headers.get("Content-Length", "0")), 1_000_000)
            raw = self.rfile.read(size).decode("utf-8") if size else "{}"
            parsed = json.loads(raw)
            return parsed if isinstance(parsed, dict) else {}
        except (ValueError, UnicodeDecodeError):
            return {}

    def send_json(self, code: int, payload: dict, cookie: str | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'self'; frame-ancestors 'none'")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def fail(self, code: int, message: str) -> None:
        self.send_json(code, {"error": message})

    def current_user(self) -> dict | None:
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
            token = cookie.get("fixcampus_session")
            user_id = SESSIONS.get(token.value) if token else None
        except Exception:
            user_id = None
        if not user_id:
            return None
        with connect() as db:
            return clean_user(db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone())

    def require_user(self) -> dict | None:
        user = self.current_user()
        if not user:
            self.fail(401, "Please sign in to continue.")
        return user

    def serve_file(self, pathname: str) -> None:
        rel = "web/index.html" if pathname in ("", "/") else pathname.lstrip("/")
        target = (ROOT / rel).resolve()
        if target != ROOT and ROOT not in target.parents:
            self.fail(404, "Not found")
            return
        allowed = target == ROOT / "README.md" or WEB in target.parents or DESIGN in target.parents
        if not target.is_file() or not allowed:
            self.fail(404, "Not found")
            return
        data = target.read_bytes()
        mime = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", f"{mime}; charset=utf-8" if mime.startswith("text/") or mime in ("application/javascript", "application/json") else mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def complaint_list(self, user: dict, where: str = "", params: tuple = ()) -> list[dict]:
        query = """SELECT c.*, u.name AS reporter,
                   (SELECT COUNT(*) FROM supports s WHERE s.complaint_id=c.id) AS support_count,
                   EXISTS(SELECT 1 FROM supports s WHERE s.complaint_id=c.id AND s.user_id=?) AS supported_by_me
                   FROM complaints c JOIN users u ON u.id=c.user_id"""
        values: tuple = (user["id"],)
        if where:
            query += " WHERE " + where
            values += params
        query += " ORDER BY CASE c.urgency WHEN 'Urgent' THEN 0 WHEN 'Normal' THEN 1 ELSE 2 END, c.updated_at DESC"
        with connect() as db:
            return [dict(row) for row in db.execute(query, values).fetchall()]

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if path == "/api/session":
            self.send_json(200, {"user": self.current_user()})
            return
        if path == "/api/complaints":
            user = self.require_user()
            if not user:
                return
            # Signed-in campus members share one issue board. The UI scopes
            # "My reports" locally while every dashboard can show campus-wide data.
            rows = self.complaint_list(user)
            self.send_json(200, {"complaints": rows})
            return
        match = re.fullmatch(r"/api/complaints/(\d+)", path)
        if match:
            user = self.require_user()
            if not user:
                return
            cid = int(match.group(1))
            with connect() as db:
                comp = db.execute("""SELECT c.*,u.name reporter,
                    (SELECT COUNT(*) FROM supports s WHERE s.complaint_id=c.id) support_count,
                    EXISTS(SELECT 1 FROM supports s WHERE s.complaint_id=c.id AND s.user_id=?) supported_by_me
                    FROM complaints c JOIN users u ON c.user_id=u.id WHERE c.id=?""", (user["id"], cid)).fetchone()
                if not comp:
                    self.fail(404, "Complaint not found")
                    return
                history = [dict(row) for row in db.execute("SELECT * FROM history WHERE complaint_id=? ORDER BY created_at ASC,id ASC", (cid,)).fetchall()]
                comments = [dict(row) for row in db.execute("SELECT cm.id,cm.body,cm.created_at,u.name,u.role FROM comments cm JOIN users u ON u.id=cm.user_id WHERE cm.complaint_id=? ORDER BY cm.created_at ASC", (cid,)).fetchall()]
            self.send_json(200, {"complaint": dict(comp), "history": history, "comments": comments})
            return
        self.serve_file(path)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        body = self.json_body()
        if path == "/api/register":
            name = str(body.get("name", "")).strip()[:80]
            email = str(body.get("email", "")).strip().lower()[:160]
            password = str(body.get("password", ""))
            if len(name) < 2 or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email) or len(password) < 8:
                self.fail(400, "Enter your name, a valid email, and a password with at least 8 characters.")
                return
            try:
                with connect() as db:
                    cur = db.execute("INSERT INTO users(name,email,password_hash,role,created_at) VALUES(?,?,?,?,?)", (name, email, password_hash(password), "student", utc_now()))
                    user_id = cur.lastrowid
            except sqlite3.IntegrityError:
                self.fail(409, "An account with that email already exists.")
                return
            token = secrets.token_urlsafe(32)
            SESSIONS[token] = user_id
            with connect() as db:
                user = clean_user(db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone())
            self.send_json(201, {"user": user}, f"fixcampus_session={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200")
            return
        if path == "/api/login":
            email = str(body.get("email", "")).strip().lower()
            password = str(body.get("password", ""))
            with connect() as db:
                row = db.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
            if not row or not password_matches(password, row["password_hash"]):
                self.fail(401, "That email and password didn’t match.")
                return
            token = secrets.token_urlsafe(32)
            SESSIONS[token] = row["id"]
            self.send_json(200, {"user": clean_user(row)}, f"fixcampus_session={token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200")
            return
        if path == "/api/logout":
            cookie = SimpleCookie()
            cookie.load(self.headers.get("Cookie", ""))
            token = cookie.get("fixcampus_session")
            if token:
                SESSIONS.pop(token.value, None)
            self.send_json(200, {"ok": True}, "fixcampus_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0")
            return
        user = self.require_user()
        if not user:
            return
        if path == "/api/complaints":
            title = str(body.get("title", "")).strip()[:120]
            description = str(body.get("description", "")).strip()[:3000]
            category = str(body.get("category", "")).strip()[:60]
            location = str(body.get("location", "")).strip()[:120]
            urgency = body.get("urgency", "Normal")
            if len(title) < 4 or len(description) < 10 or not category or not location or urgency not in ("Low", "Normal", "Urgent"):
                self.fail(400, "Complete each field. Give the issue a clear title and at least 10 characters of detail.")
                return
            now = utc_now()
            ref = f"FC-{secrets.randbelow(8000)+1000}"
            with connect() as db:
                while db.execute("SELECT 1 FROM complaints WHERE ref=?", (ref,)).fetchone():
                    ref = f"FC-{secrets.randbelow(8000)+1000}"
                cur = db.execute("""INSERT INTO complaints(ref,user_id,title,description,category,location,urgency,status,created_at,updated_at)
                    VALUES(?,?,?,?,?,?,?,'Pending',?,?)""", (ref, user["id"], title, description, category, location, urgency, now, now))
                cid = cur.lastrowid
                db.execute("INSERT INTO history(complaint_id,actor,status,note,created_at) VALUES(?,?,?,?,?)", (cid, user["name"], "Pending", "Complaint submitted", now))
            self.send_json(201, {"id": cid, "ref": ref})
            return
        match = re.fullmatch(r"/api/complaints/(\d+)/(comments|support)", path)
        if match:
            cid, action = int(match.group(1)), match.group(2)
            with connect() as db:
                comp = db.execute("SELECT * FROM complaints WHERE id=?", (cid,)).fetchone()
                if not comp:
                    self.fail(404, "Complaint not found")
                    return
                if action == "comments":
                    text = str(body.get("body", "")).strip()[:1200]
                    if len(text) < 2:
                        self.fail(400, "Write a little more before posting your update.")
                        return
                    now = utc_now()
                    db.execute("INSERT INTO comments(complaint_id,user_id,body,created_at) VALUES(?,?,?,?)", (cid, user["id"], text, now))
                    db.execute("UPDATE complaints SET updated_at=? WHERE id=?", (now, cid))
                    self.send_json(201, {"ok": True})
                    return
                existing = db.execute("SELECT 1 FROM supports WHERE complaint_id=? AND user_id=?", (cid, user["id"])).fetchone()
                if existing:
                    db.execute("DELETE FROM supports WHERE complaint_id=? AND user_id=?", (cid, user["id"]))
                    supported = False
                else:
                    db.execute("INSERT INTO supports(complaint_id,user_id) VALUES(?,?)", (cid, user["id"]))
                    supported = True
                count = db.execute("SELECT COUNT(*) FROM supports WHERE complaint_id=?", (cid,)).fetchone()[0]
            self.send_json(200, {"supported": supported, "support_count": count})
            return
        self.fail(404, "Not found")

    def do_PATCH(self) -> None:
        user = self.require_user()
        if not user:
            return
        match = re.fullmatch(r"/api/complaints/(\d+)", urllib.parse.urlparse(self.path).path)
        if not match:
            self.fail(404, "Not found")
            return
        cid = int(match.group(1))
        body = self.json_body()
        with connect() as db:
            comp = db.execute("SELECT * FROM complaints WHERE id=?", (cid,)).fetchone()
            if not comp or (user["role"] != "admin" and comp["user_id"] != user["id"]):
                self.fail(404, "Complaint not found")
                return
            if user["role"] == "admin" and "status" in body:
                status = body.get("status")
                if status not in STATUSES:
                    self.fail(400, "Choose a valid status.")
                    return
                note = str(body.get("note", "")).strip()[:240]
                if status != comp["status"]:
                    now = utc_now()
                    default = {"Pending": "Moved back to the queue.", "In Progress": "A team member is working on this.", "Resolved": "The issue has been marked as resolved."}
                    db.execute("UPDATE complaints SET status=?,updated_at=? WHERE id=?", (status, now, cid))
                    db.execute("INSERT INTO history(complaint_id,actor,status,note,created_at) VALUES(?,?,?,?,?)", (cid, user["name"], status, note or default[status], now))
                self.send_json(200, {"ok": True})
                return
            if user["role"] == "admin":
                self.fail(403, "Only complaint owners can edit the report details.")
                return
            if comp["status"] != "Pending":
                self.fail(409, "Details can only be edited while a complaint is Pending.")
                return
            title = str(body.get("title", "")).strip()[:120]
            description = str(body.get("description", "")).strip()[:3000]
            category = str(body.get("category", "")).strip()[:60]
            location = str(body.get("location", "")).strip()[:120]
            urgency = body.get("urgency", "Normal")
            if len(title) < 4 or len(description) < 10 or not category or not location or urgency not in ("Low", "Normal", "Urgent"):
                self.fail(400, "Complete each field with valid details.")
                return
            now = utc_now()
            db.execute("UPDATE complaints SET title=?,description=?,category=?,location=?,urgency=?,updated_at=? WHERE id=?", (title, description, category, location, urgency, now, cid))
            db.execute("INSERT INTO history(complaint_id,actor,status,note,created_at) VALUES(?,?,?,?,?)", (cid, user["name"], comp["status"], "Complaint details updated", now))
        self.send_json(200, {"ok": True})

    def do_DELETE(self) -> None:
        user = self.require_user()
        if not user:
            return
        match = re.fullmatch(r"/api/complaints/(\d+)", urllib.parse.urlparse(self.path).path)
        if not match:
            self.fail(404, "Not found")
            return
        cid = int(match.group(1))
        with connect() as db:
            comp = db.execute("SELECT * FROM complaints WHERE id=? AND user_id=?", (cid, user["id"])).fetchone()
            if not comp:
                self.fail(404, "Complaint not found")
                return
            if user["role"] != "student" or comp["status"] != "Pending":
                self.fail(409, "Only your Pending complaints can be deleted.")
                return
            db.execute("DELETE FROM complaints WHERE id=?", (cid,))
        self.send_json(200, {"ok": True})

    def do_HEAD(self) -> None:
        self.send_response(200)
        self.end_headers()


if __name__ == "__main__":
    init_db()
    print(f"FixCampus is ready at http://{HOST}:{PORT}")
    print("Demo student: student@fixcampus.demo / campus123")
    print("Demo admin:   admin@fixcampus.demo / campus123")
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
