"""Authentication helpers. By Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)."""
import base64, hashlib, hmac, json, os, secrets, time

ROLE_LEVEL = {"cashier": 1, "manager": 2, "admin": 3}
SECRET = os.environ.get("POS_SECRET", "demo-secret-change-in-production-abdalmahmoud")

def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 120_000)
    return digest.hex(), salt

def verify_password(password, expected, salt):
    actual, _ = hash_password(password, salt)
    return hmac.compare_digest(actual, expected)

def make_token(user, ttl=8 * 3600):
    payload = {"id": user["id"], "email": user["email"], "role": user["role"],
               "name": user.get("name_en", ""), "exp": int(time.time()) + ttl}
    raw = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip("=")
    sig = hmac.new(SECRET.encode(), raw.encode(), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"

def read_token(token):
    try:
        raw, sig = token.split(".", 1)
        expected = hmac.new(SECRET.encode(), raw.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        payload = json.loads(base64.urlsafe_b64decode(raw + "=" * (-len(raw) % 4)))
        if payload["exp"] < time.time():
            return None
        return payload
    except Exception:
        return None

def has_role(user, minimum):
    return bool(user) and ROLE_LEVEL.get(user.get("role"), 0) >= ROLE_LEVEL[minimum]
