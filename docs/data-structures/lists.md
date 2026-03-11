---
sidebar_position: 1
---

# Lists

Lists are ordered, mutable collections that can contain items of any type.

## Creating Lists

```python
# Empty list
empty = []
empty = list()

# List with items
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True, None]
nested = [[1, 2], [3, 4], [5, 6]]

# From other iterables
chars = list("hello")           # ['h', 'e', 'l', 'l', 'o']
nums = list(range(5))           # [0, 1, 2, 3, 4]
items = list((1, 2, 3))         # [1, 2, 3] from tuple

# List comprehension
squares = [x**2 for x in range(5)]  # [0, 1, 4, 9, 16]

# Repeat elements
zeros = [0] * 5                 # [0, 0, 0, 0, 0]
```

## Accessing Elements

```python
fruits = ["apple", "banana", "cherry", "date", "elderberry"]

# Indexing (0-based)
fruits[0]     # "apple"
fruits[1]     # "banana"
fruits[-1]    # "elderberry" (last)
fruits[-2]    # "date" (second to last)

# Slicing [start:stop:step]
fruits[1:4]   # ["banana", "cherry", "date"]
fruits[:3]    # ["apple", "banana", "cherry"]
fruits[2:]    # ["cherry", "date", "elderberry"]
fruits[::2]   # ["apple", "cherry", "elderberry"]
fruits[::-1]  # Reversed list

# Slicing creates a copy
copy = fruits[:]
```

## Modifying Lists

```python
nums = [1, 2, 3, 4, 5]

# Change element
nums[0] = 10          # [10, 2, 3, 4, 5]

# Change slice
nums[1:3] = [20, 30]  # [10, 20, 30, 4, 5]

# Insert via slice
nums[2:2] = [25, 26]  # [10, 20, 25, 26, 30, 4, 5]

# Delete via slice
nums[2:4] = []        # [10, 20, 30, 4, 5]
```

## List Methods

### Adding Elements

```python
nums = [1, 2, 3]

# append() - add to end
nums.append(4)        # [1, 2, 3, 4]

# insert() - add at index
nums.insert(0, 0)     # [0, 1, 2, 3, 4]
nums.insert(2, 1.5)   # [0, 1, 1.5, 2, 3, 4]

# extend() - add multiple items
nums.extend([5, 6])   # [0, 1, 1.5, 2, 3, 4, 5, 6]

# += operator (same as extend)
nums += [7, 8]        # [..., 5, 6, 7, 8]

# Concatenation (creates new list)
new_list = nums + [9, 10]
```

### Removing Elements

```python
nums = [1, 2, 3, 2, 4, 2, 5]

# remove() - remove first occurrence
nums.remove(2)        # [1, 3, 2, 4, 2, 5]

# pop() - remove and return by index
last = nums.pop()     # returns 5, nums = [1, 3, 2, 4, 2]
first = nums.pop(0)   # returns 1, nums = [3, 2, 4, 2]

# del - delete by index or slice
del nums[0]           # [2, 4, 2]
del nums[1:]          # [2]

# clear() - remove all
nums.clear()          # []
```

### Finding Elements

```python
fruits = ["apple", "banana", "cherry", "banana"]

# index() - find position
fruits.index("banana")      # 1 (first occurrence)
fruits.index("banana", 2)   # 3 (start searching from index 2)
# fruits.index("mango")     # ValueError if not found

# count() - count occurrences
fruits.count("banana")      # 2
fruits.count("mango")       # 0

# in operator
"apple" in fruits           # True
"mango" in fruits           # False
```

### Ordering

```python
nums = [3, 1, 4, 1, 5, 9, 2, 6]

# sort() - in-place sorting
nums.sort()               # [1, 1, 2, 3, 4, 5, 6, 9]
nums.sort(reverse=True)   # [9, 6, 5, 4, 3, 2, 1, 1]

# sorted() - return new sorted list
original = [3, 1, 4, 1, 5]
sorted_nums = sorted(original)  # original unchanged

# Custom sorting
words = ["banana", "apple", "Cherry"]
words.sort(key=str.lower)       # ["apple", "banana", "Cherry"]
words.sort(key=len)             # ["apple", "Cherry", "banana"]

# Sort with lambda
people = [("Alice", 30), ("Bob", 25), ("Charlie", 35)]
people.sort(key=lambda x: x[1])  # Sort by age

# reverse() - in-place reverse
nums.reverse()

# reversed() - return iterator
for x in reversed(nums):
    print(x)
```

