---
sidebar_position: 3
---

# Comprehensions

Concise syntax for creating collections from iterables.

## List Comprehensions

Create lists in a single line:

```python
# Basic syntax: [expression for item in iterable]
squares = [x ** 2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# Equivalent to:
squares = []
for x in range(10):
    squares.append(x ** 2)
```

### With Condition

```python
# [expression for item in iterable if condition]
even_squares = [x ** 2 for x in range(10) if x % 2 == 0]
# [0, 4, 16, 36, 64]

# Multiple conditions
result = [x for x in range(100) if x % 2 == 0 if x % 3 == 0]
# Multiples of both 2 and 3: [0, 6, 12, 18, 24, ...]

# Same as:
result = [x for x in range(100) if x % 2 == 0 and x % 3 == 0]
```

### If-Else in Expression

```python
# [expr_if_true if condition else expr_if_false for item in iterable]
labels = ["even" if x % 2 == 0 else "odd" for x in range(5)]
# ['even', 'odd', 'even', 'odd', 'even']

abs_values = [x if x >= 0 else -x for x in [-2, -1, 0, 1, 2]]
# [2, 1, 0, 1, 2]
```

### Nested Loops

```python
# [expression for outer in iterable1 for inner in iterable2]
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [num for row in matrix for num in row]
# [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Cartesian product
pairs = [(x, y) for x in range(3) for y in range(3)]
# [(0,0), (0,1), (0,2), (1,0), (1,1), (1,2), (2,0), (2,1), (2,2)]

# With condition
pairs = [(x, y) for x in range(3) for y in range(3) if x != y]
# [(0,1), (0,2), (1,0), (1,2), (2,0), (2,1)]
```

### Nested List Comprehensions

```python
# Create 2D matrix
matrix = [[j for j in range(5)] for i in range(3)]
# [[0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]]

# Transpose matrix
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
transposed = [[row[i] for row in matrix] for i in range(3)]
# [[1, 4, 7], [2, 5, 8], [3, 6, 9]]

# Or use zip
transposed = [list(row) for row in zip(*matrix)]
```

## Dictionary Comprehensions

Create dictionaries:

```python
# Basic syntax: {key_expr: value_expr for item in iterable}
squares = {x: x ** 2 for x in range(6)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

# From two lists
keys = ["a", "b", "c"]
values = [1, 2, 3]
d = {k: v for k, v in zip(keys, values)}
# {'a': 1, 'b': 2, 'c': 3}

# With condition
even_squares = {x: x ** 2 for x in range(10) if x % 2 == 0}
# {0: 0, 2: 4, 4: 16, 6: 36, 8: 64}

# Swap keys and values
original = {"a": 1, "b": 2, "c": 3}
swapped = {v: k for k, v in original.items()}
# {1: 'a', 2: 'b', 3: 'c'}

# Filter dictionary
scores = {"Alice": 85, "Bob": 60, "Charlie": 90}
passed = {name: score for name, score in scores.items() if score >= 70}
# {'Alice': 85, 'Charlie': 90}

# Transform values
lower_keys = {k.lower(): v for k, v in scores.items()}
# {'alice': 85, 'bob': 60, 'charlie': 90}
```

## Set Comprehensions

Create sets (unique values):

```python
# Basic syntax: {expression for item in iterable}
unique_squares = {x ** 2 for x in [-2, -1, 0, 1, 2]}
# {0, 1, 4}

# With condition
vowels = {char for char in "hello world" if char in "aeiou"}
# {'e', 'o'}

# From list (removes duplicates)
numbers = [1, 2, 2, 3, 3, 3]
unique = {x for x in numbers}
# {1, 2, 3}
```

## Generator Expressions

Memory-efficient iteration (lazy evaluation):

```python
# Syntax: (expression for item in iterable)
gen = (x ** 2 for x in range(1000000))
# No list created, generates values on demand

# Use in functions that accept iterables
total = sum(x ** 2 for x in range(10))  # 285
max_val = max(x ** 2 for x in range(10))  # 81

# Convert to list when needed
squares = list(x ** 2 for x in range(10))

# Memory comparison
import sys
list_comp = [x ** 2 for x in range(10000)]
gen_exp = (x ** 2 for x in range(10000))
print(sys.getsizeof(list_comp))  # ~87624 bytes
print(sys.getsizeof(gen_exp))    # ~208 bytes
```

