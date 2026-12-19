"""Entry point for running DementiaCare locally on Windows/Linux/macOS."""

from app import create_app
from app.config import Config

app = create_app()

if __name__ == "__main__":
    print("=" * 64)
    print("  DementiaCare — Smart Caregiver & AI Companion Platform")
    print(f"  Database : {app.extensions['db'].backend_label}")
    print(f"  URL      : http://127.0.0.1:{Config.PORT}")
    print("=" * 64)
    app.run(host="127.0.0.1", port=Config.PORT, debug=False, use_reloader=False)
