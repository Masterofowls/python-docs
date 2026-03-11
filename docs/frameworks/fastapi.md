---
sidebar_position: 2
---

# FastAPI

FastAPI is a modern, fast web framework for building APIs with Python based on standard Python type hints.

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
pip install fastapi uvicorn

# With all dependencies for production
pip install "fastapi[all]"

# With common extensions
pip install fastapi uvicorn[standard] sqlalchemy alembic python-dotenv pydantic-settings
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
fastapi>=0.110
uvicorn[standard]>=0.27
sqlalchemy>=2.0
alembic>=1.13
asyncpg>=0.29
python-dotenv>=1.0
pydantic>=2.5
pydantic-settings>=2.1
python-multipart>=0.0.6
python-jose[cryptography]>=3.3
passlib[bcrypt]>=1.7
httpx>=0.26
pytest>=8.0
pytest-asyncio>=0.23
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

# Install dependencies
pip install "fastapi[all]" sqlalchemy alembic python-dotenv

# Create main application
echo 'from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello, World!"}
' > main.py

# Run
uvicorn main:app --reload
```

### Running the Server

```bash
# Development with auto-reload
uvicorn main:app --reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# With specific module path
uvicorn app.main:app --reload

# Production
uvicorn main:app --workers 4 --host 0.0.0.0 --port 8000

# With gunicorn (multi-process)
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

---

## Project Structure

### Simple Structure

```
myproject/
├── venv/
├── main.py
├── requirements.txt
├── .env
└── .gitignore
```

### Scalable Structure (Recommended)

```
myproject/
├── venv/
├── requirements.txt
├── .env
├── .env.example
├── .gitignore
├── alembic.ini
│
├── app/
│   ├── __init__.py
│   ├── main.py                # FastAPI application entry
│   ├── config.py              # Settings and configuration
│   ├── database.py            # Database connection
│   ├── dependencies.py        # Dependency injection
│   │
│   ├── models/                # SQLAlchemy models
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── user.py
│   │   └── post.py
│   │
│   ├── schemas/               # Pydantic schemas
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── post.py
│   │
│   ├── routers/               # API routes
│   │   ├── __init__.py
│   │   ├── users.py
│   │   ├── posts.py
│   │   └── auth.py
│   │
│   ├── services/              # Business logic
│   │   ├── __init__.py
│   │   ├── user_service.py
│   │   └── auth_service.py
│   │
│   ├── core/                  # Core utilities
│   │   ├── __init__.py
│   │   ├── security.py
│   │   └── exceptions.py
│   │
│   └── utils/
│       ├── __init__.py
│       └── helpers.py
│
├── migrations/                # Alembic migrations
│   ├── versions/
│   └── env.py
│
└── tests/
    ├── __init__.py
    ├── conftest.py
    ├── test_users.py
    └── test_posts.py
```

---

## Configuration

### app/config.py

```python
from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file='.env',
        env_file_encoding='utf-8',
        case_sensitive=False,
        extra='ignore'
    )
    
    # App
    app_name: str = 'My FastAPI App'
    debug: bool = False
    api_prefix: str = '/api/v1'
    
    # Database
    database_url: str = 'sqlite:///./app.db'
    db_echo: bool = False
    
    # Security
    secret_key: str
    algorithm: str = 'HS256'
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7
    
    # CORS
    allowed_origins: list[str] = ['http://localhost:3000']
    
    @property
    def async_database_url(self) -> str:
        """Convert sync URL to async URL."""
        if self.database_url.startswith('postgresql://'):
            return self.database_url.replace('postgresql://', 'postgresql+asyncpg://')
        return self.database_url


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
```

### .env

```env
# App
DEBUG=true
SECRET_KEY=your-super-secret-key-change-in-production

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb

# For SQLite
# DATABASE_URL=sqlite:///./app.db

# CORS
ALLOWED_ORIGINS=["http://localhost:3000","http://localhost:8080"]
```

---

## FastAPI Application Entry

### app/main.py