## Walrus Operator in Comprehensions

Python 3.8+ assignment expressions:

```python
# Filter and transform in one pass
data = ["  hello  ", "", "world", "  ", "python"]
cleaned = [stripped for s in data if (stripped := s.strip())]
# ['hello', 'world', 'python']

# Avoid duplicate computation
import math
results = [
    (n, sqrt)
    for n in range(100)
    if (sqrt := math.sqrt(n)) == int(sqrt)
]
# Perfect squares: [(0, 0.0), (1, 1.0), (4, 2.0), (9, 3.0), ...]
```

## Common Patterns

### Extract and Transform

```python
# Extract from objects
users = [{"name": "Alice", "age": 25}, {"name": "Bob", "age": 30}]
names = [user["name"] for user in users]
# ['Alice', 'Bob']

# With attribute access
class Person:
    def __init__(self, name):
        self.name = name

people = [Person("Alice"), Person("Bob")]
names = [p.name for p in people]
```

### Filtering

```python
# Filter by condition
positives = [x for x in numbers if x > 0]

# Filter None values
valid = [x for x in data if x is not None]

# Filter by type
strings_only = [x for x in mixed_list if isinstance(x, str)]
```

### String Processing

```python
# Split and clean
text = "  hello,  world,  python  "
words = [word.strip() for word in text.split(",")]
# ['hello', 'world', 'python']

# Character manipulation
upper_vowels = [c.upper() if c in "aeiou" else c for c in "hello"]
# ['h', 'E', 'l', 'l', 'O']
```

### Number Processing

```python
# Parse numbers
strings = ["1", "2", "3", "four", "5"]
numbers = [int(s) for s in strings if s.isdigit()]
# [1, 2, 3, 5]

# Math operations
celsius = [0, 10, 20, 30]
fahrenheit = [c * 9/5 + 32 for c in celsius]
# [32.0, 50.0, 68.0, 86.0]
```

### File Processing

```python
# Read and process lines
with open("data.txt") as f:
    lines = [line.strip() for line in f if line.strip()]

# Filter and transform
with open("numbers.txt") as f:
    numbers = [int(line) for line in f if line.strip().isdigit()]
```

## When NOT to Use Comprehensions

```python
# ❌ Too complex - hard to read
result = [
    transform(x)
    for x in data
    if condition1(x)
    and condition2(x)
    and condition3(x)
    for y in process(x)
    if validate(y)
]

# ✅ Use regular loop for complex logic
result = []
for x in data:
    if not (condition1(x) and condition2(x) and condition3(x)):
        continue
    for y in process(x):
        if validate(y):
            result.append(transform(x))

# ❌ Side effects in comprehension (confusing)
[print(x) for x in range(5)]  # Creates unnecessary list

# ✅ Use regular loop for side effects
for x in range(5):
    print(x)
```

## Performance Tips

```python
# Generator for large data (memory efficient)
large_sum = sum(x ** 2 for x in range(1000000))

# List comprehension for small data (faster access)
small_list = [x ** 2 for x in range(100)]

# Use set for membership testing
valid_set = {x for x in valid_items}  # O(1) lookup
if item in valid_set:
    pass

# Avoid repeated function calls
# ❌ Calls len() every iteration
[len(x) for x in data if len(x) > 5]

# ✅ Calculate once
[length for x in data if (length := len(x)) > 5]
```

## Summary

| Type | Syntax | Result |
|------|--------|--------|
| List | `[expr for x in iter]` | `list` |
| List + filter | `[expr for x in iter if cond]` | `list` |
| Dict | `{k: v for x in iter}` | `dict` |
| Set | `{expr for x in iter}` | `set` |
| Generator | `(expr for x in iter)` | `generator` |

| Pattern | Example |
|---------|---------|
| Transform | `[f(x) for x in data]` |
| Filter | `[x for x in data if cond]` |
| Transform + filter | `[f(x) for x in data if cond]` |
| Conditional | `[a if cond else b for x in data]` |
| Nested | `[x for row in matrix for x in row]` |
| 2D create | `[[f(i,j) for j in range(n)] for i in range(m)]` |
