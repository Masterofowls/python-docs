---
sidebar_position: 3
---

# Booleans

Booleans represent truth values: `True` or `False`.

## Boolean Values

```python
# Boolean literals
is_active = True
is_deleted = False

# Type check
print(type(True))   # <class 'bool'>
print(type(False))  # <class 'bool'>

# Booleans are integers
print(True == 1)    # True
print(False == 0)   # True
print(True + True)  # 2
print(False * 10)   # 0
```

## Boolean Operators

### Logical Operators

```python
# and - True if both are True
True and True    # True
True and False   # False
False and True   # False
False and False  # False

# or - True if at least one is True
True or True     # True
True or False    # True
False or True    # True
False or False   # False

# not - Inverts the value
not True         # False
not False        # True
```

### Short-Circuit Evaluation

```python
# 'and' returns first falsy value or last value
print(0 and 1)           # 0 (first falsy)
print(1 and 2)           # 2 (last value)
print([] and "hello")    # [] (first falsy)

# 'or' returns first truthy value or last value
print(0 or 1)            # 1 (first truthy)
print(0 or "" or [])     # [] (last value)
print("hello" or "world") # "hello" (first truthy)

# Practical uses
name = user_input or "Anonymous"  # Default value
can_edit = is_admin and is_active  # Both required
```

## Comparison Operators

```python
# Equality
5 == 5      # True
5 == 6      # False
5 != 6      # True

# Comparison
5 < 10      # True
5 > 3       # True
5 <= 5      # True
5 >= 5      # True

# Chained comparisons
x = 5
1 < x < 10        # True (1 < x and x < 10)
1 < x < 3         # False
0 <= x <= 100     # True

# String comparison (lexicographic)
"apple" < "banana"   # True
"ABC" < "abc"        # True (uppercase < lowercase)
```

## Identity Operators

```python
# is - checks if same object
a = [1, 2, 3]
b = a
c = [1, 2, 3]

print(a is b)      # True (same object)
print(a is c)      # False (different objects)
print(a == c)      # True (same value)

# is not
print(a is not c)  # True

# Use 'is' for None
x = None
if x is None:
    print("x is None")

# ⚠️ Don't use 'is' for integers/strings
a = 1000
b = 1000
print(a is b)  # May be False (implementation detail)
print(a == b)  # Always True (correct way)
```

## Membership Operators

```python
# in - checks membership
print(3 in [1, 2, 3])        # True
print(4 in [1, 2, 3])        # False
print("a" in "abc")          # True
print("key" in {"key": 1})   # True (checks keys)

# not in
print(4 not in [1, 2, 3])    # True
print("x" not in "abc")      # True
```

## Truthy and Falsy Values

### Falsy Values

```python
# These evaluate to False in boolean context
bool(False)      # False
bool(None)       # False
bool(0)          # False
bool(0.0)        # False
bool(0j)         # False (complex zero)
bool("")         # False (empty string)
bool([])         # False (empty list)
bool(())         # False (empty tuple)
bool({})         # False (empty dict)
bool(set())      # False (empty set)
```

### Truthy Values

```python
# Everything else is True
bool(True)       # True
bool(1)          # True
bool(-1)         # True (non-zero)
bool(0.1)        # True (non-zero)
bool("hello")    # True (non-empty string)
bool(" ")        # True (whitespace is not empty)
bool([1, 2])     # True (non-empty list)
bool({"a": 1})   # True (non-empty dict)
```

### Using Truthiness

```python
# In conditionals
items = []
if items:
    print("List has items")
else:
    print("List is empty")

# With 'and' and 'or'
name = ""
display_name = name or "Anonymous"  # "Anonymous"

# Counting truthy values
values = [1, 0, None, "hello", "", True, False]
truthy_count = sum(bool(v) for v in values)  # 3
```

## Custom Boolean Behavior

Define `__bool__()` in your classes:

```python
class Container:
    def __init__(self, items):
        self.items = items

    def __bool__(self):
        return len(self.items) > 0

empty = Container([])
full = Container([1, 2, 3])

print(bool(empty))   # False
print(bool(full))    # True

if full:
    print("Container has items")
```

