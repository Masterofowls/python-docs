---
sidebar_position: 3
---

# Variables

Variables are containers for storing data values. Python has no command for declaring a variable — a variable is created the moment you assign a value to it.

## Creating Variables

```python
# Simple variable assignment
name = "Alice"
age = 25
height = 5.9
is_student = True

# Multiple assignment
x = y = z = 0  # All variables get the same value

# Multiple variables, multiple values
a, b, c = 1, 2, 3
first, last = "John", "Doe"

# Unpacking a sequence
numbers = [1, 2, 3]
x, y, z = numbers

# Swap variables
a, b = b, a  # Python's elegant swap
```

## Variable Naming Rules

### Valid Names

```python
# ✅ Valid variable names
name = "value"
_private = "value"
__very_private = "value"
camelCase = "value"
snake_case = "value"
PascalCase = "value"
CONSTANT = "value"
name123 = "value"
_123 = "value"
```

### Invalid Names

```python
# ❌ Invalid variable names
123name = "value"    # Cannot start with number
my-name = "value"    # No hyphens
my name = "value"    # No spaces
class = "value"      # Reserved keyword
@name = "value"      # No special characters
```

## Naming Conventions (PEP 8)

```python
# Variables and functions: snake_case
user_name = "alice"
total_count = 42

# Constants: UPPER_SNAKE_CASE
MAX_SIZE = 100
DEFAULT_TIMEOUT = 30
PI = 3.14159

# Classes: PascalCase
class UserAccount:
    pass

# Private variables: leading underscore
_internal_value = "private"

# Name-mangled variables: double leading underscore
__very_private = "name-mangled"

# Dunder (double underscore): reserved for Python
__init__ = "reserved"  # Don't create these
```

## Variable Types

Python automatically determines the type:

```python
# Integer
count = 42
print(type(count))  # <class 'int'>

# Float
price = 19.99
print(type(price))  # <class 'float'>

# String
name = "Python"
print(type(name))  # <class 'str'>

# Boolean
is_valid = True
print(type(is_valid))  # <class 'bool'>

# List
items = [1, 2, 3]
print(type(items))  # <class 'list'>

# Dictionary
person = {"name": "Alice", "age": 30}
print(type(person))  # <class 'dict'>

# None (null value)
result = None
print(type(result))  # <class 'NoneType'>
```

## Type Annotations

Python 3.5+ supports type hints:

```python
# Basic type annotations
name: str = "Alice"
age: int = 25
height: float = 5.9
is_active: bool = True

# Without initial value
count: int  # Annotation only, no value yet

# Complex types
from typing import Optional, Union

# Optional (can be None)
middle_name: Optional[str] = None

# Union (multiple possible types)
value: Union[int, str] = 42
value = "forty-two"  # Also valid

# Python 3.10+ syntax
value: int | str = 42
result: str | None = None
```

## Scope

### Local Scope

```python
def my_function():
    local_var = "I'm local"  # Only accessible inside function
    print(local_var)

my_function()
# print(local_var)  # ❌ NameError: name 'local_var' is not defined
```

### Global Scope

```python
global_var = "I'm global"  # Accessible everywhere

def my_function():
    print(global_var)  # ✅ Can read global variable

my_function()
print(global_var)  # ✅ Accessible outside function too
```

### The `global` Keyword

```python
counter = 0

def increment():
    global counter  # Declare we're using the global variable
    counter += 1

increment()
print(counter)  # 1
```

### The `nonlocal` Keyword

```python
def outer():
    x = 10

    def inner():
        nonlocal x  # Refers to x in outer function
        x += 5

    inner()
    print(x)  # 15

outer()
```

### LEGB Rule

Python searches for variables in this order:

1. **L**ocal — Inside the current function
2. **E**nclosing — In any enclosing functions (nested functions)
3. **G**lobal — At the module level
4. **B**uilt-in — Python's built-in names

```python
# Built-in
print = "shadowing built-in"  # Don't do this!

# Global
x = "global"

def outer():
    # Enclosing
    x = "enclosing"

    def inner():
        # Local
        x = "local"
        print(x)  # "local"

    inner()
    print(x)  # "enclosing"

outer()
print(x)  # "global"
```

## Constants

Python doesn't have true constants, but by convention:

```python
# Constants are UPPER_CASE
MAX_CONNECTIONS = 100
DEFAULT_TIMEOUT = 30
API_BASE_URL = "https://api.example.com"
PI = 3.14159265359

# Python 3.8+ has Final for type checkers
from typing import Final

MAX_SIZE: Final = 1000
# MAX_SIZE = 2000  # Type checker will warn (but Python won't prevent it)
```

## Deleting Variables

```python
x = 10
print(x)  # 10

del x
# print(x)  # ❌ NameError: name 'x' is not defined

# Delete multiple
a, b, c = 1, 2, 3
del a, b, c
```

## Checking Variable Existence

```python
# Using 'in' with locals() or globals()
if 'my_var' in locals():
    print("Variable exists locally")

if 'my_var' in globals():
    print("Variable exists globally")

# Using try/except
try:
    print(undefined_var)
except NameError:
    print("Variable doesn't exist")

# Using dir()
if 'my_var' in dir():
    print("Variable exists")
```

## Object Identity

```python
a = [1, 2, 3]
b = a  # Same object
c = [1, 2, 3]  # Different object, same value

# Check identity
print(a is b)      # True - same object
print(a is c)      # False - different objects
print(a == c)      # True - same value

# Get memory address
print(id(a))       # Memory address of a
print(id(b))       # Same as id(a)
print(id(c))       # Different address
```

## Summary

```python
# Variable creation
name = "value"              # Basic assignment
a, b = 1, 2                 # Multiple assignment
x = y = 0                   # Same value to multiple

# Naming convention
snake_case = "variables"    # Variables and functions
UPPER_CASE = "constants"    # Constants
PascalCase = "classes"      # Classes

# Type annotations
count: int = 42             # With hint
value: str                  # Annotation only

# Scope keywords
global var_name             # Use global variable
nonlocal var_name           # Use enclosing variable

# Variable operations
del variable                # Delete variable
id(variable)                # Get memory address
type(variable)              # Get type
```
