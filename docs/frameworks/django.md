---
sidebar_position: 1
---

# Django

Django is a high-level Python web framework that enables rapid development of secure and maintainable websites.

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
pip install django

# With common packages
pip install django djangorestframework django-cors-headers python-dotenv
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
django>=5.0,<6.0
djangorestframework>=3.14
django-cors-headers>=4.3
python-dotenv>=1.0
psycopg2-binary>=2.9  # PostgreSQL
mysqlclient>=2.2      # MySQL
pillow>=10.0          # Image handling
django-debug-toolbar>=4.2
gunicorn>=21.0        # Production server
```

---

## Project Initialization

### Create New Project

```bash
# Create project
django-admin startproject myproject

# Or with current directory
django-admin startproject myproject .

# Navigate and run
cd myproject
python manage.py runserver
```

### Development Server

```bash
# Default (localhost:8000)
python manage.py runserver

# Custom port
python manage.py runserver 8080

# Accessible from network
python manage.py runserver 0.0.0.0:8000
```

---

## Project Structure

### Recommended Structure

```
myproject/
├── manage.py                  # Django CLI entry point
├── requirements.txt           # Dependencies
├── .env                       # Environment variables
├── .gitignore
├── README.md
│
├── config/                    # Project settings (renamed from myproject/)
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py           # Common settings
│   │   ├── development.py    # Dev settings
│   │   └── production.py     # Prod settings
│   ├── urls.py               # Root URL configuration
│   ├── asgi.py               # ASGI config
│   └── wsgi.py               # WSGI config
│
├── apps/                      # Django applications
│   ├── users/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── serializers.py    # DRF serializers
│   │   ├── forms.py
│   │   ├── tests/
│   │   │   ├── __init__.py
│   │   │   ├── test_models.py
│   │   │   └── test_views.py
│   │   └── migrations/
│   │
│   └── blog/
│       ├── __init__.py
│       ├── admin.py
│       ├── models.py
│       ├── views.py
│       └── ...
│
├── static/                    # Static files (CSS, JS, images)
│   ├── css/
│   ├── js/
│   └── images/
│
├── media/                     # User-uploaded files
│
└── templates/                 # HTML templates
    ├── base.html
    ├── partials/
    │   ├── _header.html
    │   └── _footer.html
    └── users/
        ├── login.html
        └── profile.html
```

### Creating Apps

```bash
# Create app in apps/ directory
cd apps
python ../manage.py startapp users
python ../manage.py startapp blog

# Or create at root level
python manage.py startapp myapp
```

---

## Settings Configuration

### Split Settings (config/settings/base.py)

```python
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent.parent

SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key-here')

INSTALLED_APPS = [
    # Django core
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Third-party
    'rest_framework',
    'corsheaders',

    # Local apps
    'apps.users',
    'apps.blog',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Static files
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

# Static files
STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Default primary key field type
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Auth settings
AUTH_USER_MODEL = 'users.User'  # Custom user model
LOGIN_URL = 'login'
LOGIN_REDIRECT_URL = 'home'
LOGOUT_REDIRECT_URL = 'home'
```

### Development Settings (config/settings/development.py)

```python
from .base import *

DEBUG = True
ALLOWED_HOSTS = ['localhost', '127.0.0.1']

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Debug toolbar
INSTALLED_APPS += ['debug_toolbar']
MIDDLEWARE += ['debug_toolbar.middleware.DebugToolbarMiddleware']
INTERNAL_IPS = ['127.0.0.1']

# CORS
CORS_ALLOW_ALL_ORIGINS = True
```

### Production Settings (config/settings/production.py)

```python
from .base import *

DEBUG = False
ALLOWED_HOSTS = os.getenv('ALLOWED_HOSTS', '').split(',')

# PostgreSQL
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('DB_NAME'),
        'USER': os.getenv('DB_USER'),
        'PASSWORD': os.getenv('DB_PASSWORD'),
        'HOST': os.getenv('DB_HOST', 'localhost'),
        'PORT': os.getenv('DB_PORT', '5432'),
    }
}

