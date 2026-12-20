import os

# Tests never touch a real database or real tokens, so give them a
# throwaway signing secret before the app's settings are imported.
os.environ.setdefault("JWT_SECRET_KEY", "test-only-secret-not-used-outside-the-test-suite")
