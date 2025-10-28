from flask import Blueprint, jsonify
from datetime import datetime

health_bp = Blueprint("health", __name__)

@health_bp.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now(datetime.UTC).isoformat(),
        "service": "flask-health-check"
    }), 200

@health_bp.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to AI Outfit API",
        "endpoints": {
            "health": "/health",
            "home": "/"
        }
    }), 200
