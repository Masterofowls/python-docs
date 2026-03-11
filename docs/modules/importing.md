---
sidebar_position: 1
---

# Importing Modules

Python's module system allows you to organize and reuse code.

## Basic Import

```python
# Import entire module
import math
print(math.pi)      # 3.141592653589793
print(math.sqrt(16)) # 4.0

# Import with alias
import numpy as np
import pandas as pd

# Import specific items
from math import pi, sqrt
print(pi)           # 3.141592653589793
print(sqrt(16))     # 4.0

# Import with alias
from math import sqrt as square_root
print(square_root(16))

# Import all (not recommended)
from math import *  # Pollutes namespace
print(sin(0))
```

## Module Locations

Python searches for modules in this order:

```python
import sys
print(sys.path)
# [
#     '',                     # Current directory
#     '/usr/lib/python3.10',  # Standard library
#     '/usr/lib/python3.10/site-packages',  # Installed packages
#     ...
# ]

# Add custom path
sys.path.append('/my/custom/modules')
```

## Conditional Imports

```python
# Handle optional dependencies
try:
    import numpy as np
    HAS_NUMPY = True
except ImportError:
    HAS_NUMPY = False

# Platform-specific imports
import platform
if platform.system() == "Windows":
    import winreg
else:
    import posixpath

# Version-specific imports
import sys
if sys.version_info >= (3, 10):
    from typing import TypeAlias
else:
    from typing_extensions import TypeAlias
```

## Lazy Imports

```python
# Import when needed (faster startup)
def process_data(data):
    import pandas as pd  # Only imported when function is called
    df = pd.DataFrame(data)
    return df

# Module-level lazy import
numpy = None

def get_numpy():
    global numpy
    if numpy is None:
        import numpy as np
        numpy = np
    return numpy
```

## Import Hooks

```python
# Check what's being imported
import sys

class ImportLogger:
    def find_module(self, name, path=None):
        print(f"Importing: {name}")
        return None

sys.meta_path.append(ImportLogger())
```

## Common Module Patterns

```python
# Reimport module (for development)
import importlib
import mymodule
importlib.reload(mymodule)

# Get module path
import math
print(math.__file__)  # Path to module file

# List module contents
print(dir(math))

# Get module documentation
print(math.__doc__)

# Check if module is available
import importlib.util
spec = importlib.util.find_spec("numpy")
if spec is not None:
    print("numpy is installed")
```

## Circular Imports

```python
# Problem: module_a.py
from module_b import func_b  # Error if module_b imports from module_a

def func_a():
    return func_b()

# Solution 1: Import inside function
def func_a():
    from module_b import func_b
    return func_b()

# Solution 2: Import module, not function
import module_b

def func_a():
    return module_b.func_b()

# Solution 3: Restructure code
# Move shared code to a third module
```

## Import Best Practices

```python
# ✅ Good: Ordered imports
# 1. Standard library
import os
import sys
from datetime import datetime

# 2. Third-party packages
import numpy as np
import pandas as pd

# 3. Local modules
from myproject import utils
from myproject.models import User

# ✅ Good: Explicit imports
from math import sqrt, pi

# ❌ Bad: Star imports (hard to track origins)
from math import *

# ✅ Good: Clear aliases
import numpy as np  # Common convention

# ❌ Bad: Unclear aliases
import numpy as n
```

## Summary

| Import Style | Use Case |
|--------------|----------|
| `import module` | Access module members with prefix |
| `import module as alias` | Long module names |
| `from module import item` | Specific items only |
| `from module import *` | Interactive use only (avoid in code) |
