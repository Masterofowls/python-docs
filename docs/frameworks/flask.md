---
sidebar_position: 3
---

# Flask

Flask is a lightweight WSGI web application framework designed to make getting started quick and easy.

## Environment Setup

### Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Deactivate
deactivate
```

### Installation

```bash
pip install flask

# With common extensions
pip install flask flask-sqlalchemy flask-migrate flask-login flask-wtf python-dotenv
```

### Requirements File

```bash
# Generate requirements.txt
pip freeze > requirements.txt

# Install from requirements
pip install -r requirements.txt
```

**requirements.txt** (recommended):
```txt
flask>=3.0
flask-sqlalchemy>=3.1
flask-migrate>=4.0
flask-login>=0.6
flask-wtf>=1.2
flask-cors>=4.0
python-dotenv>=1.0
gunicorn>=21.0
psycopg2-binary>=2.9
email-validator>=2.1
```

---

## Project Initialization

### Quick Start

```bash
# Create project directory
mkdir myproject && cd myproject

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac

# Install Flask
pip install flask python-dotenv

# Create main application
echo "from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello, World!'
" > app.py

# Run
flask run
```

### Environment Variables

```bash
# .flaskenv (auto-loaded by python-dotenv)
FLASK_APP=app.py
FLASK_ENV=development
FLASK_DEBUG=1
```

### Running the Server

```bash
# Development
flask run
flask run --debug
flask run --host=0.0.0.0 --port=5000

# With python directly
python app.py

# Production (with gunicorn)
gunicorn -w 4 -b 0.0.0.0:8000 "app:create_app()"
```

---

## Project Structure

### Simple Structure

```
myproject/
├── venv/
├── app.py
├── config.py
├── requirements.txt
├── .env
├── .flaskenv
├── static/
│   ├── css/
│   ├── js/
│   └── images/
└── templates/
    ├── base.html
    ├── index.html
    └── errors/
        ├── 404.html
        └── 500.html
```

### Application Factory Structure (Recommended)

```
myproject/
├── venv/
├── requirements.txt
├── .env
├── .flaskenv
├── .gitignore
├── config.py
├── run.py
│
├── app/
│   ├── __init__.py           # Application factory
│   ├── extensions.py         # Flask extensions
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── post.py
│   │
│   ├── routes/               # Blueprints
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── auth.py
│   │   └── api.py
│   │
│   ├── services/             # Business logic
│   │   ├── __init__.py
│   │   └── user_service.py
│   │
│   ├── forms/
│   │   ├── __init__.py
│   │   └── auth.py
│   │
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   │
│   └── templates/
│       ├── base.html
│       ├── main/
│       │   └── index.html
│       ├── auth/
│       │   ├── login.html
│       │   └── register.html
│       └── errors/
│           ├── 404.html
│           └── 500.html
│
├── migrations/               # Flask-Migrate
│
└── tests/
    ├── __init__.py
    ├── conftest.py
    ├── test_auth.py
    └── test_api.py
```

---

## Application Factory Pattern

### app/__init__.py

```python
from flask import Flask
from .extensions import db, migrate, login_manager, csrf
from .routes import main_bp, auth_bp, api_bp


def create_app(config_name='development'):
    app = Flask(__name__)
    
    # Load configuration
    if config_name == 'production':
        app.config.from_object('config.ProductionConfig')
    elif config_name == 'testing':
        app.config.from_object('config.TestingConfig')
    else:
        app.config.from_object('config.DevelopmentConfig')
    
    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    csrf.init_app(app)
    
    # Register blueprints
    app.register_blueprint(main_bp)
    app.register_blueprint(auth_bp, url_prefix='/auth')
    app.register_blueprint(api_bp, url_prefix='/api')
    
    # Register error handlers
    register_error_handlers(app)
    
    # Create database tables
    with app.app_context():
        db.create_all()
    
    return app