```python
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import create_db_and_tables
from app.routers import users, posts, auth


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events."""
    # Startup
    await create_db_and_tables()
    yield
    # Shutdown (cleanup if needed)


app = FastAPI(
    title=settings.app_name,
    description='My awesome API',
    version='1.0.0',
    docs_url='/docs',
    redoc_url='/redoc',
    openapi_url='/openapi.json',
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# Include routers
app.include_router(auth.router, prefix='/api/auth', tags=['auth'])
app.include_router(users.router, prefix='/api/users', tags=['users'])
app.include_router(posts.router, prefix='/api/posts', tags=['posts'])


@app.get('/')
def root():
    return {'message': 'Welcome to the API'}


@app.get('/health')
def health_check():
    return {'status': 'healthy'}
```

---

## SQLAlchemy ORM

### Database Setup (Async)

**app/database.py**:
```python
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase

from app.config import settings


# Create async engine
engine = create_async_engine(
    settings.async_database_url,
    echo=settings.db_echo,
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10
)

# Session factory
async_session = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)


class Base(DeclarativeBase):
    """Base class for all models."""
    pass


async def create_db_and_tables():
    """Create all tables."""
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


async def get_db():
    """Dependency for getting database session."""
    async with async_session() as session:
        try:
            yield session
        finally:
            await session.close()
```

### Database Setup (Sync - Alternative)

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

from app.config import settings

engine = create_engine(settings.database_url, echo=settings.db_echo)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

### Model Definition

**app/models/base.py**:
```python
from datetime import datetime
from sqlalchemy import func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class TimestampMixin:
    """Mixin for created_at and updated_at timestamps."""
    created_at: Mapped[datetime] = mapped_column(
        default=func.now(),
        server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        default=func.now(),
        onupdate=func.now(),
        server_default=func.now()
    )
```

**app/models/user.py**:
```python
from datetime import datetime
from typing import TYPE_CHECKING, Optional
from sqlalchemy import String, Boolean, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base
from app.models.base import TimestampMixin

if TYPE_CHECKING:
    from app.models.post import Post


class User(TimestampMixin, Base):
    __tablename__ = 'users'
    
    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    
    # Profile
    full_name: Mapped[Optional[str]] = mapped_column(String(100))
    bio: Mapped[Optional[str]] = mapped_column(Text)
    avatar_url: Mapped[Optional[str]] = mapped_column(String(500))
    
    # Status
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    is_superuser: Mapped[bool] = mapped_column(Boolean, default=False)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    
    # Timestamps
    last_login: Mapped[Optional[datetime]] = mapped_column(default=None)
    
    # Relationships
    posts: Mapped[list['Post']] = relationship(
        'Post',
        back_populates='author',
        cascade='all, delete-orphan'
    )
    
    def __repr__(self) -> str:
        return f'<User {self.username}>'
```

**app/models/post.py**:
```python
from typing import TYPE_CHECKING, Optional
from sqlalchemy import String, Text, Integer, ForeignKey, Table, Column
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base
from app.models.base import TimestampMixin

if TYPE_CHECKING:
    from app.models.user import User


# Many-to-many association table
post_tags = Table(
    'post_tags',
    Base.metadata,
    Column('post_id', Integer, ForeignKey('posts.id', ondelete='CASCADE'), primary_key=True),
    Column('tag_id', Integer, ForeignKey('tags.id', ondelete='CASCADE'), primary_key=True)
)


class Tag(Base):
    __tablename__ = 'tags'
    
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True)
    
    posts: Mapped[list['Post']] = relationship(
        'Post',
        secondary=post_tags,
        back_populates='tags'
    )


class Category(Base):
    __tablename__ = 'categories'
    
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    description: Mapped[Optional[str]] = mapped_column(Text)
    
    posts: Mapped[list['Post']] = relationship('Post', back_populates='category')


class Post(TimestampMixin, Base):
    __tablename__ = 'posts'
    
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    slug: Mapped[str] = mapped_column(String(200), unique=True, index=True)
    content: Mapped[str] = mapped_column(Text)
    excerpt: Mapped[Optional[str]] = mapped_column(String(500))
    
    # Status
    is_published: Mapped[bool] = mapped_column(default=False)
    views: Mapped[int] = mapped_column(Integer, default=0)
    
    # Foreign keys
    author_id: Mapped[int] = mapped_column(ForeignKey('users.id', ondelete='CASCADE'))
    category_id: Mapped[Optional[int]] = mapped_column(ForeignKey('categories.id', ondelete='SET NULL'))
    
    # Relationships
    author: Mapped['User'] = relationship('User', back_populates='posts')
    category: Mapped[Optional['Category']] = relationship('Category', back_populates='posts')
    tags: Mapped[list['Tag']] = relationship('Tag', secondary=post_tags, back_populates='posts')
    
    def __repr__(self) -> str:
        return f'<Post {self.title}>'
```

