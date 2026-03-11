---
sidebar_position: 2
---

# Creating Modules

A module is simply a Python file containing definitions and statements.

## Basic Module

Create a file `mymodule.py`:

```python
# mymodule.py
"""My custom module with utilities."""

VERSION = "1.0.0"

def greet(name):
    """Return a greeting message."""
    return f"Hello, {name}!"

def add(a, b):
    """Add two numbers."""
    return a + b

class Calculator:
    """Simple calculator class."""

    def multiply(self, a, b):
        return a * b
```

Use the module:

```python
# main.py
import mymodule

print(mymodule.VERSION)          # "1.0.0"
print(mymodule.greet("Alice"))   # "Hello, Alice!"

from mymodule import greet, Calculator
print(greet("Bob"))

calc = Calculator()
print(calc.multiply(3, 4))
```

## Module Variables

```python
# mymodule.py

# Public variables
VERSION = "1.0.0"
DEFAULT_NAME = "World"

# "Private" variables (convention: underscore prefix)
_internal_cache = {}
_debug_mode = False

# Module docstring (first line of file)
"""
This module provides utility functions.

Example:
    import mymodule
    mymodule.greet("Alice")
"""
```

## The `__name__` Variable

```python
# mymodule.py
def main():
    print("Running as main program")

# Only runs when executed directly, not when imported
if __name__ == "__main__":
    main()
```

```bash
# Run directly
python mymodule.py  # Prints: "Running as main program"
```

```python
# Import
import mymodule  # Doesn't print anything
```

## Controlling What Gets Exported

```python
# mymodule.py

# Define what `from module import *` exports
__all__ = ["public_function", "PublicClass"]

def public_function():
    pass

def _private_function():  # Not in __all__
    pass

class PublicClass:
    pass

class _PrivateClass:  # Not in __all__
    pass
```

## Module Initialization

```python
# mymodule.py

# Code at module level runs on import
print("Module is being imported")  # Runs once on first import

# Initialize module-level resources
import logging
logger = logging.getLogger(__name__)

# Setup code
def _setup():
    logger.info("Setting up module")

_setup()
```

## Module-level Constants

```python
# config.py
"""Application configuration."""

# Environment
DEBUG = True
TESTING = False

# Database
DATABASE_URL = "postgresql://localhost/mydb"
DATABASE_POOL_SIZE = 5

# API
API_BASE_URL = "https://api.example.com"
API_TIMEOUT = 30

# Computed constants
from pathlib import Path
BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
```

## Submodules

```python
# utils/math_utils.py
def add(a, b):
    return a + b

# utils/string_utils.py
def capitalize(s):
    return s.upper()

# utils/__init__.py
from .math_utils import add
from .string_utils import capitalize

# Usage
from utils import add, capitalize
# or
import utils
utils.add(1, 2)
```

## Module Patterns

### Factory Module

```python
# database.py
_connection = None

def get_connection():
    global _connection
    if _connection is None:
        _connection = create_connection()
    return _connection

def create_connection():
    # Create database connection
    pass
```

### Registry Module

```python
# plugins.py
_plugins = {}

def register(name):
    def decorator(cls):
        _plugins[name] = cls
        return cls
    return decorator

def get_plugin(name):
    return _plugins.get(name)

# Usage:
# @register("my_plugin")
# class MyPlugin: pass
```

### Configuration Module

```python
# config.py
import os

class Config:
    DEBUG = os.getenv("DEBUG", "false").lower() == "true"
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///app.db")
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")

config = Config()
```

## Summary

| Concept | Purpose |
|---------|---------|
| Module | Single `.py` file with code |
| `__name__` | Module's name (`"__main__"` if run directly) |
| `__file__` | Path to module file |
| `__all__` | Controls `from module import *` |
| `if __name__ == "__main__"` | Code that runs only when executed directly |
| Docstring | Module documentation |
