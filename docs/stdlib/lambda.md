---
sidebar_position: 3
---

# Lambda Functions

Lambda functions are small anonymous functions defined with the `lambda` keyword.

## Basic Syntax

```python
# Regular function
def add(x, y):
    return x + y

# Lambda equivalent
add = lambda x, y: x + y

# Usage
result = add(3, 5)  # 8
```

## Single Expression

```python
# Lambdas can only contain single expressions
square = lambda x: x ** 2
is_even = lambda x: x % 2 == 0
greet = lambda name: f"Hello, {name}!"

# No statements allowed (no if statements, loops, assignments)
# This is INVALID:
# invalid = lambda x: if x > 0: return x  # SyntaxError
```

## Multiple Arguments

```python
# No arguments
say_hello = lambda: "Hello!"

# One argument
double = lambda x: x * 2

# Multiple arguments
add = lambda x, y: x + y
multiply = lambda x, y, z: x * y * z

# Default arguments
greet = lambda name, greeting="Hello": f"{greeting}, {name}!"
greet("Alice")            # "Hello, Alice!"
greet("Bob", "Hi")        # "Hi, Bob!"

# *args and **kwargs
sum_all = lambda *args: sum(args)
sum_all(1, 2, 3, 4)       # 10

make_dict = lambda **kwargs: kwargs
make_dict(a=1, b=2)       # {'a': 1, 'b': 2}
```

## Conditional Expression

```python
# Ternary operator in lambda
max_val = lambda a, b: a if a > b else b
min_val = lambda a, b: a if a < b else b
abs_val = lambda x: x if x >= 0 else -x

# Multiple conditions
classify = lambda x: "positive" if x > 0 else "negative" if x < 0 else "zero"

# With and/or
is_valid = lambda x: x is not None and len(x) > 0
get_default = lambda x, default: x if x is not None else default
```

## Common Use Cases

### With sorted()

```python
# Sort by custom key
names = ['Charlie', 'Alice', 'Bob']
sorted(names, key=lambda x: len(x))  # ['Bob', 'Alice', 'Charlie']

# Sort tuples
points = [(1, 2), (3, 1), (2, 3)]
sorted(points, key=lambda p: p[1])   # [(3, 1), (1, 2), (2, 3)]

# Sort dictionaries
people = [
    {'name': 'Alice', 'age': 30},
    {'name': 'Bob', 'age': 25},
    {'name': 'Charlie', 'age': 35}
]
sorted(people, key=lambda p: p['age'])
# [{'name': 'Bob', 'age': 25}, {'name': 'Alice', 'age': 30}, ...]

# Multiple sort keys
sorted(people, key=lambda p: (p['age'], p['name']))
```

### With map()

```python
# Transform each element
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))  # [1, 4, 9, 16, 25]

# Convert types
strings = ['1', '2', '3']
integers = list(map(lambda x: int(x), strings))  # [1, 2, 3]

# Multiple iterables
a = [1, 2, 3]
b = [10, 20, 30]
sums = list(map(lambda x, y: x + y, a, b))  # [11, 22, 33]
```

### With filter()

```python
# Filter elements
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = list(filter(lambda x: x % 2 == 0, numbers))  # [2, 4, 6, 8, 10]

# Filter strings
words = ['hello', '', 'world', '', 'python']
non_empty = list(filter(lambda x: x, words))  # ['hello', 'world', 'python']

# Filter dictionaries
people = [
    {'name': 'Alice', 'age': 30},
    {'name': 'Bob', 'age': 17},
    {'name': 'Charlie', 'age': 25}
]
adults = list(filter(lambda p: p['age'] >= 18, people))
```

### With reduce()

```python
from functools import reduce

# Aggregate values
numbers = [1, 2, 3, 4, 5]
total = reduce(lambda a, b: a + b, numbers)      # 15
product = reduce(lambda a, b: a * b, numbers)    # 120
maximum = reduce(lambda a, b: a if a > b else b, numbers)  # 5

# With initial value
total = reduce(lambda a, b: a + b, numbers, 100)  # 115

# Flatten list
nested = [[1, 2], [3, 4], [5, 6]]
flat = reduce(lambda a, b: a + b, nested)  # [1, 2, 3, 4, 5, 6]
```

### With Dictionary Operations

```python
# Transform dictionary values
prices = {'apple': 1.0, 'banana': 0.5, 'orange': 0.75}
discounted = {k: v * 0.9 for k, v in prices.items()}

# Sort dictionary by value
sorted_prices = dict(sorted(prices.items(), key=lambda x: x[1]))

# Get key with max value
max_key = max(prices, key=lambda k: prices[k])  # 'apple'
```

### Immediately Invoked

```python
# Immediately invoked lambda (IIFE)
result = (lambda x: x ** 2)(5)  # 25

# Useful for conditional initialization
value = (lambda: expensive_computation() if condition else default)()
```

## Lambda vs Regular Functions

```python
# Use lambda when:
# - Simple, single-expression function
# - Used once (inline)
# - Passed as argument to higher-order function

# Use regular function when:
# - Multiple statements needed
# - Complex logic
# - Reused multiple times
# - Need docstring
# - Need clear stack traces

# Bad: Complex lambda
process = lambda x: (x.strip().lower().replace(' ', '_')
                     if isinstance(x, str) else str(x))

# Good: Regular function
def process(x):
    """Convert value to snake_case string."""
    if isinstance(x, str):
        return x.strip().lower().replace(' ', '_')
    return str(x)
```

## Closures with Lambda

```python
# Lambda with captured variables
def multiplier(n):
    return lambda x: x * n

double = multiplier(2)
triple = multiplier(3)
double(5)   # 10
triple(5)   # 15

# Late binding gotcha
funcs = [lambda x: x + i for i in range(3)]
funcs[0](10)  # 12, not 10! (i is 2 when called)

# Fix: capture value
funcs = [lambda x, i=i: x + i for i in range(3)]
funcs[0](10)  # 10
funcs[1](10)  # 11
funcs[2](10)  # 12
```

## Performance

```python
# Lambda has slight overhead vs named function
# For performance-critical code, use named functions

# Also consider using operator module
from operator import add, mul, itemgetter, attrgetter

# Instead of lambda
sorted(people, key=lambda p: p['age'])
# Use itemgetter
sorted(people, key=itemgetter('age'))

# Instead of lambda
sorted(objects, key=lambda o: o.name)
# Use attrgetter
sorted(objects, key=attrgetter('name'))
```

## Summary

| Use Case | Lambda Example |
|----------|----------------|
| Simple transform | `lambda x: x * 2` |
| Conditional | `lambda x: 'yes' if x else 'no'` |
| Key function | `sorted(items, key=lambda x: x.attr)` |
| Filter | `filter(lambda x: x > 0, nums)` |
| Map | `map(lambda x: x ** 2, nums)` |
| Reduce | `reduce(lambda a, b: a + b, nums)` |
| Default value | `lambda x=None: x or default` |
| Multiple args | `lambda x, y, z: x + y + z` |