### Column Types Reference

| SQLAlchemy Type | Python Type | Description |
|-----------------|-------------|-------------|
| `Integer` | `int` | Integer |
| `String(n)` | `str` | Variable length string |
| `Text` | `str` | Long text |
| `Float` | `float` | Floating point |
| `Numeric(p, s)` | `Decimal` | Precise decimal |
| `Boolean` | `bool` | Boolean |
| `Date` | `date` | Date only |
| `DateTime` | `datetime` | Date and time |
| `Time` | `time` | Time only |
| `LargeBinary` | `bytes` | Binary data |
| `JSON` | `dict/list` | JSON data |
| `Enum` | `Enum` | Enumeration |
| `UUID` | `UUID` | UUID type |

### QuerySet Operations (Async)

```python
from sqlalchemy import select, func, or_, and_, update, delete
from sqlalchemy.orm import selectinload, joinedload
from app.database import async_session
from app.models.user import User
from app.models.post import Post, Tag

async def get_user_by_id(user_id: int) -> User | None:
    async with async_session() as session:
        result = await session.execute(
            select(User).where(User.id == user_id)
        )
        return result.scalar_one_or_none()


async def get_users(skip: int = 0, limit: int = 100) -> list[User]:
    async with async_session() as session:
        result = await session.execute(
            select(User)
            .where(User.is_active == True)
            .offset(skip)
            .limit(limit)
            .order_by(User.created_at.desc())
        )
        return list(result.scalars().all())


async def create_user(user_data: dict) -> User:
    async with async_session() as session:
        user = User(**user_data)
        session.add(user)
        await session.commit()
        await session.refresh(user)
        return user


async def update_user(user_id: int, user_data: dict) -> User | None:
    async with async_session() as session:
        result = await session.execute(
            select(User).where(User.id == user_id)
        )
        user = result.scalar_one_or_none()
        if user:
            for key, value in user_data.items():
                setattr(user, key, value)
            await session.commit()
            await session.refresh(user)
        return user


async def delete_user(user_id: int) -> bool:
    async with async_session() as session:
        result = await session.execute(
            delete(User).where(User.id == user_id)
        )
        await session.commit()
        return result.rowcount > 0


# Complex queries
async def search_posts(
    query: str | None = None,
    category_id: int | None = None,
    tag_ids: list[int] | None = None,
    is_published: bool = True
) -> list[Post]:
    async with async_session() as session:
        stmt = select(Post).options(
            selectinload(Post.author),
            selectinload(Post.category),
            selectinload(Post.tags)
        )
        
        # Build filters
        filters = [Post.is_published == is_published]
        
        if query:
            filters.append(
                or_(
                    Post.title.ilike(f'%{query}%'),
                    Post.content.ilike(f'%{query}%')
                )
            )
        
        if category_id:
            filters.append(Post.category_id == category_id)
        
        if tag_ids:
            stmt = stmt.join(Post.tags).where(Tag.id.in_(tag_ids))
        
        stmt = stmt.where(and_(*filters)).order_by(Post.created_at.desc())
        
        result = await session.execute(stmt)
        return list(result.scalars().unique().all())


# Aggregations
async def get_post_stats() -> dict:
    async with async_session() as session:
        total = await session.execute(
            select(func.count(Post.id))
        )
        published = await session.execute(
            select(func.count(Post.id)).where(Post.is_published == True)
        )
        total_views = await session.execute(
            select(func.sum(Post.views))
        )
        
        return {
            'total': total.scalar(),
            'published': published.scalar(),
            'total_views': total_views.scalar() or 0
        }
```