# Security
SECURE_SSL_REDIRECT = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

# Static files with whitenoise
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
```

### .env File

```env
SECRET_KEY=your-super-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_NAME=myproject
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
```

---

## Django ORM

### Model Definition

```python
# apps/blog/models.py
from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from django.urls import reverse

User = get_user_model()

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = 'categories'
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class Post(models.Model):
    class Status(models.TextChoices):
        DRAFT = 'draft', 'Draft'
        PUBLISHED = 'published', 'Published'
        ARCHIVED = 'archived', 'Archived'

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    content = models.TextField()
    excerpt = models.TextField(max_length=500, blank=True)

    # Relationships
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='posts'
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='posts'
    )
    tags = models.ManyToManyField(Tag, blank=True, related_name='posts')

    # Status and timestamps
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)

    # Metadata
    views = models.PositiveIntegerField(default=0)
    featured_image = models.ImageField(
        upload_to='posts/%Y/%m/',
        blank=True,
        null=True
    )

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['status', '-published_at']),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def get_absolute_url(self):
        return reverse('post_detail', kwargs={'slug': self.slug})

    def __str__(self):
        return self.title


class Comment(models.Model):
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='comments'
    )
    parent = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='replies'
    )
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_approved = models.BooleanField(default=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f'Comment by {self.author} on {self.post}'
```

### Field Types Reference

| Field | Description | Example |
|-------|-------------|---------|
| `CharField` | Short text | `CharField(max_length=100)` |
| `TextField` | Long text | `TextField(blank=True)` |
| `IntegerField` | Integer | `IntegerField(default=0)` |
| `FloatField` | Float | `FloatField()` |
| `DecimalField` | Decimal | `DecimalField(max_digits=10, decimal_places=2)` |
| `BooleanField` | Boolean | `BooleanField(default=False)` |
| `DateField` | Date | `DateField(auto_now_add=True)` |
| `DateTimeField` | Date/Time | `DateTimeField(auto_now=True)` |
| `EmailField` | Email | `EmailField(unique=True)` |
| `URLField` | URL | `URLField(blank=True)` |
| `SlugField` | URL slug | `SlugField(unique=True)` |
| `UUIDField` | UUID | `UUIDField(default=uuid.uuid4)` |
| `FileField` | File upload | `FileField(upload_to='files/')` |
| `ImageField` | Image upload | `ImageField(upload_to='images/')` |
| `JSONField` | JSON data | `JSONField(default=dict)` |
| `ForeignKey` | Many-to-one | `ForeignKey(Model, on_delete=CASCADE)` |
| `OneToOneField` | One-to-one | `OneToOneField(Model, on_delete=CASCADE)` |
| `ManyToManyField` | Many-to-many | `ManyToManyField(Model, blank=True)` |

### Field Options

| Option | Description |
|--------|-------------|
| `null=True` | Allow NULL in database |
| `blank=True` | Allow empty in forms |
| `default=value` | Default value |
| `unique=True` | Unique constraint |
| `choices=[(val, label)]` | Dropdown choices |
| `verbose_name='Name'` | Human-readable name |
| `help_text='...'` | Form help text |
| `db_index=True` | Create database index |
| `editable=False` | Not editable in admin |
| `validators=[...]` | Custom validators |

### QuerySet Operations

```python
from apps.blog.models import Post, Category
from django.db.models import Q, F, Count, Avg, Sum
from django.utils import timezone

# Basic CRUD
# Create
post = Post.objects.create(
    title='My Post',
    content='Content here',
    author=user
)

# Read
all_posts = Post.objects.all()
single_post = Post.objects.get(pk=1)
single_post = Post.objects.get(slug='my-post')

# Update
post.title = 'New Title'
post.save()

# OR update multiple
Post.objects.filter(status='draft').update(status='published')

# Delete
post.delete()
Post.objects.filter(status='archived').delete()

# Filtering
published = Post.objects.filter(status='published')
by_author = Post.objects.filter(author__username='john')
recent = Post.objects.filter(created_at__gte=timezone.now() - timedelta(days=7))

# Exclude
not_drafts = Post.objects.exclude(status='draft')

# Complex queries with Q objects
from django.db.models import Q

results = Post.objects.filter(
    Q(title__icontains='python') | Q(content__icontains='python'),
    status='published'
)

# NOT query
results = Post.objects.filter(~Q(status='draft'))

# Ordering
posts = Post.objects.order_by('-created_at')  # Descending
posts = Post.objects.order_by('title', '-views')  # Multiple

# Slicing (LIMIT/OFFSET)
first_10 = Post.objects.all()[:10]
page_2 = Post.objects.all()[10:20]
first = Post.objects.first()
last = Post.objects.last()

# Values and dictionaries
titles = Post.objects.values_list('title', flat=True)
data = Post.objects.values('title', 'author__username')

# Related queries
posts = Post.objects.select_related('author', 'category')  # ForeignKey
posts = Post.objects.prefetch_related('tags', 'comments')  # ManyToMany

# Aggregation
from django.db.models import Count, Avg, Sum, Max, Min

stats = Post.objects.aggregate(
    total=Count('id'),
    avg_views=Avg('views'),
    total_views=Sum('views')
)

# Annotation
categories = Category.objects.annotate(
    post_count=Count('posts')
).order_by('-post_count')

# F expressions (reference field values)
Post.objects.filter(views__gt=F('comments__count') * 10)
Post.objects.update(views=F('views') + 1)

# Distinct
unique_authors = Post.objects.values('author').distinct()

# Exists check
if Post.objects.filter(slug='my-post').exists():
    print("Post exists")

# Count
count = Post.objects.filter(status='published').count()

# Raw SQL (use sparingly)
posts = Post.objects.raw('SELECT * FROM blog_post WHERE views > %s', [100])
```

### Model Managers

```python
# Custom manager
class PublishedManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(status='published')

    def popular(self):
        return self.get_queryset().filter(views__gte=100)


class Post(models.Model):
    # ... fields ...

    objects = models.Manager()  # Default manager
    published = PublishedManager()  # Custom manager

# Usage
Post.objects.all()           # All posts
Post.published.all()         # Only published
Post.published.popular()     # Published with 100+ views
```

---

## Migrations

### Commands

```bash
# Create migrations for all apps
python manage.py makemigrations

# Create migrations for specific app
python manage.py makemigrations blog

# Apply all migrations
python manage.py migrate

# Apply specific app migrations
python manage.py migrate blog

# Show migration status
python manage.py showmigrations

# Show SQL for migration
python manage.py sqlmigrate blog 0001

# Rollback migration
python manage.py migrate blog 0001  # Go to specific migration
python manage.py migrate blog zero  # Rollback all

# Create empty migration (for data migration)
python manage.py makemigrations blog --empty --name=populate_data

# Squash migrations
python manage.py squashmigrations blog 0001 0010
```

### Data Migration Example

```python
# apps/blog/migrations/0002_populate_categories.py
from django.db import migrations

def create_categories(apps, schema_editor):
    Category = apps.get_model('blog', 'Category')
    categories = ['Technology', 'Science', 'Travel', 'Food']
    for name in categories:
        Category.objects.create(name=name)

def reverse_categories(apps, schema_editor):
    Category = apps.get_model('blog', 'Category')
    Category.objects.all().delete()

class Migration(migrations.Migration):
    dependencies = [
        ('blog', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(create_categories, reverse_categories),
    ]
```

---

## Django Commands Reference

### Project Management

```bash
# Start new project
django-admin startproject projectname

# Create new app
python manage.py startapp appname

# Run development server
python manage.py runserver
python manage.py runserver 0.0.0.0:8000

# Check for issues
python manage.py check
python manage.py check --deploy  # Production checks
```

### Database

```bash
# Migrations
python manage.py makemigrations
python manage.py migrate
python manage.py showmigrations
python manage.py sqlmigrate app_name migration_name

# Database shell
python manage.py dbshell

# Flush database (delete all data)
python manage.py flush

# Create database dump
python manage.py dumpdata > backup.json
python manage.py dumpdata blog.Post > posts.json
python manage.py dumpdata --indent 2 > backup.json

# Load data
python manage.py loaddata backup.json
```

### User Management

```bash
# Create superuser
python manage.py createsuperuser

# Change password
python manage.py changepassword username
```

### Static Files

```bash
# Collect static files for production
python manage.py collectstatic

# Find static file
python manage.py findstatic filename.css
```

### Shell & Testing

```bash
# Python shell with Django
python manage.py shell

# IPython shell (if installed)
python manage.py shell -i ipython

# Run tests
python manage.py test
python manage.py test apps.blog
python manage.py test apps.blog.tests.test_models
python manage.py test --verbosity=2
python manage.py test --parallel

# Test coverage
coverage run manage.py test
coverage report
coverage html
```

### Custom Management Commands

```python
# apps/blog/management/commands/publish_posts.py
from django.core.management.base import BaseCommand
from apps.blog.models import Post
from django.utils import timezone

class Command(BaseCommand):
    help = 'Publish all scheduled posts'

    def add_arguments(self, parser):
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help='Show what would be published without making changes'
        )

    def handle(self, *args, **options):
        posts = Post.objects.filter(
            status='draft',
            published_at__lte=timezone.now()
        )

        if options['dry_run']:
            self.stdout.write(f'Would publish {posts.count()} posts')
            return

        count = posts.update(status='published')
        self.stdout.write(
            self.style.SUCCESS(f'Published {count} posts')
        )
```

```bash
# Run custom command
python manage.py publish_posts
python manage.py publish_posts --dry-run
```

---

## Views

### Function-Based Views

```python
# apps/blog/views.py
from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse, HttpResponseNotFound
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from .models import Post
from .forms import PostForm

def post_list(request):
    posts = Post.published.all()

    # Pagination
    paginator = Paginator(posts, 10)
    page = request.GET.get('page', 1)
    posts = paginator.get_page(page)

    return render(request, 'blog/post_list.html', {'posts': posts})


def post_detail(request, slug):
    post = get_object_or_404(Post, slug=slug, status='published')

    # Increment views
    Post.objects.filter(pk=post.pk).update(views=F('views') + 1)

    return render(request, 'blog/post_detail.html', {'post': post})


@login_required
def post_create(request):
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES)
        if form.is_valid():
            post = form.save(commit=False)
            post.author = request.user
            post.save()
            form.save_m2m()  # Save many-to-many relationships
            return redirect('post_detail', slug=post.slug)
    else:
        form = PostForm()

    return render(request, 'blog/post_form.html', {'form': form})


