---
sidebar_position: 3
---

# Lambda Functions

Lambda functions are small, anonymous functions defined with the `lambda` keyword.

## Syntax

```python
# Basic syntax
lambda arguments: expression

# Examples
square = lambda x: x ** 2
square(5)  # 25

add = lambda a, b: a + b
add(3, 5)  # 8

greet = lambda name: f"Hello, {name}!"
greet("Alice")  # "Hello, Alice!"
```

## Lambda vs def

```python
# Equivalent functions
def add(a, b):
    return a + b

add = lambda a, b: a + b

# Key differences:
# - Lambda is an expression (can be used inline)
# - Lambda body is limited to single expression
# - Lambda cannot have statements (no if/for/while blocks)
# - Lambda cannot have docstrings or annotations
```

## Common Use Cases

### Sorting

```python
# Sort by custom key
people = [("Alice", 30), ("Bob", 25), ("Charlie", 35)]

# Sort by age
sorted(people, key=lambda x: x[1])
# [('Bob', 25), ('Alice', 30), ('Charlie', 35)]

# Sort by name
sorted(people, key=lambda x: x[0])

# Sort dictionaries
users = [
    {"name": "Alice", "age": 30},
    {"name": "Bob", "age": 25},
]
sorted(users, key=lambda u: u["age"])

# Reverse sort
sorted(people, key=lambda x: x[1], reverse=True)

# Multiple sort keys
students = [("Alice", "A", 85), ("Bob", "B", 90), ("Charlie", "A", 88)]
sorted(students, key=lambda x: (x[1], -x[2]))  # Grade asc, score desc
```

### map()

```python
# Apply function to each element
numbers = [1, 2, 3, 4, 5]

# Square each number
squares = list(map(lambda x: x ** 2, numbers))
# [1, 4, 9, 16, 25]

# Multiple iterables
a = [1, 2, 3]
b = [4, 5, 6]
sums = list(map(lambda x, y: x + y, a, b))
# [5, 7, 9]

# Alternative: list comprehension
squares = [x ** 2 for x in numbers]  # Often clearer
```

### filter()

```python
# Filter elements by condition
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Keep even numbers
evens = list(filter(lambda x: x % 2 == 0, numbers))
# [2, 4, 6, 8, 10]

# Keep positive numbers
nums = [-2, -1, 0, 1, 2]
positives = list(filter(lambda x: x > 0, nums))
# [1, 2]

# Alternative: list comprehension
evens = [x for x in numbers if x % 2 == 0]  # Often clearer
```

### reduce()

```python
from functools import reduce

numbers = [1, 2, 3, 4, 5]

# Sum all numbers
total = reduce(lambda acc, x: acc + x, numbers)
# 15

# Product of all numbers
product = reduce(lambda acc, x: acc * x, numbers)
# 120

# With initial value
total = reduce(lambda acc, x: acc + x, numbers, 10)
# 25 (starts with 10)

# Find maximum
maximum = reduce(lambda a, b: a if a > b else b, numbers)
# 5
```

### Callbacks

```python
# As event handlers
button.on_click(lambda event: print(f"Clicked at {event.x}, {event.y}"))

# As callbacks
process_async(data, on_success=lambda result: save(result))

# With GUI frameworks
button = Button(text="Click", command=lambda: print("Clicked!"))
```

### Dictionary Operations

```python
# Transform dict values
prices = {"apple": 1.0, "banana": 0.5, "orange": 0.75}
discounted = {k: v * 0.9 for k, v in prices.items()}

# Using lambda with map
discounted = dict(map(lambda item: (item[0], item[1] * 0.9), prices.items()))

# Dispatch table
operations = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b,
}

operations["+"](5, 3)  # 8
```

### Default Arguments in Lambda

```python
# Capture loop variable correctly
# ❌ Wrong: all lambdas refer to last value of i
funcs = [lambda: i for i in range(3)]
[f() for f in funcs]  # [2, 2, 2]

# ✅ Correct: capture i as default argument
funcs = [lambda i=i: i for i in range(3)]
[f() for f in funcs]  # [0, 1, 2]

# Create multipliers
multipliers = [lambda x, n=n: x * n for n in range(5)]
multipliers[3](10)  # 30
```

## Limitations

```python
# Single expression only (no statements)
# ❌ Invalid
lambda x: if x > 0: return x  # SyntaxError

# ✅ Use conditional expression
lambda x: x if x > 0 else 0

# No multiple statements
# ❌ Invalid
lambda x: y = x + 1; return y

# ✅ Use regular function
def func(x):
    y = x + 1
    return y

# No type hints (use regular function)
# ❌ Can't do
lambda x: int: x + 1

# ✅ Use regular function
def func(x: int) -> int:
    return x + 1
```

## Best Practices

```python
# ✅ Good: simple, one-liner logic
sorted(names, key=lambda name: name.lower())

# ❌ Bad: complex logic (use regular function)
process(data, key=lambda x: x.strip().lower().replace("-", " ") if x else "")

# ✅ Better
def normalize(x):
    """Normalize string for comparison."""
    if not x:
        return ""
    return x.strip().lower().replace("-", " ")

process(data, key=normalize)

# ✅ Good: inline usage where function is only used once
filter(lambda x: x > 0, numbers)

# ❌ Bad: assigning lambda to variable (use def instead)
double = lambda x: x * 2  # Discouraged

# ✅ Better
def double(x):
    return x * 2
```

## Advanced Patterns

### Currying with Lambda

```python
# Partial application
add = lambda a: lambda b: a + b
add5 = add(5)
add5(3)  # 8

# Using functools.partial (preferred)
from functools import partial

def add(a, b):
    return a + b

add5 = partial(add, 5)
add5(3)  # 8
```

### Higher-Order Functions

```python
# Function that returns function
def make_validator(predicate):
    return lambda x: predicate(x)

is_positive = make_validator(lambda x: x > 0)
is_positive(5)   # True
is_positive(-1)  # False

# Compose functions
def compose(*funcs):
    def composed(x):
        for f in reversed(funcs):
            x = f(x)
        return x
    return composed

process = compose(
    lambda x: x.strip(),
    lambda x: x.lower(),
    lambda x: x.replace(" ", "_")
)

process("  Hello World  ")  # "hello_world"
```

## Summary

| Feature | Lambda | def Function |
|---------|--------|-------------|
| Syntax | `lambda x: x + 1` | `def f(x): return x + 1` |
| Body | Single expression | Multiple statements |
| Name | Anonymous | Named |
| Docstring | No | Yes |
| Type hints | No | Yes |
| Readability | Inline use | Complex logic |

When to use lambda:
- Simple transformations in `map()`, `filter()`, `sorted()`
- Short callbacks
- Dictionary dispatch tables
- Quick inline functions

When to use regular functions:
- Complex logic
- Reusable functions
- Need documentation
- Need type hints
- Debugging (better stack traces)