---

## Alembic Migrations

### Setup

```bash
# Initialize Alembic
alembic init migrations

# Or with async template
alembic init -t async migrations
```

### Configure alembic.ini

```ini
# alembic.ini
[alembic]
script_location = migrations
prepend_sys_path = .

# Remove sqlalchemy.url - we'll set it dynamically
# sqlalchemy.url = driver://user:pass@localhost/dbname
```

### migrations/env.py (Async)

```python
import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config
from alembic import context

from app.config import settings
from app.database import Base
from app.models import user, post  # Import all models

config = context.config
config.set_main_option('sqlalchemy.url', settings.database_url)

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    url = config.get_main_option('sqlalchemy.url')
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={'paramstyle': 'named'},
    )
    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix='sqlalchemy.',
        poolclass=pool.NullPool,
    )
    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)
    await connectable.dispose()


def run_migrations_online() -> None:
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
```

### Migration Commands

```bash
# Create a new migration
alembic revision --autogenerate -m "Initial migration"
alembic revision --autogenerate -m "Add user table"
alembic revision --autogenerate -m "Add posts table"

# Apply migrations
alembic upgrade head

# Show current revision
alembic current

# Show migration history
alembic history

# Downgrade
alembic downgrade -1      # One step back
alembic downgrade base    # All the way back

# Upgrade to specific version
alembic upgrade abc123

# Show SQL without executing
alembic upgrade head --sql
```

---

## Pydantic Schemas

### app/schemas/user.py

```python
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, ConfigDict


class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


class UserUpdate(BaseModel):
    username: str | None = Field(None, min_length=3, max_length=50)
    email: EmailStr | None = None
    full_name: str | None = Field(None, max_length=100)
    bio: str | None = None


class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    full_name: str | None = None
    is_active: bool
    is_verified: bool
    created_at: datetime


class UserWithPosts(UserResponse):
    posts: list['PostResponse'] = []


# Resolve forward reference
from app.schemas.post import PostResponse
UserWithPosts.model_rebuild()
```

### app/schemas/post.py

```python
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


class PostBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    content: str
    excerpt: str | None = Field(None, max_length=500)
    category_id: int | None = None


class PostCreate(PostBase):
    tag_ids: list[int] = []


class PostUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=200)
    content: str | None = None
    excerpt: str | None = None
    is_published: bool | None = None
    category_id: int | None = None
    tag_ids: list[int] | None = None


class PostResponse(PostBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    slug: str
    is_published: bool
    views: int
    author_id: int
    created_at: datetime
    updated_at: datetime


class PostList(BaseModel):
    items: list[PostResponse]
    total: int
    page: int
    pages: int
```

### app/schemas/auth.py

```python
from pydantic import BaseModel, EmailStr


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = 'bearer'


class TokenPayload(BaseModel):
    sub: int
    exp: int


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class RefreshRequest(BaseModel):
    refresh_token: str
```

---

## API Routes

### app/routers/users.py

