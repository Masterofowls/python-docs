---
sidebar_position: 3
---

# Packages

A package is a directory containing Python modules and a special `__init__.py` file.

## Package Structure

```
mypackage/
├── __init__.py
├── module1.py
├── module2.py
└── subpackage/
    ├── __init__.py
    └── module3.py
```

## Creating a Package

### Basic Package

```python
# mypackage/__init__.py
"""My package description."""

__version__ = "1.0.0"
```

```python
# mypackage/module1.py
def function1():
    return "Function 1"
```

```python
# Usage
from mypackage import module1
module1.function1()

from mypackage.module1 import function1
function1()
```

### Package with Exports

```python
# mypackage/__init__.py
"""Expose key functions at package level."""

from .module1 import function1
from .module2 import function2, SomeClass

__all__ = ["function1", "function2", "SomeClass"]
```

```python
# Now can import directly from package
from mypackage import function1, SomeClass
```

## Subpackages

```python
# mypackage/subpackage/__init__.py
from .module3 import helper_function
```

```python
# Usage
from mypackage.subpackage import helper_function
from mypackage.subpackage.module3 import other_function
```

## Namespace Packages (Python 3.3+)

Packages without `__init__.py`:

```
# Structure (no __init__.py files)
namespace_pkg/
└── module.py

another_location/
└── namespace_pkg/
    └── other_module.py
```

```python
# Both are accessible as one package
import namespace_pkg.module
import namespace_pkg.other_module
```

## Relative Imports

```python
# mypackage/subpackage/module3.py

# Import from same package
from . import sibling_module
from .sibling_module import function

# Import from parent package
from .. import module1
from ..module1 import function1

# Import from sibling subpackage
from ..other_subpackage import other_module
```

```python
# Relative import only works inside packages
# ❌ Can't use in script run directly
# ✅ Works when imported or run with -m

# Run as module
python -m mypackage.subpackage.module3
```

## `__init__.py` Patterns

### Empty `__init__.py`

```python
# mypackage/__init__.py
# Empty - package exists, import submodules explicitly
```

### Lazy Loading

```python
# mypackage/__init__.py
def __getattr__(name):
    if name == "heavy_module":
        from . import heavy_module
        return heavy_module
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
```

### Re-export Everything

```python
# mypackage/__init__.py
from .module1 import *
from .module2 import *

__all__ = module1.__all__ + module2.__all__
```

### Version Info

```python
# mypackage/__init__.py
__version__ = "1.0.0"
__author__ = "Your Name"
__all__ = ["main_function", "MainClass"]

from .core import main_function, MainClass
```

## Practical Package Example

```
myapp/
├── __init__.py
├── __main__.py      # Allows: python -m myapp
├── cli.py
├── config.py
├── core/
│   ├── __init__.py
│   ├── models.py
│   └── services.py
├── utils/
│   ├── __init__.py
│   ├── helpers.py
│   └── validators.py
└── tests/
    ├── __init__.py
    ├── test_models.py
    └── test_services.py
```

```python
# myapp/__init__.py
"""MyApp - A sample application."""

__version__ = "1.0.0"

from .core import create_app
from .config import Config

__all__ = ["create_app", "Config", "__version__"]
```

```python
# myapp/__main__.py
"""Allow running with: python -m myapp"""

from .cli import main

if __name__ == "__main__":
    main()
```

```python
# myapp/core/__init__.py
from .models import User, Product
from .services import UserService

def create_app(config=None):
    # Initialize application
    pass

__all__ = ["User", "Product", "UserService", "create_app"]
```

## Installing Local Packages

```python
# pyproject.toml
[build-system]
requires = ["setuptools>=45", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "mypackage"
version = "1.0.0"
description = "My package description"
dependencies = [
    "requests>=2.28",
]

[project.optional-dependencies]
dev = [
    "pytest>=7.0",
    "black",
]
```

```bash
# Install in development mode
pip install -e .

# Install with dev dependencies
pip install -e ".[dev]"
```

## Summary

| Component | Purpose |
|-----------|---------|
| `__init__.py` | Makes directory a package |
| `__main__.py` | Allows `python -m package` |
| `__all__` | Controls `from package import *` |
| Relative import | Import within package using `.` |
| Namespace package | Package without `__init__.py` |
| `pyproject.toml` | Package configuration |