def api_posts(request):
    posts = Post.published.values('id', 'title', 'slug', 'created_at')
    return JsonResponse({'posts': list(posts)})
```

### Class-Based Views

```python
from django.views.generic import (
    ListView, DetailView, CreateView, UpdateView, DeleteView
)
from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin
from django.urls import reverse_lazy

class PostListView(ListView):
    model = Post
    template_name = 'blog/post_list.html'
    context_object_name = 'posts'
    paginate_by = 10

    def get_queryset(self):
        return Post.published.all()


class PostDetailView(DetailView):
    model = Post
    template_name = 'blog/post_detail.html'
    context_object_name = 'post'
    slug_url_kwarg = 'slug'

    def get_queryset(self):
        return Post.published.all()


class PostCreateView(LoginRequiredMixin, CreateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'
    success_url = reverse_lazy('post_list')

    def form_valid(self, form):
        form.instance.author = self.request.user
        return super().form_valid(form)


class PostUpdateView(LoginRequiredMixin, UserPassesTestMixin, UpdateView):
    model = Post
    form_class = PostForm
    template_name = 'blog/post_form.html'

    def test_func(self):
        post = self.get_object()
        return self.request.user == post.author


class PostDeleteView(LoginRequiredMixin, UserPassesTestMixin, DeleteView):
    model = Post
    template_name = 'blog/post_confirm_delete.html'
    success_url = reverse_lazy('post_list')

    def test_func(self):
        post = self.get_object()
        return self.request.user == post.author
```

---

## URL Configuration

```python
# config/urls.py
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('apps.blog.urls')),
    path('users/', include('apps.users.urls')),
    path('api/', include('apps.api.urls')),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# apps/blog/urls.py
