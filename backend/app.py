from flask_cors import CORS

from flask import Flask, request, jsonify

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_socketio import SocketIO
from werkzeug.utils import secure_filename
from werkzeug.security import generate_password_hash, check_password_hash
from flask_migrate import Migrate
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from flask_cors import CORS
import os
import re
from datetime import datetime
import uuid
import google.generativeai as genai

# ------------------ CONFIG ------------------
app = Flask(__name__)
CORS(app)  # 👈 Enable CORS for frontend-backend communication

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:aviraljak25@localhost:5432/civic_db'
app.config['JWT_SECRET_KEY'] = 'supersecret123'
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['ALLOWED_EXTENSIONS'] = {'png', 'jpg', 'jpeg'}
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB file limit

db = SQLAlchemy(app)
migrate = Migrate(app, db)
jwt = JWTManager(app)
socketio = SocketIO(app, cors_allowed_origins="*")
limiter = Limiter(get_remote_address, app=app, default_limits=["200 per day", "50 per hour"])
CORS(app, supports_credentials=True)

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
gemini_model = genai.GenerativeModel("gemini-1.5-flash")

# ------------------ MODELS ------------------
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)  # Hashed
    role = db.Column(db.String(20), nullable=False)  # 'citizen' or 'staff'

class Report(db.Model):
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    description = db.Column(db.Text, nullable=False)
    location_lat = db.Column(db.Float, nullable=False)
    location_lon = db.Column(db.Float, nullable=False)
    image_path = db.Column(db.String(255))
    status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    priority = db.Column(db.Integer, default=0)
    category = db.Column(db.String(50), default="uncategorized")

# ------------------ HELPERS ------------------
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

def classify_report(description, image_path=None):
    """Use Gemini AI to classify the report."""
    try:
        prompt = f"Classify this civic issue into one category (pothole, garbage, streetlight, sanitation, water, other):\n\n{description}"
        inputs = [prompt]

        if image_path:
            with open(image_path, "rb") as img_file:
                inputs.append(img_file)

        response = gemini_model.generate_content(inputs, request_options={"timeout": 30})
        category = response.text.strip().lower()

        valid_categories = {"pothole", "garbage", "streetlight", "sanitation", "water", "other"}
        return category if category in valid_categories else "other"
    except Exception as e:
        print("Gemini classification error:", e)
        return "other"

def suggest_priority(description):
    """Ask Gemini to suggest urgency level (1-5)."""
    try:
        prompt = f"Rate the urgency of this civic issue on a scale of 1 (low) to 5 (critical): {description}"
        response = gemini_model.generate_content(prompt, request_options={"timeout": 30})
        match = re.search(r"[1-5]", response.text)
        return int(match.group()) if match else 1
    except Exception as e:
        print("Gemini priority error:", e)
        return 1

def summarize_reports(reports):
    """Summarize a list of reports for staff dashboard."""
    try:
        descriptions = "\n".join([f"- {r.description} ({r.category}, priority {r.priority})" for r in reports])
        prompt = f"Summarize the following civic issues for a government dashboard:\n{descriptions}"
        response = gemini_model.generate_content(prompt, request_options={"timeout": 30})
        return response.text.strip()
    except Exception as e:
        print("Gemini summary error:", e)
        return "Summary not available."

# ------------------ AUTH ROUTES ------------------
@app.route('/register', methods=['POST'])
@limiter.limit("5 per minute")
def register():
    data = request.json
    if not data or not data.get("username") or not data.get("password") or not data.get("role"):
        return jsonify({'error': 'Missing fields'}), 400

    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'User already exists'}), 400

    hashed_pw = generate_password_hash(data['password'])
    user = User(username=data['username'], password=hashed_pw, role=data['role'])
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'Registered successfully'}), 201

@app.route('/login', methods=['POST'])
@limiter.limit("10 per minute")
def login():
    data = request.json
    if not data or not data.get("username") or not data.get("password"):
        return jsonify({'error': 'Missing credentials'}), 400

    user = User.query.filter_by(username=data['username']).first()
    if user and check_password_hash(user.password, data['password']):
        access_token = create_access_token(identity={'id': user.id, 'role': user.role})
        return jsonify(access_token=access_token)
    return jsonify({'error': 'Invalid credentials'}), 401

# ------------------ REPORT ROUTES ------------------
@app.route('/submit_report', methods=['POST'])
@jwt_required()
def submit_report():
    current_user = get_jwt_identity()
    if current_user['role'] != 'citizen':
        return jsonify({'error': 'Unauthorized'}), 403

    description = request.form.get('description')
    lat = request.form.get('location_lat')
    lon = request.form.get('location_lon')
    if not (description and lat and lon):
        return jsonify({'error': 'Missing fields'}), 400

    image_path = None
    if 'image' in request.files:
        file = request.files['image']
        if file.filename and allowed_file(file.filename):
            filename = f"{uuid.uuid4().hex}_{secure_filename(file.filename)}"
            image_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(image_path)

    # AI classification & priority
    category = classify_report(description, image_path)
    ai_priority = suggest_priority(description)

    report = Report(
        user_id=current_user['id'],
        description=description,
        location_lat=float(lat),
        location_lon=float(lon),
        image_path=image_path,
        category=category,
        priority=ai_priority
    )
    db.session.add(report)
    db.session.commit()

    socketio.emit('new_report', {
        'id': report.id,
        'description': report.description,
        'lat': report.location_lat,
        'lon': report.location_lon,
        'category': report.category,
        'priority': report.priority
    })

    return jsonify({'message': 'Report submitted', 'report_id': report.id, 'category': category, 'priority': report.priority}), 201

@app.route('/my_reports', methods=['GET'])
@jwt_required()
def my_reports():
    current_user = get_jwt_identity()
    if current_user['role'] != 'citizen':
        return jsonify({'error': 'Unauthorized'}), 403

    reports = Report.query.filter_by(user_id=current_user['id']).all()
    return jsonify([{
        'id': r.id,
        'description': r.description,
        'lat': r.location_lat,
        'lon': r.location_lon,
        'status': r.status,
        'priority': r.priority,
        'category': r.category,
        'created_at': r.created_at.isoformat()
    } for r in reports])

@app.route('/get_reports', methods=['GET'])
@jwt_required()
def get_reports():
    current_user = get_jwt_identity()
    if current_user['role'] != 'staff':
        return jsonify({'error': 'Unauthorized'}), 403

    reports = Report.query.all()
    summary = summarize_reports(reports)
    return jsonify({
        "reports": [{
            'id': r.id,
            'description': r.description,
            'lat': r.location_lat,
            'lon': r.location_lon,
            'status': r.status,
            'priority': r.priority,
            'category': r.category,
            'created_at': r.created_at.isoformat()
        } for r in reports],
        "summary": summary
    })

@app.route('/update_status', methods=['POST'])
@jwt_required()
def update_status():
    current_user = get_jwt_identity()
    if current_user['role'] != 'staff':
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.json
    if not data or not data.get("report_id") or not data.get("status"):
        return jsonify({'error': 'Missing fields'}), 400

    report = Report.query.get(data['report_id'])
    if report:
        report.status = data['status']
        db.session.commit()
        socketio.emit('status_update', {'id': report.id, 'status': report.status})
        return jsonify({'message': 'Status updated'})
    return jsonify({'error': 'Report not found'}), 404

# ------------------ ROOT ------------------
@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': 'Civic Issue Reporting API with Gemini AI is running!'}), 200

# ------------------ MAIN ------------------
if __name__ == '__main__':
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)
