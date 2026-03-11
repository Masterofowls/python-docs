---
sidebar_position: 3
---

# Logical Operators

Operators for combining boolean expressions.

## Logical Operators

| Operator | Description | Example |
|----------|-------------|---------|
| `and` | True if both are true | `x and y` |
| `or` | True if at least one is true | `x or y` |
| `not` | Inverts the boolean value | `not x` |

## `and` Operator

Returns `True` if both operands are true:

```python
True and True    # True
True and False   # False
False and True   # False
False and False  # False

# With expressions
x = 5
x > 0 and x < 10    # True
x > 0 and x > 10    # False

# Multiple conditions
x > 0 and x < 10 and x != 5    # False
```

### Short-Circuit Evaluation

`and` stops evaluating as soon as it finds a false value:

```python
# Second expression not evaluated if first is False
False and some_expensive_function()  # Returns False, function not called

# Practical use: guard conditions
if user and user.is_active:
    # Safe - user.is_active only checked if user exists
    pass

# Returns first falsy value, or last value if all truthy
0 and 1            # 0 (first falsy)
1 and 2            # 2 (last value, both truthy)
1 and 2 and 3      # 3
1 and 0 and 3      # 0 (first falsy)
```

## `or` Operator

Returns `True` if at least one operand is true:

```python
True or True     # True
True or False    # True
False or True    # True
False or False   # False

# With expressions
x = 5
x < 0 or x > 3    # True
x < 0 or x > 10   # False

# Multiple conditions
x == 1 or x == 3 or x == 5    # True
```

### Short-Circuit Evaluation

`or` stops evaluating as soon as it finds a true value:

```python
# Second expression not evaluated if first is True
True or some_expensive_function()  # Returns True, function not called

# Returns first truthy value, or last value if all falsy
1 or 0            # 1 (first truthy)
0 or 2            # 2 (first truthy)
0 or "" or []     # [] (last value, all falsy)
"hello" or "world"  # "hello"
```

### Default Values Pattern

```python
# Provide default for falsy values
name = user_input or "Anonymous"
port = config_port or 8080
items = get_items() or []

# ⚠️ Be careful with valid falsy values
count = user_count or 10  # Problem if user_count is 0!

# Better: use 'if' or 'is None'
count = user_count if user_count is not None else 10
```

## `not` Operator

Inverts the boolean value:

```python
not True         # False
not False        # True

# With expressions
x = 5
not x > 10       # True (x > 10 is False)
not x == 5       # False

# With values (converts to bool first)
not 0            # True (0 is falsy)
not 1            # False (1 is truthy)
not ""           # True (empty string is falsy)
not "hello"      # False
not []           # True (empty list is falsy)
not None         # True (None is falsy)
```

### Double Negation

```python
not not True     # True
not not False    # False

# Convert to boolean
not not 0        # False
not not 1        # True
not not ""       # False

# Better way to convert to boolean
bool(0)          # False
bool(1)          # True
```

## Operator Precedence

From highest to lowest:

1. `not`
2. `and`
3. `or`

```python
# Without parentheses
True or False and False    # True (and evaluated first)
# Same as: True or (False and False)

not True or False          # False
# Same as: (not True) or False

not True and False         # False
# Same as: (not True) and False

# Use parentheses for clarity
(True or False) and False  # False
not (True or False)        # False
```

## Combining with Comparisons

```python
x = 5

# Range check
x >= 0 and x <= 10    # True
0 <= x <= 10          # True (chained, more Pythonic)

# Multiple discrete values
x == 1 or x == 3 or x == 5    # True
x in [1, 3, 5]                 # True (more Pythonic)

# Exclusive or (XOR) - exactly one true
a = True
b = False
(a or b) and not (a and b)    # True (XOR)
a != b                         # True (simpler XOR for booleans)
```

## De Morgan's Laws

```python
# not (A and B) == (not A) or (not B)
# not (A or B) == (not A) and (not B)

A, B = True, False

# These are equivalent:
not (A and B)              # True
(not A) or (not B)         # True

# These are equivalent:
not (A or B)               # False
(not A) and (not B)        # False

# Practical use: negating complex conditions
# Instead of:
not (user.is_admin and user.is_active)
# Same as:
not user.is_admin or not user.is_active
```

## Truthy and Falsy Values

Logical operators work with any values, not just booleans:

```python
# Falsy values
bool(False)      # False
bool(None)       # False
bool(0)          # False
bool(0.0)        # False
bool("")         # False
bool([])         # False
bool({})         # False
bool(set())      # False

# Everything else is truthy
bool(True)       # True
bool(1)          # True
bool(-1)         # True
bool("hello")    # True
bool([1, 2, 3])  # True
bool({"a": 1})   # True
```

## Common Patterns

### Guard Clauses

```python
def process(data):
    if not data:
        return None
    # Process data...
```

### Validation

```python
def is_valid_user(user):
    return (
        user is not None
        and user.name
        and user.email
        and "@" in user.email
    )
```

### Conditional Assignment

```python
# Ternary with logical operators
result = value if condition else default

# Default value
name = get_name() or "Unknown"

# Conditional execution
debug and print("Debug message")
```

### All/Any Conditions

```python
conditions = [True, False, True, True]

# Check if all are true
all(conditions)    # False

# Check if any is true
any(conditions)    # True

# With generator expressions
numbers = [2, 4, 6, 8]
all(n % 2 == 0 for n in numbers)  # True (all even)
any(n > 5 for n in numbers)       # True (some > 5)
```

### Password Validation Example

```python
def is_strong_password(password):
    return (
        len(password) >= 8
        and any(c.isupper() for c in password)
        and any(c.islower() for c in password)
        and any(c.isdigit() for c in password)
        and any(c in "!@#$%^&*" for c in password)
    )

is_strong_password("Passw0rd!")  # True
is_strong_password("password")   # False
```

## Bitwise vs Logical

Don't confuse bitwise operators with logical operators:

```python
# Logical (work with truthiness)
True and False    # False
True or False     # True
not True          # False

# Bitwise (work with individual bits)
True & False      # False (0)
True | False      # True (1)
~True             # -2 (bit inversion)

# They give different results with integers!
5 and 3           # 3 (last truthy value)
5 & 3             # 1 (bitwise: 101 & 011 = 001)

5 or 3            # 5 (first truthy value)
5 | 3             # 7 (bitwise: 101 | 011 = 111)
```

## Summary

| Operator | Returns True When | Short-Circuits On |
|----------|-------------------|-------------------|
| `and` | Both operands true | First falsy value |
| `or` | At least one true | First truthy value |
| `not` | Operand is false | N/A |

| Concept | Example |
|---------|---------|
| Default value | `x = value or default` |
| Guard condition | `if user and user.active:` |
| All true | `all(conditions)` |
| Any true | `any(conditions)` |
| XOR | `a != b` |
| De Morgan | `not (a and b) == (not a) or (not b)` |