```python
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.user import UserCreate, UserUpdate, UserResponse
from app.services.user_service import UserService
from app.dependencies import get_current_user, get_current_superuser
from app.models.user import User

router = APIRouter()


@router.get('/', response_model=list[UserResponse])
async def list_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    service = UserService(db)
    return await service.get_users(skip=skip, limit=limit)


@router.get('/me', response_model=UserResponse)
async def get_current_user_info(
    current_user: User = Depends(get_current_user)
):
    return current_user


@router.get('/{user_id}', response_model=UserResponse)
async def get_user(
    user_id: int,
    db: AsyncSession = Depends(get_db)
):
    service = UserService(db)
    user = await service.get_user_by_id(user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='User not found'
        )
    return user


@router.post('/', response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_in: UserCreate,
    db: AsyncSession = Depends(get_db)
):
    service = UserService(db)
    
    # Check if user exists
    if await service.get_user_by_email(user_in.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail='Email already registered'
        )
    
    return await service.create_user(user_in)


@router.patch('/me', response_model=UserResponse)
async def update_current_user(
    user_in: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    service = UserService(db)
    return await service.update_user(current_user.id, user_in)


@router.delete('/{user_id}', status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(
    user_id: int,
    current_user: User = Depends(get_current_superuser),
    db: AsyncSession = Depends(get_db)
):
    service = UserService(db)
    if not await service.delete_user(user_id):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='User not found'
        )
```

### app/routers/auth.py

```python
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.schemas.auth import Token, LoginRequest, RefreshRequest
from app.schemas.user import UserCreate, UserResponse
from app.services.auth_service import AuthService
from app.services.user_service import UserService

router = APIRouter()


@router.post('/login', response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db)
):
    auth_service = AuthService(db)
    user = await auth_service.authenticate(
        email=form_data.username,
        password=form_data.password
    )
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid credentials',
            headers={'WWW-Authenticate': 'Bearer'}
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Inactive user'
        )
    
    # Update last login
    user.last_login = datetime.utcnow()
    await db.commit()
    
    return auth_service.create_tokens(user.id)


@router.post('/register', response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(
    user_in: UserCreate,
    db: AsyncSession = Depends(get_db)
):
    user_service = UserService(db)
    
    if await user_service.get_user_by_email(user_in.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail='Email already registered'
        )
    
    return await user_service.create_user(user_in)


@router.post('/refresh', response_model=Token)
async def refresh_token(
    data: RefreshRequest,
    db: AsyncSession = Depends(get_db)
):
    auth_service = AuthService(db)
    tokens = await auth_service.refresh_tokens(data.refresh_token)
    
    if not tokens:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid refresh token'
        )
    
    return tokens
```

---

## Dependencies

### app/dependencies.py

```python
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.config import settings
from app.database import get_db
from app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl='/api/auth/login')


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db)
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail='Could not validate credentials',
        headers={'WWW-Authenticate': 'Bearer'}
    )
    
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
        user_id: int = payload.get('sub')
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    
    if user is None:
        raise credentials_exception
    
    return user


async def get_current_active_user(
    current_user: User = Depends(get_current_user)
) -> User:
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Inactive user'
        )
    return current_user


async def get_current_superuser(
    current_user: User = Depends(get_current_active_user)
) -> User:
    if not current_user.is_superuser:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Superuser access required'
        )
    return current_user
```

---

## Security

### app/core/security.py

```python
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import jwt

from app.config import settings

pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


def create_access_token(subject: int, expires_delta: timedelta | None = None) -> str:
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.access_token_expire_minutes)
    
    to_encode = {'sub': subject, 'exp': expire, 'type': 'access'}
    return jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)


def create_refresh_token(subject: int) -> str:
    expire = datetime.utcnow() + timedelta(days=settings.refresh_token_expire_days)
    to_encode = {'sub': subject, 'exp': expire, 'type': 'refresh'}
    return jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)
```

---

## CLI Commands

### Custom Commands with Click

