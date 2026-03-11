---
sidebar_position: 3
---

# Tuples

Tuples are immutable, ordered sequences. Once created, they cannot be modified.

## Creating Tuples

```python
# Empty tuple
empty = ()
empty = tuple()

# Single element (comma required!)
single = (42,)     # Tuple
not_tuple = (42)   # Just an integer!

# Multiple elements
coords = (10, 20)
person = ("Alice", 30, "NYC")
nested = ((1, 2), (3, 4))

# Without parentheses (packing)
point = 1, 2, 3    # Same as (1, 2, 3)

# From iterable
t = tuple([1, 2, 3])
t = tuple("hello")  # ('h', 'e', 'l', 'l', 'o')
t = tuple(range(5)) # (0, 1, 2, 3, 4)
```

## Accessing Elements

```python
coords = (10, 20, 30, 40, 50)

# Indexing
coords[0]      # 10
coords[-1]     # 50

# Slicing
coords[1:3]    # (20, 30)
coords[:3]     # (10, 20, 30)
coords[::2]    # (10, 30, 50)
coords[::-1]   # (50, 40, 30, 20, 10)
```

## Tuple Unpacking

```python
# Basic unpacking
point = (10, 20)
x, y = point
print(x, y)    # 10 20

# Swap values
a, b = 1, 2
a, b = b, a    # a=2, b=1

# Extended unpacking (Python 3+)
first, *rest = (1, 2, 3, 4, 5)
print(first)   # 1
print(rest)    # [2, 3, 4, 5]

*start, last = (1, 2, 3, 4, 5)
print(start)   # [1, 2, 3, 4]
print(last)    # 5

first, *middle, last = (1, 2, 3, 4, 5)
print(middle)  # [2, 3, 4]

# Ignore values
x, _, z = (1, 2, 3)  # Ignore middle value
x, *_ = (1, 2, 3, 4) # Ignore rest

# In function parameters
def print_point(point):
    x, y = point
    print(f"({x}, {y})")

# Or directly
def print_point(point):
    print(f"({point[0]}, {point[1]})")
```

## Tuple Methods

Tuples have only two methods (they're immutable):

```python
nums = (1, 2, 3, 2, 4, 2, 5)

# count() - count occurrences
nums.count(2)      # 3

# index() - find position
nums.index(3)      # 2
nums.index(2)      # 1 (first occurrence)
nums.index(2, 2)   # 3 (start from index 2)
```

## Tuple Operations

```python
t1 = (1, 2, 3)
t2 = (4, 5, 6)

# Concatenation
t1 + t2            # (1, 2, 3, 4, 5, 6)

# Repetition
t1 * 3             # (1, 2, 3, 1, 2, 3, 1, 2, 3)

# Membership
2 in t1            # True
7 in t1            # False

# Length
len(t1)            # 3

# Min, max, sum
min(t1)            # 1
max(t1)            # 3
sum(t1)            # 6

# Comparison (lexicographic)
(1, 2) < (1, 3)    # True
(1, 2) < (2, 0)    # True
(1, 2) == (1, 2)   # True

# Convert to list (to modify)
lst = list(t1)
lst[0] = 100
t_new = tuple(lst)  # (100, 2, 3)
```

## Tuples vs Lists

```python
# Tuples are immutable
t = (1, 2, 3)
# t[0] = 10  # TypeError: 'tuple' object does not support item assignment
# t.append(4)  # AttributeError: 'tuple' object has no attribute 'append'

# But mutable elements inside tuples can change!
t = ([1, 2], [3, 4])
t[0].append(3)     # Allowed!
# t = ([1, 2, 3], [3, 4])

# Tuples are hashable (if all elements are hashable)
t = (1, 2, 3)
hash(t)            # Works - can be dict key

# Lists are not hashable
# hash([1, 2, 3])  # TypeError

# Use tuples as dict keys
points = {
    (0, 0): "origin",
    (1, 0): "right",
    (0, 1): "up",
}
```

## Named Tuples

Create tuples with named fields:

```python
from collections import namedtuple

# Define named tuple type
Point = namedtuple("Point", ["x", "y"])
Person = namedtuple("Person", "name age city")  # String also works

# Create instances
p = Point(10, 20)
person = Person("Alice", 30, "NYC")

# Access by name or index
p.x           # 10
p[0]          # 10
person.name   # "Alice"
person[0]     # "Alice"

# Unpack like regular tuple
x, y = p

# Convert to dict
p._asdict()   # {'x': 10, 'y': 20}

# Create from dict
d = {"x": 5, "y": 10}
Point(**d)    # Point(x=5, y=10)

# Replace values (returns new tuple)
p2 = p._replace(x=100)  # Point(x=100, y=20)

# Default values
Person = namedtuple("Person", "name age", defaults=[0])
Person("Alice")  # Person(name='Alice', age=0)
```

## Typing with NamedTuple

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float
    label: str = ""  # Default value

class Person(NamedTuple):
    name: str
    age: int
    email: str = ""

p = Point(1.0, 2.0, "origin")
person = Person("Alice", 30)

# Type hints are enforced by type checkers
```

## Common Use Cases

### Multiple Return Values

```python
def get_user_info():
    return "Alice", 30, "NYC"

name, age, city = get_user_info()

# Or as single tuple
info = get_user_info()
print(info[0])  # "Alice"
```

### Immutable Data

```python
# Configuration that shouldn't change
ALLOWED_HOSTS = ("localhost", "127.0.0.1", "example.com")
RGB_RED = (255, 0, 0)

# Coordinates
def distance(point1, point2):
    x1, y1 = point1
    x2, y2 = point2
    return ((x2-x1)**2 + (y2-y1)**2) ** 0.5

distance((0, 0), (3, 4))  # 5.0
```

### Dictionary Keys

```python
# Composite keys
cache = {}
cache[(x, y)] = result

# Multi-dimensional lookup
matrix = {}
matrix[(0, 0)] = 1
matrix[(0, 1)] = 2

# Record lookup
employee_data = {}
employee_data[("Engineering", "Alice")] = {"salary": 100000}
```

### Sequence Packing in Loops

```python
pairs = [(1, "a"), (2, "b"), (3, "c")]

for num, letter in pairs:
    print(f"{num}: {letter}")

# With enumerate
for i, (num, letter) in enumerate(pairs):
    print(f"{i}. {num}: {letter}")
```

### Argument Packing/Unpacking

```python
def greet(name, age, city):
    print(f"Hello {name}, {age} from {city}")

# Unpack tuple as arguments
args = ("Alice", 30, "NYC")
greet(*args)

# Pack arguments into tuple
def print_args(*args):
    for arg in args:
        print(arg)

print_args(1, 2, 3)  # args = (1, 2, 3)
```

## Summary

| Feature | Tuple | List |
|---------|-------|------|
| Mutable | No | Yes |
| Ordered | Yes | Yes |
| Duplicates | Yes | Yes |
| Hashable | Yes* | No |
| Dict key | Yes* | No |
| Methods | 2 | Many |
| Syntax | `(1, 2, 3)` | `[1, 2, 3]` |

*Only if all elements are hashable

| Operation | Syntax | Time |
|-----------|--------|------|
| Access | `t[i]` | O(1) |
| Slice | `t[i:j]` | O(j-i) |
| Length | `len(t)` | O(1) |
| Concatenate | `t1 + t2` | O(n) |
| Membership | `x in t` | O(n) |
| Count | `t.count(x)` | O(n) |
| Index | `t.index(x)` | O(n) |
