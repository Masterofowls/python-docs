---
sidebar_position: 2
---

# Loops

Repeat code execution with `for` and `while` loops.

## for Loop

Iterate over a sequence:

```python
# Iterate over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

# Iterate over a string
for char in "Hello":
    print(char)

# Iterate over a range
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Iterate over dictionary
person = {"name": "Alice", "age": 30}
for key in person:
    print(f"{key}: {person[key]}")

# Iterate over dictionary items
for key, value in person.items():
    print(f"{key}: {value}")
```

## range() Function

Generate a sequence of numbers:

```python
# range(stop) - 0 to stop-1
range(5)            # 0, 1, 2, 3, 4

# range(start, stop) - start to stop-1
range(2, 5)         # 2, 3, 4

# range(start, stop, step)
range(0, 10, 2)     # 0, 2, 4, 6, 8
range(10, 0, -1)    # 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
range(10, 0, -2)    # 10, 8, 6, 4, 2

# Convert to list
list(range(5))      # [0, 1, 2, 3, 4]

# Common patterns
for i in range(len(items)):    # Index-based (not Pythonic)
    print(items[i])

for item in items:              # Value-based (Pythonic)
    print(item)

for i, item in enumerate(items):  # Both index and value
    print(f"{i}: {item}")
```

## while Loop

Execute while condition is true:

```python
# Basic while loop
count = 0
while count < 5:
    print(count)
    count += 1

# Input validation
while True:
    user_input = input("Enter a number: ")
    if user_input.isdigit():
        number = int(user_input)
        break
    print("Invalid input, try again")

# Condition-based loop
items = [1, 2, 3, 4, 5]
while items:
    item = items.pop()
    print(item)
```

## break Statement

Exit the loop immediately:

```python
# Break from for loop
for i in range(10):
    if i == 5:
        break
    print(i)  # 0, 1, 2, 3, 4

# Break from while loop
while True:
    command = input("Enter command: ")
    if command == "quit":
        break
    process(command)

# Break only exits innermost loop
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(f"i={i}, j={j}")
# Output: i=0,j=0  i=1,j=0  i=2,j=0
```

## continue Statement

Skip to the next iteration:

```python
# Skip specific values
for i in range(10):
    if i % 2 == 0:  # Skip even numbers
        continue
    print(i)  # 1, 3, 5, 7, 9

# Skip invalid data
data = [1, "invalid", 3, None, 5]
for item in data:
    if not isinstance(item, int):
        continue
    print(item)  # 1, 3, 5
```

## else Clause

Execute when loop completes without break:

```python
# for-else
for i in range(5):
    if i == 10:  # Never true
        break
else:
    print("Loop completed")  # This runs

# Search pattern
def find_item(items, target):
    for item in items:
        if item == target:
            print(f"Found {target}!")
            break
    else:
        print(f"{target} not found")

find_item([1, 2, 3, 4, 5], 3)  # Found 3!
find_item([1, 2, 3, 4, 5], 6)  # 6 not found

# while-else
count = 0
while count < 5:
    count += 1
else:
    print("While completed")  # Runs after while finishes
```

## pass Statement

Placeholder that does nothing:

```python
# Empty loop body
for i in range(10):
    pass  # TODO: implement later

# Empty class
class EmptyClass:
    pass

# Empty function
def placeholder():
    pass
```

## enumerate()

Get index and value:

```python
fruits = ["apple", "banana", "cherry"]

# Basic enumerate
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")
# 0: apple
# 1: banana
# 2: cherry

# Start index from 1
for i, fruit in enumerate(fruits, start=1):
    print(f"{i}: {fruit}")
# 1: apple
# 2: banana
# 3: cherry

# Convert to list of tuples
list(enumerate(fruits))  # [(0, 'apple'), (1, 'banana'), (2, 'cherry')]
```

## zip()

Iterate over multiple sequences:

```python
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]

# Pair up elements
for name, age in zip(names, ages):
    print(f"{name} is {age}")

# Multiple sequences
scores = [90, 85, 88]
for name, age, score in zip(names, ages, scores):
    print(f"{name}, {age}: {score}")

# Stops at shortest
short = [1, 2]
long = [1, 2, 3, 4]
list(zip(short, long))  # [(1, 1), (2, 2)]

# Use zip_longest for all elements
from itertools import zip_longest
list(zip_longest(short, long, fillvalue=0))
# [(1, 1), (2, 2), (0, 3), (0, 4)]

# Create dictionary from two lists
dict(zip(names, ages))  # {'Alice': 25, 'Bob': 30, 'Charlie': 35}

# Unzip
pairs = [("a", 1), ("b", 2), ("c", 3)]
letters, numbers = zip(*pairs)
# letters = ('a', 'b', 'c')
# numbers = (1, 2, 3)
```