### Other Methods

```python
nums = [1, 2, 3]

# copy() - shallow copy
copy = nums.copy()
copy = nums[:]
copy = list(nums)

# Length
len(nums)             # 3

# Sum, min, max
sum(nums)             # 6
min(nums)             # 1
max(nums)             # 3
```

## List Operations

```python
# Concatenation
[1, 2] + [3, 4]       # [1, 2, 3, 4]

# Repetition
[0] * 5               # [0, 0, 0, 0, 0]

# Membership
3 in [1, 2, 3]        # True

# Iteration
for item in [1, 2, 3]:
    print(item)

# Enumeration
for i, item in enumerate([1, 2, 3]):
    print(f"{i}: {item}")

# Comparison
[1, 2] == [1, 2]      # True
[1, 2] < [1, 3]       # True (lexicographic)
```

## Nested Lists

```python
# 2D list (matrix)
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

# Access elements
matrix[0][0]          # 1
matrix[1][2]          # 6
matrix[-1][-1]        # 9

# Iterate
for row in matrix:
    for item in row:
        print(item, end=" ")
    print()

# Flatten
flat = [item for row in matrix for item in row]
# [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Create 2D list properly
# ❌ Wrong (all rows share same list)
wrong = [[0] * 3] * 3
wrong[0][0] = 1  # Changes all rows!

# ✅ Correct
correct = [[0] * 3 for _ in range(3)]
correct[0][0] = 1  # Only changes first row
```

## List as Stack (LIFO)

```python
stack = []
stack.append(1)   # Push
stack.append(2)
stack.append(3)
stack.pop()       # Pop: 3
stack[-1]         # Peek: 2
```

## List as Queue (FIFO)

```python
# Using list (inefficient for large lists)
queue = []
queue.append(1)   # Enqueue
queue.append(2)
queue.pop(0)      # Dequeue: 1 (O(n) - slow!)

# Better: use deque
from collections import deque
queue = deque()
queue.append(1)   # Enqueue
queue.append(2)
queue.popleft()   # Dequeue: 1 (O(1))
```

## Common Patterns

```python
# Remove duplicates while preserving order
def unique_ordered(items):
    seen = set()
    return [x for x in items if not (x in seen or seen.add(x))]

# Chunk list into groups
def chunks(lst, n):
    return [lst[i:i+n] for i in range(0, len(lst), n)]

chunks([1,2,3,4,5,6,7], 3)  # [[1,2,3], [4,5,6], [7]]

# Rotate list
def rotate(lst, n):
    return lst[n:] + lst[:n]

rotate([1,2,3,4,5], 2)  # [3, 4, 5, 1, 2]

# Filter None values
[x for x in items if x is not None]

# Safe get with default
def safe_get(lst, index, default=None):
    try:
        return lst[index]
    except IndexError:
        return default
```

## Summary

| Operation | Method/Syntax | Time |
|-----------|---------------|------|
| Access | `lst[i]` | O(1) |
| Append | `lst.append(x)` | O(1) |
| Insert | `lst.insert(i, x)` | O(n) |
| Delete | `del lst[i]` | O(n) |
| Pop last | `lst.pop()` | O(1) |
| Pop index | `lst.pop(i)` | O(n) |
| Remove value | `lst.remove(x)` | O(n) |
| Find | `lst.index(x)` | O(n) |
| Check membership | `x in lst` | O(n) |
| Length | `len(lst)` | O(1) |
| Sort | `lst.sort()` | O(n log n) |
| Reverse | `lst.reverse()` | O(n) |
| Copy | `lst.copy()` | O(n) |
