"""
LeafGuard - Database Models
Built by Ezra
"""

from . import db
from datetime import datetime


class User(db.Model):
    __tablename__ = 'users'

    id         = db.Column(db.Integer, primary_key=True)
    name       = db.Column(db.String(100), nullable=False)
    email      = db.Column(db.String(150), unique=True, nullable=False)
    password   = db.Column(db.String(200), nullable=False)
    phone      = db.Column(db.String(20), nullable=True)
    location   = db.Column(db.String(100), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    scans      = db.relationship('Scan', backref='user', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'location': self.location,
            'created_at': self.created_at.isoformat()
        }


class Scan(db.Model):
    __tablename__ = 'scans'

    id            = db.Column(db.Integer, primary_key=True)
    user_id       = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    plant_type    = db.Column(db.String(50), nullable=False)
    disease_name  = db.Column(db.String(150), nullable=False)
    confidence    = db.Column(db.Float, nullable=False)
    image_path    = db.Column(db.String(300), nullable=True)
    treatment_en  = db.Column(db.Text, nullable=True)
    treatment_sw  = db.Column(db.Text, nullable=True)
    ai_advice     = db.Column(db.Text, nullable=True)
    language      = db.Column(db.String(5), default='en')
    created_at    = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'plant_type': self.plant_type,
            'disease_name': self.disease_name,
            'confidence': self.confidence,
            'treatment_en': self.treatment_en,
            'treatment_sw': self.treatment_sw,
            'ai_advice': self.ai_advice,
            'language': self.language,
            'created_at': self.created_at.isoformat()
        }


class CommunityPost(db.Model):
    __tablename__ = 'community_posts'

    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    content    = db.Column(db.Text, nullable=False)
    plant_type = db.Column(db.String(50), nullable=True)
    likes      = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user       = db.relationship('User', backref='posts')

    def to_dict(self):
        return {
            'id': self.id,
            'user_name': self.user.name,
            'content': self.content,
            'plant_type': self.plant_type,
            'likes': self.likes,
            'created_at': self.created_at.isoformat()
        }