## Nested Loops

```python
# 2D iteration
for i in range(3):
    for j in range(3):
        print(f"({i}, {j})", end=" ")
    print()  # Newline after each row

# Multiplication table
for i in range(1, 11):
    for j in range(1, 11):
        print(f"{i*j:4d}", end="")
    print()

# Break from nested loops
def find_in_matrix(matrix, target):
    for i, row in enumerate(matrix):
        for j, value in enumerate(row):
            if value == target:
                return (i, j)
    return None

# Using flag
found = False
for i in range(10):
    for j in range(10):
        if some_condition(i, j):
            found = True
            break
    if found:
        break
```

## Itertools

Advanced iteration tools:

```python
from itertools import (
    count, cycle, repeat,
    chain, islice,
    product, permutations, combinations
)

# Infinite iterators
for i in islice(count(10), 5):
    print(i)  # 10, 11, 12, 13, 14

# Cycle through values
colors = cycle(["red", "green", "blue"])
for _ in range(6):
    print(next(colors))

# Repeat
list(repeat("x", 3))  # ['x', 'x', 'x']

# Chain multiple iterables
list(chain([1, 2], [3, 4], [5]))  # [1, 2, 3, 4, 5]

# Cartesian product
list(product("AB", "12"))
# [('A', '1'), ('A', '2'), ('B', '1'), ('B', '2')]

# Permutations
list(permutations("ABC", 2))
# [('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]

# Combinations
list(combinations("ABC", 2))
# [('A', 'B'), ('A', 'C'), ('B', 'C')]
```

## Loop Patterns

### Accumulator Pattern

```python
# Sum
total = 0
for num in numbers:
    total += num

# Or just use sum()
total = sum(numbers)

# Build list
squares = []
for x in range(10):
    squares.append(x ** 2)

# Or use list comprehension
squares = [x ** 2 for x in range(10)]
```

### Search Pattern

```python
# Find first match
def find_first(items, predicate):
    for item in items:
        if predicate(item):
            return item
    return None

# Find all matches
def find_all(items, predicate):
    return [item for item in items if predicate(item)]

# Check if any match
def has_match(items, predicate):
    return any(predicate(item) for item in items)

# Check if all match
def all_match(items, predicate):
    return all(predicate(item) for item in items)
```

### Counter Pattern

```python
# Count occurrences
def count_occurrences(items):
    counts = {}
    for item in items:
        counts[item] = counts.get(item, 0) + 1
    return counts

# Or use Counter
from collections import Counter
counts = Counter(items)
```

### Filter Pattern

```python
# Filter with loop
even_numbers = []
for n in numbers:
    if n % 2 == 0:
        even_numbers.append(n)

# Filter with comprehension
even_numbers = [n for n in numbers if n % 2 == 0]

# Filter with filter()
even_numbers = list(filter(lambda n: n % 2 == 0, numbers))
```

### Transform Pattern

```python
# Transform with loop
doubled = []
for n in numbers:
    doubled.append(n * 2)

# Transform with comprehension
doubled = [n * 2 for n in numbers]

# Transform with map()
doubled = list(map(lambda n: n * 2, numbers))
```

## Common Pitfalls

```python
# ❌ Modifying list while iterating
items = [1, 2, 3, 4, 5]
for item in items:
    if item % 2 == 0:
        items.remove(item)  # Dangerous!

# ✅ Create new list or iterate over copy
items = [item for item in items if item % 2 != 0]
# or
for item in items[:]:  # Iterate over copy
    if item % 2 == 0:
        items.remove(item)

# ❌ Unused loop variable
for i in range(len(items)):
    print(items[i])

# ✅ Iterate directly
for item in items:
    print(item)
```

## Summary

| Construct | Use Case |
|-----------|----------|
| `for x in seq` | Iterate over sequence |
| `for i in range(n)` | Iterate n times |
| `while cond` | Loop while condition true |
| `break` | Exit loop immediately |
| `continue` | Skip to next iteration |
| `else` | Run if no break |
| `pass` | Placeholder |
| `enumerate()` | Get index and value |
| `zip()` | Iterate multiple sequences |
