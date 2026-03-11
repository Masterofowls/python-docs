---
sidebar_position: 1
---

# Conditionals

Control program flow based on conditions using `if`, `elif`, and `else`.

## if Statement

Execute code only if a condition is true:

```python
x = 10

if x > 0:
    print("x is positive")
```

## if-else Statement

Execute one block or another:

```python
x = -5

if x > 0:
    print("x is positive")
else:
    print("x is not positive")
```

## if-elif-else Statement

Check multiple conditions:

```python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Grade: {grade}")  # Grade: B
```

## Nested Conditionals

```python
x = 10
y = 5

if x > 0:
    if y > 0:
        print("Both positive")
    else:
        print("x positive, y not")
else:
    print("x not positive")

# Often cleaner with 'and'
if x > 0 and y > 0:
    print("Both positive")
```

## Conditional Expressions (Ternary)

Single-line conditional:

```python
# Syntax: value_if_true if condition else value_if_false

x = 10
result = "positive" if x > 0 else "non-positive"

# Equivalent to:
if x > 0:
    result = "positive"
else:
    result = "non-positive"

# Can be chained (but avoid for readability)
result = "positive" if x > 0 else "zero" if x == 0 else "negative"

# Common uses
abs_value = x if x >= 0 else -x
min_value = a if a < b else b
message = f"Found {count} item{'s' if count != 1 else ''}"
```

## Truthy and Falsy Values

Conditions don't require explicit comparison:

```python
# Falsy values: False, None, 0, 0.0, "", [], {}, set()
# Everything else is truthy

name = ""
if name:
    print(f"Hello, {name}")
else:
    print("Hello, stranger")  # This runs

items = [1, 2, 3]
if items:
    print("List has items")  # This runs

# Explicit comparison often unnecessary
# Instead of:
if len(items) > 0:
    pass
# Use:
if items:
    pass

# Instead of:
if name != "":
    pass
# Use:
if name:
    pass
```

## None Checking

```python
value = None

# Check for None specifically
if value is None:
    print("No value")

if value is not None:
    print(f"Value: {value}")

# ⚠️ Don't use == for None
if value == None:  # Works but not Pythonic
    pass

# Be careful with falsy values
value = 0  # or "" or []
if value:  # This is False!
    print("Has value")
else:
    print("No value")  # This runs (incorrect for 0)

# Better:
if value is not None:
    print(f"Value: {value}")  # Correctly prints for 0
```

## Multiple Conditions

### Using `and`

```python
age = 25
has_license = True

if age >= 18 and has_license:
    print("Can drive")
```

### Using `or`

```python
day = "Saturday"

if day == "Saturday" or day == "Sunday":
    print("Weekend!")
```

### Using `in`

```python
day = "Saturday"

# More elegant for multiple values
if day in ["Saturday", "Sunday"]:
    print("Weekend!")

# Works with strings
char = "a"
if char in "aeiou":
    print("Vowel")
```

### Combining Operators

```python
x = 5

# Range check
if 0 <= x <= 10:
    print("In range")

# Complex conditions
if (x > 0 and x < 10) or x == 20:
    print("Valid")
```

## Guard Clauses

Exit early to reduce nesting:

```python
# Without guard clauses (deeply nested)
def process_user(user):
    if user is not None:
        if user.is_active:
            if user.has_permission:
                # Do the actual work
                return user.process()
    return None

# With guard clauses (flat)
def process_user(user):
    if user is None:
        return None
    if not user.is_active:
        return None
    if not user.has_permission:
        return None

    # Do the actual work
    return user.process()
```

## Conditional Assignment Patterns

```python
# Default value with or
name = user_input or "Anonymous"

# Conditional assignment
status = "active" if user.is_verified else "pending"

# Dictionary-based dispatch (instead of many elif)
def get_day_type(day):
    day_types = {
        "Monday": "weekday",
        "Tuesday": "weekday",
        "Wednesday": "weekday",
        "Thursday": "weekday",
        "Friday": "weekday",
        "Saturday": "weekend",
        "Sunday": "weekend",
    }
    return day_types.get(day, "unknown")
```

## Match Statement (Python 3.10+)

Pattern matching for complex conditionals:

```python
def http_status(status):
    match status:
        case 200:
            return "OK"
        case 404:
            return "Not Found"
        case 500:
            return "Server Error"
        case _:
            return "Unknown"

# With patterns
def describe_point(point):
    match point:
        case (0, 0):
            return "Origin"
        case (0, y):
            return f"On Y-axis at {y}"
        case (x, 0):
            return f"On X-axis at {x}"
        case (x, y):
            return f"Point at ({x}, {y})"

# With guards
def classify_age(age):
    match age:
        case n if n < 0:
            return "Invalid"
        case n if n < 13:
            return "Child"
        case n if n < 20:
            return "Teenager"
        case n if n < 65:
            return "Adult"
        case _:
            return "Senior"

# With class matching
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def where_is(point):
    match point:
        case Point(x=0, y=0):
            return "Origin"
        case Point(x=0):
            return "On Y-axis"
        case Point(y=0):
            return "On X-axis"
        case Point():
            return "Somewhere else"
```

## Walrus Operator `:=` (Python 3.8+)

Assign and test in one expression:

```python
# Without walrus operator
line = input()
while line != "quit":
    process(line)
    line = input()

# With walrus operator
while (line := input()) != "quit":
    process(line)

# In if statements
if (n := len(data)) > 10:
    print(f"List has {n} elements, too many!")

# In list comprehensions
results = [y for x in data if (y := process(x)) is not None]
```

## Common Patterns

### Clamp Value to Range

```python
def clamp(value, min_val, max_val):
    if value < min_val:
        return min_val
    elif value > max_val:
        return max_val
    else:
        return value

# Or using min/max
def clamp(value, min_val, max_val):
    return max(min_val, min(value, max_val))
```

### Toggle Boolean

```python
flag = True
flag = not flag  # False
```

### Handle Optional Parameters

```python
def greet(name=None):
    if name is None:
        name = "World"
    print(f"Hello, {name}")

# Or with default
def greet(name="World"):
    print(f"Hello, {name}")
```

### Validate Input

```python
def validate_age(age):
    if not isinstance(age, int):
        return False, "Age must be an integer"
    if age < 0:
        return False, "Age cannot be negative"
    if age > 150:
        return False, "Age seems unrealistic"
    return True, "Valid"
```

## Summary

| Statement | Use Case |
|-----------|----------|
| `if` | Execute if condition is true |
| `elif` | Check alternative condition |
| `else` | Execute if all conditions false |
| `if x` | Check if truthy |
| `if not x` | Check if falsy |
| `if x is None` | Check for None |
| `a if cond else b` | Ternary expression |
| `match` (3.10+) | Pattern matching |
| `x := expr` (3.8+) | Assign and use |
