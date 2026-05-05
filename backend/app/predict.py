"""
LeafGuard - Prediction Endpoint
Built by Ezra
"""

import os, json, numpy as np
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from PIL import Image
from . import db
from .models import Scan, CommunityPost
from .agent import get_ai_advice
from .diseases import get_treatment

predict_bp = Blueprint('predict', __name__)

# ─── LOAD MODEL (once at startup) ─────────────────────────────────────────────
MODEL_PATH      = os.path.join(os.path.dirname(__file__), '../../ml_training/plant_disease_model.h5')
CLASS_NAMES_PATH = os.path.join(os.path.dirname(__file__), '../../ml_training/class_names.json')

model = None
class_names = {}

def load_model():
    global model, class_names
    try:
        import tensorflow as tf
        model = tf.keras.models.load_model(MODEL_PATH)
        with open(CLASS_NAMES_PATH) as f:
            raw = json.load(f)
            class_names = {v: k for k, v in raw.items()}
        print(f"✅ Model loaded with {len(class_names)} classes")
    except Exception as e:
        print(f"⚠️  Model not loaded: {e}. Using mock predictions.")

load_model()


def preprocess_image(file):
    img = Image.open(file).convert('RGB').resize((224, 224))
    arr = np.array(img) / 255.0
    return np.expand_dims(arr, axis=0)


@predict_bp.route('/predict', methods=['POST'])
@jwt_required()
def predict():
    user_id    = int(get_jwt_identity())
    plant_type = request.form.get('plant_type', 'Unknown')
    language   = request.form.get('language', 'en')
    file       = request.files.get('image')

    if not file:
        return jsonify({'error': 'No image uploaded'}), 400

    try:
        arr = preprocess_image(file)

        if model:
            preds      = model.predict(arr)
            idx        = int(np.argmax(preds[0]))
            confidence = float(preds[0][idx])
            disease    = class_names.get(idx, 'Unknown')
        else:
            # Demo fallback when model isn't trained yet
            disease    = f'{plant_type}__Early_blight'
            confidence = 0.87

        treatment = get_treatment(disease, language)
        ai_advice = get_ai_advice(disease, plant_type, language)

        scan = Scan(
            user_id=user_id,
            plant_type=plant_type,
            disease_name=disease,
            confidence=round(confidence * 100, 2),
            treatment_en=get_treatment(disease, 'en'),
            treatment_sw=get_treatment(disease, 'sw'),
            ai_advice=ai_advice,
            language=language
        )
        db.session.add(scan)
        db.session.commit()

        return jsonify({
            'disease': disease,
            'confidence': round(confidence * 100, 2),
            'treatment': treatment,
            'ai_advice': ai_advice,
            'scan_id': scan.id
        }), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@predict_bp.route('/history', methods=['GET'])
@jwt_required()
def history():
    user_id = int(get_jwt_identity())
    scans = Scan.query.filter_by(user_id=user_id)\
                      .order_by(Scan.created_at.desc()).limit(20).all()
    return jsonify({'scans': [s.to_dict() for s in scans]}), 200


@predict_bp.route('/community', methods=['GET'])
def community():
    posts = CommunityPost.query.order_by(CommunityPost.created_at.desc()).limit(30).all()
    return jsonify({'posts': [p.to_dict() for p in posts]}), 200


@predict_bp.route('/community', methods=['POST'])
@jwt_required()
def add_post():
    user_id = int(get_jwt_identity())
    data    = request.get_json()
    content = data.get('content', '').strip()
    if not content:
        return jsonify({'error': 'Content required'}), 400
    post = CommunityPost(user_id=user_id, content=content,
                         plant_type=data.get('plant_type'))
    db.session.add(post)
    db.session.commit()
    return jsonify({'message': 'Post added', 'post': post.to_dict()}), 201


@predict_bp.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'LeafGuard API running', 'model_loaded': model is not None}), 200