from django.urls import path
from . import views

app_name = 'blog'

urlpatterns = [
    path('', views.PostListView.as_view(), name='post_list'),
    path('post/new/', views.PostCreateView.as_view(), name='post_create'),
    path('post/<slug:slug>/', views.PostDetailView.as_view(), name='post_detail'),
    path('post/<slug:slug>/edit/', views.PostUpdateView.as_view(), name='post_update'),
    path('post/<slug:slug>/delete/', views.PostDeleteView.as_view(), name='post_delete'),
    path('category/<slug:slug>/', views.category_posts, name='category_posts'),
]
```

---

## Admin Configuration

```python
# apps/blog/admin.py
from django.contrib import admin
from .models import Post, Category, Tag, Comment

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ['name']


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ['name']
    search_fields = ['name']


class CommentInline(admin.TabularInline):
    model = Comment
    extra = 0
    readonly_fields = ['author', 'created_at']


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'status', 'created_at', 'views']
    list_filter = ['status', 'category', 'created_at', 'author']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    raw_id_fields = ['author']
    filter_horizontal = ['tags']
    date_hierarchy = 'created_at'
    ordering = ['-created_at']
    readonly_fields = ['views', 'created_at', 'updated_at']
    inlines = [CommentInline]

    fieldsets = (
        (None, {
            'fields': ('title', 'slug', 'content', 'excerpt')
        }),
        ('Relationships', {
            'fields': ('author', 'category', 'tags')
        }),
        ('Media', {
            'fields': ('featured_image',),
            'classes': ('collapse',)
        }),
        ('Status', {
            'fields': ('status', 'published_at')
        }),
        ('Statistics', {
            'fields': ('views', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

    def save_model(self, request, obj, form, change):
        if not change:  # If creating new
            obj.author = request.user
        super().save_model(request, obj, form, change)
```

---

## Production Deployment

### Gunicorn

```bash
# Install
pip install gunicorn

# Run
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3

# With config file
gunicorn config.wsgi:application -c gunicorn.conf.py
```

**gunicorn.conf.py**:
```python
bind = '0.0.0.0:8000'
workers = 3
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

RUN apt-get update && apt-get install -y \
    libpq-dev gcc && \
    rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --noinput

EXPOSE 8000

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
```

---

## Quick Reference Examples

### Simple Views

```python
from django.shortcuts import render, get_object_or_404
from django.http import HttpResponse, JsonResponse
from .models import Article

def home(request):
    return HttpResponse("Hello, Django!")

def article_list(request):
    articles = Article.objects.all()
    return render(request, 'myapp/article_list.html', {'articles': articles})

def article_detail(request, pk):
    article = get_object_or_404(Article, pk=pk)
    return render(request, 'myapp/article_detail.html', {'article': article})
```

### Simple CBVs

```python
from django.views.generic import ListView, DetailView, CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from .models import Article

class ArticleListView(ListView):
    model = Article
    template_name = 'myapp/article_list.html'
    context_object_name = 'articles'

class ArticleDetailView(DetailView):
    model = Article
    template_name = 'myapp/article_detail.html'

class ArticleCreateView(CreateView):
    model = Article
    fields = ['title', 'content']
    success_url = reverse_lazy('article-list')

class ArticleUpdateView(UpdateView):
    model = Article
    fields = ['title', 'content']
    success_url = reverse_lazy('article-list')

class ArticleDeleteView(DeleteView):
    model = Article
    success_url = reverse_lazy('article-list')
```

## URL Routing

```python
# myapp/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('articles/', views.ArticleListView.as_view(), name='article-list'),
    path('articles/<int:pk>/', views.ArticleDetailView.as_view(), name='article-detail'),
    path('articles/create/', views.ArticleCreateView.as_view(), name='article-create'),
]

# myproject/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('myapp.urls')),
]
```

## Templates

```html
<!-- templates/myapp/base.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Site{% endblock %}</title>
</head>
<body>
    <nav>
        <a href="{% url 'home' %}">Home</a>
        <a href="{% url 'article-list' %}">Articles</a>
    </nav>
    <main>
        {% block content %}{% endblock %}
    </main>
</body>
</html>

<!-- templates/myapp/article_list.html -->
{% extends 'myapp/base.html' %}

{% block content %}
<h1>Articles</h1>
{% for article in articles %}
    <article>
        <h2><a href="{% url 'article-detail' article.pk %}">{{ article.title }}</a></h2>
        <p>{{ article.content|truncatewords:30 }}</p>
        <small>{{ article.published|date:"F d, Y" }}</small>
    </article>
{% empty %}
    <p>No articles yet.</p>
{% endfor %}
{% endblock %}
```

## Forms

```python
# myapp/forms.py
from django import forms
from .models import Article

class ArticleForm(forms.ModelForm):
    class Meta:
        model = Article
        fields = ['title', 'content']
        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control'}),
            'content': forms.Textarea(attrs={'class': 'form-control', 'rows': 5}),
        }

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    message = forms.CharField(widget=forms.Textarea)
```

## ORM Queries

```python
from myapp.models import Article

# Create
article = Article.objects.create(title="New Post", content="Content here")

# Read
all_articles = Article.objects.all()
active = Article.objects.filter(is_active=True)
article = Article.objects.get(pk=1)
first = Article.objects.first()
latest = Article.objects.latest('published')

# Filter operations
Article.objects.filter(title__contains="Python")
Article.objects.filter(title__icontains="python")  # Case-insensitive
Article.objects.filter(published__year=2024)
Article.objects.filter(published__gte="2024-01-01")
Article.objects.exclude(is_active=False)

# Chaining
Article.objects.filter(is_active=True).order_by('-published')[:10]

# Update
Article.objects.filter(pk=1).update(title="Updated Title")
article.title = "New Title"
article.save()

# Delete
article.delete()
Article.objects.filter(is_active=False).delete()

# Aggregation
from django.db.models import Count, Avg, Sum
Article.objects.aggregate(total=Count('id'))
```

## Admin

```python
# myapp/admin.py
from django.contrib import admin
from .models import Article, Comment

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'published', 'is_active']
    list_filter = ['is_active', 'published']
    search_fields = ['title', 'content']
    date_hierarchy = 'published'

