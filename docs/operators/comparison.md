---
sidebar_position: 2
---

# Comparison Operators

Operators for comparing values. All return boolean values (`True` or `False`).

## Comparison Operators

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `==` | Equal | `5 == 5` | `True` |
| `!=` | Not equal | `5 != 3` | `True` |
| `<` | Less than | `3 < 5` | `True` |
| `>` | Greater than | `5 > 3` | `True` |
| `<=` | Less than or equal | `3 <= 3` | `True` |
| `>=` | Greater than or equal | `5 >= 5` | `True` |

## Equal `==`

Compares values for equality:

```python
# Numbers
5 == 5          # True
5 == 5.0        # True (different types, same value)
5 == 6          # False

# Strings
"hello" == "hello"  # True
"Hello" == "hello"  # False (case sensitive)

# Lists
[1, 2, 3] == [1, 2, 3]  # True
[1, 2, 3] == [3, 2, 1]  # False (order matters)

# Dictionaries
{"a": 1} == {"a": 1}    # True
{"a": 1} == {"b": 1}    # False

# None
None == None    # True
x = None
x == None       # True (but prefer 'is None')
```

## Not Equal `!=`

```python
5 != 3          # True
5 != 5          # False
"a" != "b"      # True

# Opposite of ==
x != y          # Same as: not (x == y)
```

## Less Than `<`

```python
3 < 5           # True
5 < 5           # False
5 < 3           # False

# Strings (lexicographic comparison)
"apple" < "banana"   # True
"A" < "a"            # True (uppercase < lowercase in ASCII)
"10" < "9"           # True (string comparison, not numeric!)

# Lists
[1, 2] < [1, 3]      # True (element by element)
[1, 2] < [1, 2, 3]   # True (shorter list)
```

## Greater Than `>`

```python
5 > 3           # True
3 > 5           # False
5 > 5           # False

# Strings
"banana" > "apple"  # True
"Z" > "a"           # False (uppercase < lowercase)
```

## Less Than or Equal `<=`

```python
3 <= 5          # True
5 <= 5          # True
6 <= 5          # False
```

## Greater Than or Equal `>=`

```python
5 >= 3          # True
5 >= 5          # True
3 >= 5          # False
```

## Chained Comparisons

Python allows chaining comparisons:

```python
x = 5

# Instead of: x > 0 and x < 10
0 < x < 10      # True

# Multiple chains
1 < x < 10 < 100    # True (all conditions must be true)

# Range check
0 <= x <= 100       # True

# Equality chain
a = b = c = 5
a == b == c         # True

# Mixed operators
1 <= x != 3 < 10    # True (1 <= 5 and 5 != 3 and 3 < 10)
```

## Identity Operators

`is` and `is not` compare object identity (same object in memory):

```python
# Use for None
x = None
x is None       # True ✅
x == None       # True (but 'is' preferred)

# Object identity
a = [1, 2, 3]
b = a           # Same object
c = [1, 2, 3]   # Different object, same value

a is b          # True (same object)
a is c          # False (different objects)
a == c          # True (same value)

# Small integers are cached (-5 to 256)
x = 5
y = 5
x is y          # True (same cached object)

x = 1000
y = 1000
x is y          # May be False (not cached)

# ⚠️ Don't use 'is' for value comparison
5 is 5          # May work, but don't rely on it
"hello" is "hello"  # May work, but don't rely on it
```

## Membership Operators

`in` and `not in` check membership:

```python
# In lists
3 in [1, 2, 3]          # True
4 in [1, 2, 3]          # False

# In strings
"el" in "hello"         # True
"x" in "hello"          # False

# In tuples
2 in (1, 2, 3)          # True

# In sets
2 in {1, 2, 3}          # True

# In dictionaries (checks keys)
"name" in {"name": "Alice"}  # True
"Alice" in {"name": "Alice"} # False (not a key)

# not in
4 not in [1, 2, 3]      # True
"x" not in "hello"      # True
```

## Comparing Different Types

```python
# Numbers compare by value
5 == 5.0        # True
5 == 5 + 0j     # True (complex)

# Different types generally not equal
5 == "5"        # False
[1, 2] == (1, 2)  # False

# Can't compare incompatible types with < >
# 5 < "5"       # TypeError in Python 3

# None comparisons
None == None    # True
None == 0       # False
None == ""      # False
None == []      # False
```

## Custom Comparison

Implement comparison in your classes:

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return False
        return self.x == other.x and self.y == other.y

    def __lt__(self, other):
        # Compare by distance from origin
        return (self.x**2 + self.y**2) < (other.x**2 + other.y**2)

    def __le__(self, other):
        return self == other or self < other

p1 = Point(1, 2)
p2 = Point(1, 2)
p3 = Point(3, 4)

p1 == p2    # True
p1 < p3     # True
p1 != p3    # True (auto-generated from __eq__)
```

### Using `functools.total_ordering`

```python
from functools import total_ordering

@total_ordering
class Student:
    def __init__(self, name, grade):
        self.name = name
        self.grade = grade

    def __eq__(self, other):
        return self.grade == other.grade

    def __lt__(self, other):
        return self.grade < other.grade

# Automatically adds __le__, __gt__, __ge__
s1 = Student("Alice", 85)
s2 = Student("Bob", 90)

s1 < s2     # True
s1 <= s2    # True
s1 > s2     # False
s1 >= s2    # False
```

## Common Patterns

```python
# Bounds checking
def is_valid_index(index, length):
    return 0 <= index < length

# Range validation
def is_valid_age(age):
    return 0 <= age <= 120

# Equality with tolerance (floats)
import math
math.isclose(0.1 + 0.2, 0.3)  # True

# Case-insensitive string comparison
"Hello".lower() == "hello".lower()  # True

# Deep equality (nested structures)
import json
json.dumps(dict1, sort_keys=True) == json.dumps(dict2, sort_keys=True)
```

## Summary

| Operator | Name | Example |
|----------|------|---------|
| `==` | Equal | `a == b` |
| `!=` | Not equal | `a != b` |
| `<` | Less than | `a < b` |
| `>` | Greater than | `a > b` |
| `<=` | Less or equal | `a <= b` |
| `>=` | Greater or equal | `a >= b` |
| `is` | Same object | `a is b` |
| `is not` | Different object | `a is not b` |
| `in` | Membership | `a in list` |
| `not in` | Not membership | `a not in list` |