```python
# app/cli.py
import asyncio
import click
from app.database import async_session, create_db_and_tables
from app.models.user import User
from app.core.security import get_password_hash


@click.group()
def cli():
    """FastAPI application CLI."""
    pass


@cli.command()
def initdb():
    """Initialize the database."""
    asyncio.run(create_db_and_tables())
    click.echo('Database initialized.')


@cli.command()
@click.argument('username')
@click.argument('email')
@click.password_option()
def createsuperuser(username: str, email: str, password: str):
    """Create a superuser."""
    async def _create():
        async with async_session() as session:
            user = User(
                username=username,
                email=email,
                hashed_password=get_password_hash(password),
                is_superuser=True,
                is_active=True,
                is_verified=True
            )
            session.add(user)
            await session.commit()
            click.echo(f'Superuser {username} created.')
    
    asyncio.run(_create())


@cli.command()
def dbshell():
    """Open database shell."""
    import subprocess
    from app.config import settings
    
    if 'postgresql' in settings.database_url:
        subprocess.call(['psql', settings.database_url])
    elif 'sqlite' in settings.database_url:
        db_path = settings.database_url.replace('sqlite:///', '')
        subprocess.call(['sqlite3', db_path])


if __name__ == '__main__':
    cli()
```

```bash
# Run CLI commands
python -m app.cli initdb
python -m app.cli createsuperuser admin admin@example.com
python -m app.cli dbshell
```

---

## Testing

### tests/conftest.py

```python
import asyncio
import pytest
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

from app.main import app
from app.database import Base, get_db
from app.models.user import User
from app.core.security import get_password_hash

TEST_DATABASE_URL = 'sqlite+aiosqlite:///:memory:'


@pytest.fixture(scope='session')
def event_loop():
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest.fixture
async def db_session():
    engine = create_async_engine(TEST_DATABASE_URL, echo=False)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    async_session = async_sessionmaker(engine, expire_on_commit=False)
    
    async with async_session() as session:
        yield session
    
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    
    await engine.dispose()


@pytest.fixture
async def client(db_session):
    async def override_get_db():
        yield db_session
    
    app.dependency_overrides[get_db] = override_get_db
    
    async with AsyncClient(app=app, base_url='http://test') as ac:
        yield ac
    
    app.dependency_overrides.clear()


@pytest.fixture
async def test_user(db_session) -> User:
    user = User(
        username='testuser',
        email='test@example.com',
        hashed_password=get_password_hash('password123'),
        is_active=True
    )
    db_session.add(user)
    await db_session.commit()
    await db_session.refresh(user)
    return user


@pytest.fixture
async def auth_headers(client, test_user) -> dict:
    response = await client.post(
        '/api/auth/login',
        data={'username': 'test@example.com', 'password': 'password123'}
    )
    token = response.json()['access_token']
    return {'Authorization': f'Bearer {token}'}
```

### tests/test_users.py

```python
import pytest


@pytest.mark.asyncio
async def test_create_user(client):
    response = await client.post('/api/users/', json={
        'username': 'newuser',
        'email': 'new@example.com',
        'password': 'password123'
    })
    assert response.status_code == 201
    data = response.json()
    assert data['username'] == 'newuser'
    assert data['email'] == 'new@example.com'


@pytest.mark.asyncio
async def test_get_current_user(client, auth_headers):
    response = await client.get('/api/users/me', headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data['email'] == 'test@example.com'


@pytest.mark.asyncio
async def test_get_user_not_found(client, auth_headers):
    response = await client.get('/api/users/99999', headers=auth_headers)
    assert response.status_code == 404
```

```bash
# Run tests
pytest
pytest -v
pytest tests/test_users.py
pytest -k "test_create"
pytest --cov=app --cov-report=html
pytest --asyncio-mode=auto
```

---

## Production Deployment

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

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - '8000:8000'
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/mydb
      - SECRET_KEY=${SECRET_KEY}
    depends_on:
      - db
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000

  db:
    image: postgres:15-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    ports:
      - '5432:5432'

volumes:
  postgres_data:
```

---

## Summary

| Component | Description |
|-----------|-------------|
| `FastAPI()` | Application instance |
| `uvicorn` | ASGI server |
| `SQLAlchemy` | ORM (async with `asyncpg`) |
| `Alembic` | Database migrations |
| `Pydantic` | Data validation & schemas |
| `OAuth2PasswordBearer` | JWT authentication |
| `Depends()` | Dependency injection |
| `APIRouter` | Route grouping |
| `TestClient/AsyncClient` | Testing |
