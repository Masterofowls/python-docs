---
sidebar_position: 2
---

# Arguments and Parameters

Python offers flexible ways to pass arguments to functions.

## Positional Arguments

Arguments passed by position:

```python
def greet(first_name, last_name):
    print(f"Hello, {first_name} {last_name}!")

greet("John", "Doe")      # "Hello, John Doe!"
greet("Doe", "John")      # "Hello, Doe John!" - order matters!
```

## Keyword Arguments

Arguments passed by name:

```python
def greet(first_name, last_name):
    print(f"Hello, {first_name} {last_name}!")

# Keyword arguments
greet(first_name="John", last_name="Doe")
greet(last_name="Doe", first_name="John")  # Order doesn't matter

# Mix positional and keyword
greet("John", last_name="Doe")             # Positional first
# greet(first_name="John", "Doe")          # SyntaxError!
```

## Default Values

Parameters with default values:

```python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")              # "Hello, Alice!"
greet("Alice", "Hi")        # "Hi, Alice!"
greet("Alice", greeting="Hey")

# Multiple defaults
def create_user(name, age=0, active=True):
    return {"name": name, "age": age, "active": active}

create_user("Alice")                    # {"name": "Alice", "age": 0, "active": True}
create_user("Bob", 25)                  # {"name": "Bob", "age": 25, "active": True}
create_user("Charlie", active=False)    # {"name": "Charlie", "age": 0, "active": False}
```

### Mutable Default Values

**Warning**: Mutable defaults are shared between calls!

```python
# ❌ WRONG: Mutable default
def add_item(item, items=[]):
    items.append(item)
    return items

add_item(1)  # [1]
add_item(2)  # [1, 2] - Unexpected!
add_item(3)  # [1, 2, 3] - Same list reused!

# ✅ CORRECT: Use None as default
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

add_item(1)  # [1]
add_item(2)  # [2] - Fresh list each time
```

## *args (Variable Positional Arguments)

Accept any number of positional arguments:

```python
def sum_all(*args):
    return sum(args)

sum_all(1, 2)           # 3
sum_all(1, 2, 3, 4, 5)  # 15
sum_all()               # 0

# args is a tuple
def print_args(*args):
    print(type(args))   # <class 'tuple'>
    for arg in args:
        print(arg)

# With regular parameters
def greet(greeting, *names):
    for name in names:
        print(f"{greeting}, {name}!")

greet("Hello", "Alice", "Bob", "Charlie")
```

## **kwargs (Variable Keyword Arguments)

Accept any number of keyword arguments:

```python
def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=30, city="NYC")
# name: Alice
# age: 30
# city: NYC

# kwargs is a dict
def process(**kwargs):
    print(type(kwargs))  # <class 'dict'>
    return kwargs.get("name", "Unknown")

# With regular parameters
def create_profile(username, **kwargs):
    profile = {"username": username}
    profile.update(kwargs)
    return profile

create_profile("alice", email="alice@example.com", age=30)
```

## Combining All Parameter Types

Order matters: positional, *args, keyword-only, **kwargs

```python
def func(a, b, *args, c, d="default", **kwargs):
    print(f"a={a}, b={b}")
    print(f"args={args}")
    print(f"c={c}, d={d}")
    print(f"kwargs={kwargs}")

func(1, 2, 3, 4, c="required", extra="value")
# a=1, b=2
# args=(3, 4)
# c=required, d=default
# kwargs={'extra': 'value'}
```

## Keyword-Only Arguments

Arguments that must be passed by keyword (after `*`):

```python
# Using bare *
def greet(name, *, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice", greeting="Hi")  # OK
# greet("Alice", "Hi")         # TypeError!

# After *args
def func(*args, keyword_only):
    pass

func(1, 2, 3, keyword_only="value")
```

## Positional-Only Arguments

Arguments that must be passed by position (before `/`):

```python
# Python 3.8+
def greet(name, /, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")           # OK
greet("Alice", "Hi")     # OK
# greet(name="Alice")    # TypeError!

# Combining with keyword-only
def func(pos_only, /, regular, *, kw_only):
    pass

func(1, 2, kw_only=3)        # OK
func(1, regular=2, kw_only=3) # OK
# func(pos_only=1, ...)      # TypeError!
```

## Argument Unpacking

Pass iterables and dicts as arguments:

```python
# Unpack list/tuple with *
def add(a, b, c):
    return a + b + c

numbers = [1, 2, 3]
add(*numbers)      # 6

coords = (10, 20, 30)
add(*coords)       # 60

# Unpack dict with **
def greet(name, greeting):
    print(f"{greeting}, {name}!")

data = {"name": "Alice", "greeting": "Hello"}
greet(**data)      # "Hello, Alice!"

# Combine unpacking
def func(a, b, c, x, y):
    return a + b + c + x + y

args = [1, 2]
kwargs = {"x": 4, "y": 5}
func(*args, 3, **kwargs)  # 15
```

## Type Hints for Arguments

```python
from typing import Optional, List, Dict, Any, Callable

def greet(name: str, times: int = 1) -> None:
    for _ in range(times):
        print(f"Hello, {name}!")

def process(items: List[int]) -> int:
    return sum(items)

def configure(settings: Dict[str, Any]) -> None:
    pass

def apply(func: Callable[[int], int], value: int) -> int:
    return func(value)

# Optional (can be None)
def find_user(user_id: int) -> Optional[str]:
    return None

# Variable arguments
def sum_all(*args: int) -> int:
    return sum(args)

def create(**kwargs: str) -> Dict[str, str]:
    return kwargs
```

## Common Patterns

### Optional Parameters

```python
def fetch_data(url, timeout=30, retries=3, headers=None):
    if headers is None:
        headers = {}
    # ...

# Builder pattern with kwargs
def create_request(method, url, **options):
    request = {"method": method, "url": url}
    if "headers" in options:
        request["headers"] = options["headers"]
    if "timeout" in options:
        request["timeout"] = options["timeout"]
    return request
```

### Pass-through Arguments

```python
def wrapper(*args, **kwargs):
    # Add behavior
    print("Before")
    result = original_function(*args, **kwargs)
    print("After")
    return result

# Extending functions
def child_func(extra_param, *args, **kwargs):
    print(f"Extra: {extra_param}")
    parent_func(*args, **kwargs)
```

### Configuration Dictionaries

```python
def configure_app(**kwargs):
    defaults = {
        "debug": False,
        "host": "localhost",
        "port": 8080,
    }
    config = {**defaults, **kwargs}
    return config

configure_app(debug=True, port=3000)
# {'debug': True, 'host': 'localhost', 'port': 3000}
```

## Summary

| Syntax | Type | Description |
|--------|------|-------------|
| `func(a, b)` | Positional | Pass by position |
| `func(a=1, b=2)` | Keyword | Pass by name |
| `def func(a=1)` | Default | Parameter with default value |
| `def func(*args)` | *args | Variable positional arguments |
| `def func(**kwargs)` | **kwargs | Variable keyword arguments |
| `def func(*, a)` | Keyword-only | Must pass by keyword |
| `def func(a, /)` | Positional-only | Must pass by position |
| `func(*list)` | Unpack | Unpack iterable as positional |
| `func(**dict)` | Unpack | Unpack dict as keyword |