## Boolean Functions

### all() and any()

```python
# all() - True if all elements are truthy
all([True, True, True])   # True
all([True, False, True])  # False
all([1, 2, 3])            # True
all([1, 0, 3])            # False
all([])                   # True (vacuous truth)

# any() - True if any element is truthy
any([False, False, True])  # True
any([False, False, False]) # False
any([0, 0, 1])             # True
any([])                    # False

# Practical examples
numbers = [2, 4, 6, 8]
all_even = all(n % 2 == 0 for n in numbers)  # True
has_large = any(n > 5 for n in numbers)       # True
```

### isinstance() and issubclass()

```python
# isinstance() - check object type
isinstance(5, int)           # True
isinstance(5.0, float)       # True
isinstance("hi", str)        # True
isinstance([1,2], list)      # True
isinstance(5, (int, float))  # True (any of)

# issubclass() - check class inheritance
issubclass(bool, int)        # True (bool inherits from int)
issubclass(str, object)      # True
```

### callable()

```python
def my_func():
    pass

class MyClass:
    pass

print(callable(my_func))     # True
print(callable(MyClass))     # True (classes are callable)
print(callable(42))          # False
print(callable("hello"))     # False
```

## Common Boolean Patterns

### Validation

```python
def validate_user(user):
    """Check if user object is valid."""
    return (
        user is not None
        and user.name
        and user.email
        and "@" in user.email
    )
```

### Guard Clauses

```python
def process_data(data):
    if not data:
        return None

    if not isinstance(data, list):
        raise TypeError("Expected list")

    # Process data...
    return result
```

### Toggle Boolean

```python
flag = True
flag = not flag  # False
flag = not flag  # True
```

### Boolean Flags

```python
DEBUG = True
VERBOSE = False

if DEBUG:
    print("Debug mode enabled")

if DEBUG and VERBOSE:
    print("Detailed debug info")
```

### Any/All with Conditions

```python
# Check if any element passes condition
def has_negative(numbers):
    return any(n < 0 for n in numbers)

# Check if all elements pass condition
def all_positive(numbers):
    return all(n > 0 for n in numbers)

# Multiple conditions
def is_valid_password(password):
    return all([
        len(password) >= 8,
        any(c.isupper() for c in password),
        any(c.islower() for c in password),
        any(c.isdigit() for c in password),
    ])
```

## Boolean Algebra

```python
# De Morgan's Laws
# not (A and B) == (not A) or (not B)
# not (A or B) == (not A) and (not B)

A, B = True, False

assert not (A and B) == ((not A) or (not B))
assert not (A or B) == ((not A) and (not B))

# Double negation
assert not not True == True
assert not not False == False

# Truth tables
for A in [True, False]:
    for B in [True, False]:
        print(f"A={A}, B={B}: A and B = {A and B}, A or B = {A or B}")
```

## XOR (Exclusive Or)

Python doesn't have a logical XOR, but:

```python
# XOR: True if exactly one is True
def xor(a, b):
    return (a or b) and not (a and b)

# Or use bool with bitwise ^
def xor(a, b):
    return bool(a) ^ bool(b)

print(xor(True, False))   # True
print(xor(True, True))    # False
print(xor(False, False))  # False
```

## Summary

| Operator | Description | Example |
|----------|-------------|---------|
| `and` | Logical AND | `True and False → False` |
| `or` | Logical OR | `True or False → True` |
| `not` | Logical NOT | `not True → False` |
| `==` | Equal | `5 == 5 → True` |
| `!=` | Not equal | `5 != 6 → True` |
| `<`, `>` | Less/Greater than | `5 < 10 → True` |
| `<=`, `>=` | Less/Greater or equal | `5 <= 5 → True` |
| `is` | Identity | `a is None` |
| `is not` | Not identity | `a is not None` |
| `in` | Membership | `3 in [1,2,3] → True` |
| `not in` | Not membership | `4 not in [1,2,3] → True` |

| Function | Description |
|----------|-------------|
| `bool()` | Convert to boolean |
| `all()` | True if all truthy |
| `any()` | True if any truthy |
| `isinstance()` | Check type |
| `callable()` | Check if callable |