admin.site.register(Comment)
```

```bash
# Create superuser
python manage.py createsuperuser
```

## Authentication

```python
# views.py
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.mixins import LoginRequiredMixin

@login_required
def dashboard(request):
    return render(request, 'dashboard.html')

class ProtectedView(LoginRequiredMixin, ListView):
    model = Article
    login_url = '/login/'

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('home')
    return render(request, 'login.html')
```

## REST API with Django REST Framework

```bash
pip install djangorestframework
```

```python
# serializers.py
from rest_framework import serializers
from .models import Article

class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = '__all__'

# views.py
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all()
    serializer_class = ArticleSerializer

@api_view(['GET', 'POST'])
def article_api(request):
    if request.method == 'GET':
        articles = Article.objects.all()
        serializer = ArticleSerializer(articles, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        serializer = ArticleSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)
```

## Settings Configuration

```python
# settings.py
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', 'your-secret-key')
DEBUG = os.environ.get('DEBUG', 'True') == 'True'
ALLOWED_HOSTS = ['localhost', '127.0.0.1']

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'myapp',
    'rest_framework',
]

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Static files
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
```

## Summary

| Command | Description |
|---------|-------------|
| `django-admin startproject name` | Create project |
| `python manage.py startapp name` | Create app |
| `python manage.py runserver` | Start dev server |
| `python manage.py makemigrations` | Create migrations |
| `python manage.py migrate` | Apply migrations |
| `python manage.py createsuperuser` | Create admin user |
| `python manage.py shell` | Django shell |
| `python manage.py test` | Run tests |
