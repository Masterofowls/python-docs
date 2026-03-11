---
sidebar_position: 4
---

# Decorators

Decorators are functions that modify the behavior of other functions or classes.

## Basic Decorators

```python
# Decorator is a function that takes a function and returns a function
def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

# Using decorator
@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# Before function
# Hello!
# After function

# Equivalent to:
say_hello = my_decorator(say_hello)
```

## Preserving Function Metadata

Use `functools.wraps` to preserve original function information:

```python
from functools import wraps

def my_decorator(func):
    @wraps(func)  # Preserves __name__, __doc__, etc.
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@my_decorator
def greet(name):
    """Greet someone."""
    return f"Hello, {name}!"

print(greet.__name__)  # "greet" (not "wrapper")
print(greet.__doc__)   # "Greet someone."
```

## Decorators with Arguments

### Decorated Function Arguments

```python
from functools import wraps

def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with {args}, {kwargs}")
        result = func(*args, **kwargs)
        print(f"Returned: {result}")
        return result
    return wrapper

@log_calls
def add(a, b):
    return a + b

add(3, 5)
# Calling add with (3, 5), {}
# Returned: 8
```

### Decorator Arguments

```python
from functools import wraps

def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")
# Hello, Alice!
# Hello, Alice!
# Hello, Alice!

# Optional arguments pattern
def log(func=None, *, level="INFO"):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            print(f"[{level}] Calling {f.__name__}")
            return f(*args, **kwargs)
        return wrapper

    if func is not None:
        return decorator(func)
    return decorator

@log  # Without parens
def func1():
    pass

@log(level="DEBUG")  # With parens
def func2():
    pass
```

## Common Decorator Patterns

### Timer

```python
import time
from functools import wraps

def timer(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "Done"
```

### Caching/Memoization

```python
from functools import wraps, lru_cache

# Simple cache
def cache(func):
    cached = {}

    @wraps(func)
    def wrapper(*args):
        if args not in cached:
            cached[args] = func(*args)
        return cached[args]
    return wrapper

@cache
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

# Built-in LRU cache (better!)
@lru_cache(maxsize=128)
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

fibonacci.cache_info()   # Check cache stats
fibonacci.cache_clear()  # Clear cache
```

### Retry

```python
import time
from functools import wraps

def retry(max_attempts=3, delay=1):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    print(f"Attempt {attempt + 1} failed: {e}")
                    time.sleep(delay)
        return wrapper
    return decorator

@retry(max_attempts=3, delay=2)
def fetch_data(url):
    # May fail sometimes
    pass
```

### Authentication/Authorization

```python
from functools import wraps

def requires_auth(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        if not current_user.is_authenticated:
            raise PermissionError("Authentication required")
        return func(*args, **kwargs)
    return wrapper

def requires_role(role):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            if role not in current_user.roles:
                raise PermissionError(f"Role '{role}' required")
            return func(*args, **kwargs)
        return wrapper
    return decorator

@requires_auth
@requires_role("admin")
def delete_user(user_id):
    pass
```

### Validation

```python
from functools import wraps

def validate_args(*types):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for arg, expected_type in zip(args, types):
                if not isinstance(arg, expected_type):
                    raise TypeError(f"Expected {expected_type}, got {type(arg)}")
            return func(*args, **kwargs)
        return wrapper
    return decorator

@validate_args(int, int)
def add(a, b):
    return a + b

add(1, 2)      # OK
add("1", "2")  # TypeError
```

### Deprecation Warning

```python
import warnings
from functools import wraps

def deprecated(message=""):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            warnings.warn(
                f"{func.__name__} is deprecated. {message}",
                DeprecationWarning,
                stacklevel=2
            )
            return func(*args, **kwargs)
        return wrapper
    return decorator

@deprecated("Use new_function() instead")
def old_function():
    pass
```

## Stacking Decorators

Decorators are applied bottom-up:

```python
@decorator1
@decorator2
@decorator3
def func():
    pass

# Equivalent to:
func = decorator1(decorator2(decorator3(func)))

# Example
@timer
@log_calls
def process():
    pass
# Order: log_calls wraps process, timer wraps that
```

## Class Decorators

### Decorating Classes

```python
def singleton(cls):
    instances = {}

    @wraps(cls)
    def get_instance(*args, **kwargs):
        if cls not in instances:
            instances[cls] = cls(*args, **kwargs)
        return instances[cls]

    return get_instance

@singleton
class Database:
    def __init__(self):
        print("Connecting...")

db1 = Database()  # "Connecting..."
db2 = Database()  # No output - returns same instance
db1 is db2        # True
```

### Decorators as Classes

```python
class Timer:
    def __init__(self, func):
        wraps(func)(self)
        self.func = func

    def __call__(self, *args, **kwargs):
        import time
        start = time.perf_counter()
        result = self.func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{self.func.__name__}: {end - start:.4f}s")
        return result

@Timer
def slow_function():
    import time
    time.sleep(1)

# Decorator with arguments as class
class Repeat:
    def __init__(self, times):
        self.times = times

    def __call__(self, func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(self.times):
                result = func(*args, **kwargs)
            return result
        return wrapper

@Repeat(times=3)
def greet():
    print("Hello!")
```

## Built-in Decorators

```python
# @staticmethod - no self/cls
class MyClass:
    @staticmethod
    def utility():
        return "utility function"

# @classmethod - receives cls
class MyClass:
    count = 0

    @classmethod
    def get_count(cls):
        return cls.count

# @property - getter
class Circle:
    def __init__(self, radius):
        self._radius = radius

    @property
    def radius(self):
        return self._radius

    @radius.setter
    def radius(self, value):
        if value < 0:
            raise ValueError("Radius must be positive")
        self._radius = value

    @property
    def area(self):
        return 3.14159 * self._radius ** 2

# @abstractmethod
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

# @dataclass (Python 3.7+)
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float
```

## Summary

| Pattern | Use Case |
|---------|----------|
| Basic decorator | Wrap function with before/after logic |
| `@wraps(func)` | Preserve function metadata |
| Decorator with args | Configurable behavior |
| `@timer` | Measure execution time |
| `@lru_cache` | Memoization |
| `@retry` | Automatic retry on failure |
| `@requires_auth` | Access control |
| `@validate_args` | Input validation |
| `@deprecated` | Mark as deprecated |
| Class decorator | Modify class behavior |
| Decorator class | Stateful decorators |
