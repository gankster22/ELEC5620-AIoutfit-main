from flask import Blueprint, request, jsonify

from app.services.user_service import create_user, authenticate_user

users_bp = Blueprint("users", __name__, url_prefix="/api/users")

@users_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "Missing username or password"}), 400

    user = create_user(username, password)
    if not user:
        return jsonify({"error": "User already exists"}), 400

    return jsonify({"message": "User registered successfully", "user": user.to_dict()}), 201


@users_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    user = authenticate_user(username, password)
    if not user:
        return jsonify({"error": "Invalid username or password"}), 401

    return jsonify({"message": "Login successful", "user": user.to_dict()}), 200