def register_error_handlers(app):
    @app.errorhandler(404)
    def not_found(error):
        return {'error': 'Not found'}, 404
    
    @app.errorhandler(500)
    def server_error(error):
        return {'error': 'Internal server error'}, 500
```

### app/extensions.py

```python
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_login import LoginManager
from flask_wtf.csrf import CSRFProtect
from flask_cors import CORS

db = SQLAlchemy()
migrate = Migrate()
login_manager = LoginManager()
csrf = CSRFProtect()
cors = CORS()

login_manager.login_view = 'auth.login'
login_manager.login_message_category = 'info'
```

### config.py

```python
import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Base configuration."""
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
    
    # Database
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Session
    PERMANENT_SESSION_LIFETIME = timedelta(days=7)
    
    # CSRF
    WTF_CSRF_TIME_LIMIT = 3600


class DevelopmentConfig(Config):
    """Development configuration."""
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = os.getenv(
        'DATABASE_URL',
        'sqlite:///dev.db'
    )
    SQLALCHEMY_ECHO = True


class ProductionConfig(Config):
    """Production configuration."""
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')
    
    # Security
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    REMEMBER_COOKIE_SECURE = True


class TestingConfig(Config):
    """Testing configuration."""
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    WTF_CSRF_ENABLED = False
```

### run.py

```python
import os
from app import create_app

config = os.getenv('FLASK_ENV', 'development')
app = create_app(config)

if __name__ == '__main__':
    app.run()
```

### .env

```env
SECRET_KEY=your-super-secret-key-here
FLASK_ENV=development
DATABASE_URL=postgresql://user:password@localhost/mydb

# Email
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

---

## Flask-SQLAlchemy ORM

### Model Definition

```python
# app/models/user.py
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from flask_login import UserMixin
from app.extensions import db, login_manager


class User(UserMixin, db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    
    # Profile
    first_name = db.Column(db.String(50))
    last_name = db.Column(db.String(50))
    avatar = db.Column(db.String(200))
    bio = db.Column(db.Text)
    
    # Status
    is_active = db.Column(db.Boolean, default=True)
    is_admin = db.Column(db.Boolean, default=False)
    email_verified = db.Column(db.Boolean, default=False)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    
    # Relationships
    posts = db.relationship('Post', backref='author', lazy='dynamic', cascade='all, delete-orphan')
    comments = db.relationship('Comment', backref='author', lazy='dynamic')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    @property
    def full_name(self):
        return f'{self.first_name or ""} {self.last_name or ""}'.strip() or self.username
    
    def __repr__(self):
        return f'<User {self.username}>'


@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))


# app/models/post.py
from datetime import datetime
from app.extensions import db

# Association table for many-to-many
post_tags = db.Table('post_tags',
    db.Column('post_id', db.Integer, db.ForeignKey('posts.id'), primary_key=True),
    db.Column('tag_id', db.Integer, db.ForeignKey('tags.id'), primary_key=True)
)


class Category(db.Model):
    __tablename__ = 'categories'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), unique=True, nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    description = db.Column(db.Text)
    
    posts = db.relationship('Post', backref='category', lazy='dynamic')
    
    def __repr__(self):
        return f'<Category {self.name}>'


class Tag(db.Model):
    __tablename__ = 'tags'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    
    def __repr__(self):
        return f'<Tag {self.name}>'


class Post(db.Model):
    __tablename__ = 'posts'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False, index=True)
    content = db.Column(db.Text, nullable=False)
    excerpt = db.Column(db.String(500))
    
    # Status: draft, published, archived
    status = db.Column(db.String(20), default='draft', index=True)
    views = db.Column(db.Integer, default=0)
    featured_image = db.Column(db.String(200))
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    published_at = db.Column(db.DateTime)
    
    # Foreign Keys
    author_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    
    # Relationships
    tags = db.relationship('Tag', secondary=post_tags, backref=db.backref('posts', lazy='dynamic'))
    comments = db.relationship('Comment', backref='post', lazy='dynamic', cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Post {self.title}>'


class Comment(db.Model):
    __tablename__ = 'comments'
    
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    is_approved = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Self-referential for replies
    parent_id = db.Column(db.Integer, db.ForeignKey('comments.id'))
    replies = db.relationship('Comment', backref=db.backref('parent', remote_side=[id]), lazy='dynamic')
    
    # Foreign Keys
    author_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    post_id = db.Column(db.Integer, db.ForeignKey('posts.id'), nullable=False)
    
    def __repr__(self):
        return f'<Comment {self.id}>'
```

### Column Types Reference

| Type | Description | Example |
|------|-------------|---------|
| `Integer` | Integer | `db.Column(db.Integer)` |
| `String(n)` | Variable string | `db.Column(db.String(100))` |
| `Text` | Long text | `db.Column(db.Text)` |
| `Float` | Float | `db.Column(db.Float)` |
| `Numeric` | Decimal | `db.Column(db.Numeric(10, 2))` |
| `Boolean` | Boolean | `db.Column(db.Boolean)` |
| `Date` | Date | `db.Column(db.Date)` |
| `DateTime` | DateTime | `db.Column(db.DateTime)` |
| `Time` | Time | `db.Column(db.Time)` |
| `LargeBinary` | Binary data | `db.Column(db.LargeBinary)` |
| `JSON` | JSON data | `db.Column(db.JSON)` |
| `Enum` | Enum | `db.Column(db.Enum('a', 'b'))` |

### Column Options

| Option | Description |
|--------|-------------|
| `primary_key=True` | Primary key |
| `unique=True` | Unique constraint |
| `nullable=False` | NOT NULL |
| `default=value` | Default value |
| `index=True` | Create index |
| `autoincrement=True` | Auto increment |
| `server_default='value'` | Database-level default |

### QuerySet Operations

```python
from app.models import User, Post, Category
from app.extensions import db
from sqlalchemy import or_, and_, func

# Basic CRUD
# Create
user = User(username='john', email='john@example.com')
user.set_password('password123')
db.session.add(user)
db.session.commit()

# Read
all_users = User.query.all()
user = User.query.get(1)  # By primary key
user = User.query.get_or_404(1)  # Or 404
user = User.query.filter_by(username='john').first()
user = User.query.filter_by(username='john').first_or_404()

# Update
user.email = 'newemail@example.com'
db.session.commit()

# Delete
db.session.delete(user)
db.session.commit()

# Filtering
published = Post.query.filter_by(status='published').all()
active_users = User.query.filter(User.is_active == True).all()

# Complex filters
results = Post.query.filter(
    or_(
        Post.title.ilike('%python%'),
        Post.content.ilike('%python%')
    ),
    Post.status == 'published'
).all()

# Multiple conditions
results = Post.query.filter(
    and_(
        Post.status == 'published',
        Post.views > 100
    )
).all()

# IN clause
users = User.query.filter(User.id.in_([1, 2, 3])).all()

# NOT
active = User.query.filter(User.is_active != False).all()

# LIKE
users = User.query.filter(User.username.like('j%')).all()  # Case-sensitive
users = User.query.filter(User.username.ilike('%john%')).all()  # Case-insensitive

# BETWEEN
from datetime import datetime, timedelta
recent = Post.query.filter(
    Post.created_at.between(
        datetime.utcnow() - timedelta(days=7),
        datetime.utcnow()
    )
).all()

# Ordering
posts = Post.query.order_by(Post.created_at.desc()).all()
posts = Post.query.order_by(Post.title.asc(), Post.created_at.desc()).all()

# Pagination
page = Post.query.paginate(page=1, per_page=20, error_out=False)
posts = page.items
total = page.total
has_next = page.has_next
next_page = page.next_num

# Limit and offset
posts = Post.query.limit(10).offset(20).all()
first = Post.query.first()

# Count
count = Post.query.filter_by(status='published').count()

# Exists
exists = db.session.query(
    User.query.filter_by(email='test@example.com').exists()
).scalar()

# Aggregation
from sqlalchemy import func

total_views = db.session.query(func.sum(Post.views)).scalar()
avg_views = db.session.query(func.avg(Post.views)).scalar()

# Group by
stats = db.session.query(
    Post.status,
    func.count(Post.id)
).group_by(Post.status).all()

# Join queries
posts = Post.query.join(User).filter(User.is_active == True).all()

# Eager loading
posts = Post.query.options(
    db.joinedload(Post.author),
    db.joinedload(Post.category)
).all()

# Subqueries
subquery = db.session.query(
    func.count(Post.id)
).filter(Post.author_id == User.id).correlate(User).scalar_subquery()

active_authors = User.query.filter(subquery > 5).all()
```

---

## Flask-Migrate (Database Migrations)

### Setup

```bash
pip install flask-migrate
```

```python
# In extensions.py
from flask_migrate import Migrate
migrate = Migrate()

# In __init__.py
migrate.init_app(app, db)
```

### Migration Commands

```bash
# Initialize migrations folder (first time only)
flask db init

# Create a new migration
flask db migrate -m "Initial migration"
flask db migrate -m "Add user table"
flask db migrate -m "Add email column to users"

# Apply migrations
flask db upgrade

# Show migration history
flask db history

# Show current migration
flask db current

# Downgrade (rollback)
flask db downgrade      # One step back
flask db downgrade -1   # One step back
flask db downgrade base # All the way back

# Upgrade to specific version
flask db upgrade ae1027a6acf

# Show pending migrations
flask db show

# Stamp database (mark as up-to-date without running)
flask db stamp head
```

### Manual Migration Example

```python
# migrations/versions/xxxx_add_views_column.py
"""Add views column to posts

