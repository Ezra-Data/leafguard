"""
LeafGuard - Plant Disease Detection
Flask App Factory
Built by Ezra
"""

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from datetime import timedelta
import os

db = SQLAlchemy()
jwt = JWTManager()


def create_app():
    app = Flask(__name__)

    # ─── CONFIG ───────────────────────────────────────────────────────────────
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv(
        'DATABASE_URL', 'sqlite:///leafguard.db'
    )
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'leafguard-ezra-secret-2024')
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=30)
    app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max upload

    # ─── EXTENSIONS ───────────────────────────────────────────────────────────
    CORS(app, origins=[
        'http://localhost:3000',
        'https://*.vercel.app',
        'https://leafguard.vercel.app'
    ])
    db.init_app(app)
    jwt.init_app(app)

    # ─── BLUEPRINTS ───────────────────────────────────────────────────────────
    from .auth import auth_bp
    from .predict import predict_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(predict_bp, url_prefix='/api')

    # ─── CREATE TABLES ────────────────────────────────────────────────────────
    with app.app_context():
        db.create_all()
        print("✅ Database tables created")

    return app
