"""
LeafGuard - Configuration
Built by Ezra
"""

import os
from datetime import timedelta


class Config:
    SECRET_KEY              = os.getenv('JWT_SECRET_KEY', 'leafguard-ezra-2024-secret')
    JWT_SECRET_KEY          = os.getenv('JWT_SECRET_KEY', 'leafguard-ezra-2024-secret')
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=30)
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///leafguard.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    MAX_CONTENT_LENGTH      = 16 * 1024 * 1024   # 16 MB max upload
    ANTHROPIC_API_KEY       = os.getenv('ANTHROPIC_API_KEY', '')
