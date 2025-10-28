import os

from dotenv import load_dotenv
from flask import Flask, app

from app.extensions import db

def create_app():
    """
    Application factory for Flask.
    """
    load_dotenv()
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASS')}"
        f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)

    # Import and register blueprints
    from app.routes.health import health_bp
    from app.routes.users import users_bp

    app.register_blueprint(health_bp)
    app.register_blueprint(users_bp)

    with app.app_context():
        db.create_all()

    return app