Revision ID: xxxx
Create Date: 2024-01-01 12:00:00
"""
from alembic import op
import sqlalchemy as sa

revision = 'xxxx'
down_revision = 'yyyy'
branch_labels = None
depends_on = None


def upgrade():
    op.add_column('posts', sa.Column('views', sa.Integer(), nullable=True, server_default='0'))
    
    # Data migration
    op.execute("UPDATE posts SET views = 0 WHERE views IS NULL")
    
    # Make non-nullable after data migration
    op.alter_column('posts', 'views', nullable=False)


def downgrade():
    op.drop_column('posts', 'views')
```

---

## Blueprints (Routes)

### app/routes/main.py

```python
from flask import Blueprint, render_template, request, jsonify
from app.models import Post, Category

main_bp = Blueprint('main', __name__)


@main_bp.route('/')
def index():
    page = request.args.get('page', 1, type=int)
    posts = Post.query.filter_by(status='published')\
        .order_by(Post.created_at.desc())\
        .paginate(page=page, per_page=10)
    return render_template('main/index.html', posts=posts)


@main_bp.route('/post/<slug>')
def post_detail(slug):
    post = Post.query.filter_by(slug=slug, status='published').first_or_404()
    
    # Increment views
    post.views += 1
    db.session.commit()
    
    return render_template('main/post.html', post=post)


@main_bp.route('/category/<slug>')
def category_posts(slug):
    category = Category.query.filter_by(slug=slug).first_or_404()
    posts = category.posts.filter_by(status='published').all()
    return render_template('main/category.html', category=category, posts=posts)
```

### app/routes/auth.py

```python
from flask import Blueprint, render_template, redirect, url_for, flash, request
from flask_login import login_user, logout_user, login_required, current_user
from app.models import User
from app.forms.auth import LoginForm, RegisterForm
from app.extensions import db

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('main.index'))
    
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(email=form.email.data).first()
        
        if user and user.check_password(form.password.data):
            login_user(user, remember=form.remember.data)
            next_page = request.args.get('next')
            flash('Logged in successfully!', 'success')
            return redirect(next_page or url_for('main.index'))
        
        flash('Invalid email or password.', 'error')
    
    return render_template('auth/login.html', form=form)


@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    if current_user.is_authenticated:
        return redirect(url_for('main.index'))
    
    form = RegisterForm()
    if form.validate_on_submit():
        user = User(
            username=form.username.data,
            email=form.email.data
        )
        user.set_password(form.password.data)
        
        db.session.add(user)
        db.session.commit()
        
        flash('Registration successful! Please login.', 'success')
        return redirect(url_for('auth.login'))
    
    return render_template('auth/register.html', form=form)


@auth_bp.route('/logout')
@login_required
def logout():
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect(url_for('main.index'))
```

### app/routes/api.py

```python
from flask import Blueprint, jsonify, request, abort
from flask_login import login_required, current_user
from app.models import Post, User
from app.extensions import db, csrf

api_bp = Blueprint('api', __name__)

# Exempt API from CSRF (use token auth instead)
csrf.exempt(api_bp)


@api_bp.route('/posts')
def get_posts():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    
    pagination = Post.query.filter_by(status='published')\
        .order_by(Post.created_at.desc())\
        .paginate(page=page, per_page=min(per_page, 100))
    
    return jsonify({
        'posts': [{
            'id': p.id,
            'title': p.title,
            'slug': p.slug,
            'excerpt': p.excerpt,
            'author': p.author.username,
            'created_at': p.created_at.isoformat()
        } for p in pagination.items],
        'pagination': {
            'page': pagination.page,
            'pages': pagination.pages,
            'total': pagination.total,
            'has_next': pagination.has_next,
            'has_prev': pagination.has_prev
        }
    })


@api_bp.route('/posts/<int:post_id>')
def get_post(post_id):
    post = Post.query.get_or_404(post_id)
    return jsonify({
        'id': post.id,
        'title': post.title,
        'content': post.content,
        'author': post.author.username,
        'views': post.views,
        'created_at': post.created_at.isoformat()
    })


@api_bp.route('/posts', methods=['POST'])
@login_required
def create_post():
    data = request.get_json()
    
    if not data or not data.get('title') or not data.get('content'):
        abort(400, description='Title and content are required')
    
    post = Post(
        title=data['title'],
        content=data['content'],
        slug=data.get('slug', data['title'].lower().replace(' ', '-')),
        author_id=current_user.id,
        status=data.get('status', 'draft')
    )
    
    db.session.add(post)
    db.session.commit()
    
    return jsonify({'id': post.id, 'message': 'Post created'}), 201


@api_bp.route('/posts/<int:post_id>', methods=['PUT'])
@login_required
def update_post(post_id):
    post = Post.query.get_or_404(post_id)
    
    if post.author_id != current_user.id and not current_user.is_admin:
        abort(403)
    
    data = request.get_json()
    post.title = data.get('title', post.title)
    post.content = data.get('content', post.content)
    post.status = data.get('status', post.status)
    
    db.session.commit()
    
    return jsonify({'message': 'Post updated'})


@api_bp.route('/posts/<int:post_id>', methods=['DELETE'])
@login_required
def delete_post(post_id):
    post = Post.query.get_or_404(post_id)
    
    if post.author_id != current_user.id and not current_user.is_admin:
        abort(403)
    
    db.session.delete(post)
    db.session.commit()
    
    return jsonify({'message': 'Post deleted'}), 200


# Error handlers for API
@api_bp.errorhandler(400)
def bad_request(error):
    return jsonify({'error': str(error.description)}), 400


@api_bp.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Resource not found'}), 404


@api_bp.errorhandler(403)
def forbidden(error):
    return jsonify({'error': 'Access forbidden'}), 403
```

---

## Flask CLI Commands

### Built-in Commands

```bash
# Run development server
flask run
flask run --debug
flask run --host=0.0.0.0 --port=5000
flask run --reload --debugger

# Open shell with app context
flask shell

# Show routes
flask routes

# Database commands (Flask-Migrate)
flask db init
flask db migrate -m "message"
flask db upgrade
flask db downgrade
flask db history
flask db current
```

### Custom CLI Commands

```python
# app/commands.py
import click
from flask.cli import with_appcontext
from app.extensions import db
from app.models import User, Post, Category


@click.command('init-db')
@with_appcontext
def init_db_command():
    """Clear existing data and create new tables."""
    db.drop_all()
    db.create_all()
    click.echo('Database initialized.')


@click.command('seed-db')
@with_appcontext
def seed_db_command():
    """Seed database with sample data."""
    # Create categories
    categories = ['Technology', 'Science', 'Travel']
    for name in categories:
        cat = Category(name=name, slug=name.lower())
        db.session.add(cat)
    
    # Create admin user
    admin = User(username='admin', email='admin@example.com', is_admin=True)
    admin.set_password('admin123')
    db.session.add(admin)
    
    db.session.commit()
    click.echo('Database seeded.')


@click.command('create-admin')
@click.argument('username')
@click.argument('email')
@click.password_option()
@with_appcontext
def create_admin_command(username, email, password):
    """Create an admin user."""
    user = User(username=username, email=email, is_admin=True)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    click.echo(f'Admin user {username} created.')


@click.command('cleanup-posts')
@click.option('--dry-run', is_flag=True, help='Show what would be deleted')
@with_appcontext
def cleanup_posts_command(dry_run):
    """Delete all draft posts older than 30 days."""
    from datetime import datetime, timedelta
    
    cutoff = datetime.utcnow() - timedelta(days=30)
    old_drafts = Post.query.filter(
        Post.status == 'draft',
        Post.created_at < cutoff
    )
    
    count = old_drafts.count()
    
    if dry_run:
        click.echo(f'Would delete {count} old draft posts.')
    else:
        old_drafts.delete()
        db.session.commit()
        click.echo(f'Deleted {count} old draft posts.')


# Register commands in __init__.py
def create_app(config_name='development'):
    app = Flask(__name__)
    # ... other setup ...
    
    # Register CLI commands
    from app.commands import (
        init_db_command, seed_db_command, 
        create_admin_command, cleanup_posts_command
    )
    app.cli.add_command(init_db_command)
    app.cli.add_command(seed_db_command)
    app.cli.add_command(create_admin_command)
    app.cli.add_command(cleanup_posts_command)
    
    return app
```

```bash
# Run custom commands
flask init-db
flask seed-db
flask create-admin john john@example.com
flask cleanup-posts --dry-run
flask cleanup-posts
```

---

## Forms (Flask-WTF)

### app/forms/auth.py

```python
from flask_wtf import FlaskForm
from wtforms import StringField, PasswordField, BooleanField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Email, Length, EqualTo, ValidationError
from app.models import User


class LoginForm(FlaskForm):
    email = StringField('Email', validators=[
        DataRequired(),
        Email()
    ])
    password = PasswordField('Password', validators=[
        DataRequired()
    ])
    remember = BooleanField('Remember Me')
    submit = SubmitField('Login')


class RegisterForm(FlaskForm):
    username = StringField('Username', validators=[
        DataRequired(),
        Length(min=3, max=20)
    ])
    email = StringField('Email', validators=[
        DataRequired(),
        Email()
    ])
    password = PasswordField('Password', validators=[
        DataRequired(),
        Length(min=8)
    ])
    confirm_password = PasswordField('Confirm Password', validators=[
        DataRequired(),
        EqualTo('password', message='Passwords must match')
    ])
    submit = SubmitField('Register')
    
    def validate_username(self, field):
        user = User.query.filter_by(username=field.data).first()
        if user:
            raise ValidationError('Username already taken.')
    
    def validate_email(self, field):
        user = User.query.filter_by(email=field.data).first()
        if user:
            raise ValidationError('Email already registered.')


class PostForm(FlaskForm):
    title = StringField('Title', validators=[
        DataRequired(),
        Length(max=200)
    ])
    content = TextAreaField('Content', validators=[
        DataRequired()
    ])
    excerpt = TextAreaField('Excerpt', validators=[
        Length(max=500)
    ])
    submit = SubmitField('Save')
```

---

## Testing

### tests/conftest.py

```python
import pytest
from app import create_app
from app.extensions import db
from app.models import User


@pytest.fixture
def app():
    app = create_app('testing')
    
    with app.app_context():
        db.create_all()
        yield app
        db.drop_all()


@pytest.fixture
def client(app):
    return app.test_client()


@pytest.fixture
def runner(app):
    return app.test_cli_runner()


@pytest.fixture
def auth_client(client, app):
    """Client with authenticated user."""
    with app.app_context():
        user = User(username='testuser', email='test@example.com')
        user.set_password('password123')
        db.session.add(user)
        db.session.commit()
        
        client.post('/auth/login', data={
            'email': 'test@example.com',
            'password': 'password123'
        })
    
    return client
```

### tests/test_auth.py

```python
def test_register(client):
    response = client.post('/auth/register', data={
        'username': 'newuser',
        'email': 'new@example.com',
        'password': 'password123',
        'confirm_password': 'password123'
    }, follow_redirects=True)
    
    assert response.status_code == 200
    assert b'Registration successful' in response.data


def test_login(client, app):
    # Create user first
    with app.app_context():
        from app.models import User
        from app.extensions import db
        
        user = User(username='testuser', email='test@example.com')
        user.set_password('password123')
        db.session.add(user)
        db.session.commit()
    
    response = client.post('/auth/login', data={
        'email': 'test@example.com',
        'password': 'password123'
    }, follow_redirects=True)
    
    assert response.status_code == 200
    assert b'Logged in successfully' in response.data
```

### tests/test_api.py

```python
import json


def test_get_posts(client):
    response = client.get('/api/posts')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'posts' in data
    assert 'pagination' in data


def test_create_post_unauthorized(client):
    response = client.post('/api/posts', 
        json={'title': 'Test', 'content': 'Content'},
        content_type='application/json'
    )
    # Should redirect to login or return 401
    assert response.status_code in [302, 401]


def test_create_post(auth_client):
    response = auth_client.post('/api/posts',
        json={
            'title': 'Test Post',
            'content': 'Test content'
        },
        content_type='application/json'
    )
    assert response.status_code == 201
```

```bash
# Run tests
pytest
pytest -v
pytest tests/test_auth.py
pytest -k "test_login"
pytest --cov=app --cov-report=html
```

---

## Production Deployment

### Gunicorn

```bash
# Install
pip install gunicorn

# Run
gunicorn "app:create_app()" -b 0.0.0.0:8000 -w 4

# With config
gunicorn "app:create_app()" -c gunicorn.conf.py
```

**gunicorn.conf.py**:
```python
bind = '0.0.0.0:8000'
workers = 4
worker_class = 'gthread'
threads = 2
timeout = 120
keepalive = 5
errorlog = '-'
accesslog = '-'
loglevel = 'info'
```

### Dockerfile

```dockerfile
FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV FLASK_ENV=production

RUN apt-get update && apt-get install -y \
    libpq-dev gcc && \
    rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["gunicorn", "app:create_app()", "--bind", "0.0.0.0:8000", "--workers", "4"]
```

---

## Summary

| Component | Description |
|-----------|-------------|
| `create_app()` | Application factory |
| `Blueprint` | Modular routes |
| `Flask-SQLAlchemy` | Database ORM |
| `Flask-Migrate` | Database migrations |
| `Flask-Login` | User authentication |
| `Flask-WTF` | Form handling & CSRF |
| `flask run` | Development server |
| `flask db` | Migration commands |
| `gunicorn` | Production server |
