# =============================================================
# app/config/settings.py
# Loads configuration from environment variables (or a local
# .env file) so that no passwords or secrets live in the code.
# Copy .env.example to .env and fill in your own values.
# =============================================================
import os

from dotenv import load_dotenv

load_dotenv()

DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_NAME = os.getenv("DB_NAME", "team03db")
DB_USER = os.getenv("DB_USER", "")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")

# Secret used to sign login tokens (JWTs). There is deliberately no
# default: a missing secret should stop the app, not fall back to a
# value anyone could read in this repository.
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
if not JWT_SECRET_KEY:
    raise RuntimeError(
        "JWT_SECRET_KEY is not set. Copy application/backend/.env.example "
        "to application/backend/.env and set a long random value."
    )
