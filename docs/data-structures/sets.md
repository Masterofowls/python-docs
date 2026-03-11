---
sidebar_position: 4
---

# Sets

Sets are unordered collections of unique, hashable elements.

## Creating Sets

```python
# Empty set (not {}, that's a dict)
empty = set()

# With elements
fruits = {"apple", "banana", "cherry"}
numbers = {1, 2, 3, 4, 5}

# From iterable
chars = set("hello")        # {'h', 'e', 'l', 'o'}
nums = set([1, 2, 2, 3, 3]) # {1, 2, 3} - duplicates removed

# Set comprehension
squares = {x**2 for x in range(5)}  # {0, 1, 4, 9, 16}
evens = {x for x in range(10) if x % 2 == 0}

# Frozenset (immutable set)
frozen = frozenset([1, 2, 3])
```

## Set Operations

### Adding Elements

```python
fruits = {"apple", "banana"}

# add() - single element
fruits.add("cherry")     # {"apple", "banana", "cherry"}
fruits.add("apple")      # No change (already exists)

# update() - multiple elements
fruits.update(["date", "elderberry"])
fruits.update({"fig"}, ["grape"])  # Multiple iterables
```

### Removing Elements

```python
fruits = {"apple", "banana", "cherry", "date"}

# remove() - raises KeyError if not found
fruits.remove("banana")
# fruits.remove("mango")  # KeyError!

# discard() - no error if not found
fruits.discard("cherry")
fruits.discard("mango")  # No error

# pop() - remove and return arbitrary element
item = fruits.pop()

# clear() - remove all
fruits.clear()
```

### Set Operations (Math)

```python
a = {1, 2, 3, 4, 5}
b = {4, 5, 6, 7, 8}

# Union (all elements from both)
a | b                    # {1, 2, 3, 4, 5, 6, 7, 8}
a.union(b)               # Same

# Intersection (common elements)
a & b                    # {4, 5}
a.intersection(b)        # Same

# Difference (in a but not in b)
a - b                    # {1, 2, 3}
a.difference(b)          # Same

# Symmetric difference (in either but not both)
a ^ b                    # {1, 2, 3, 6, 7, 8}
a.symmetric_difference(b) # Same

# In-place operations
a |= b                   # a.update(b)
a &= b                   # a.intersection_update(b)
a -= b                   # a.difference_update(b)
a ^= b                   # a.symmetric_difference_update(b)
```

### Subset and Superset

```python
a = {1, 2, 3}
b = {1, 2, 3, 4, 5}
c = {1, 2, 3}

# Subset
a <= b                   # True (a is subset of b)
a.issubset(b)            # True
a < b                    # True (proper subset)
a <= c                   # True
a < c                    # False (not proper - they're equal)

# Superset
b >= a                   # True (b is superset of a)
b.issuperset(a)          # True
b > a                    # True (proper superset)

# Disjoint (no common elements)
{1, 2}.isdisjoint({3, 4})  # True
{1, 2}.isdisjoint({2, 3})  # False
```

## Set Methods

```python
s = {1, 2, 3, 4, 5}

# Membership
3 in s                   # True
6 in s                   # False

# Length
len(s)                   # 5

# Copy
s_copy = s.copy()

# Iteration
for item in s:
    print(item)

# Convert to list
list(s)                  # Order not guaranteed
sorted(s)                # [1, 2, 3, 4, 5]
```

## Frozenset

Immutable version of set:

```python
# Create frozenset
fs = frozenset([1, 2, 3])

# Cannot modify
# fs.add(4)   # AttributeError

# Can be used as dict key or set element
d = {fs: "value"}
s = {frozenset([1, 2]), frozenset([3, 4])}

# Supports set operations (returns new frozenset)
fs1 = frozenset([1, 2, 3])
fs2 = frozenset([3, 4, 5])
fs1 | fs2    # frozenset({1, 2, 3, 4, 5})
```

## Common Patterns

### Remove Duplicates

```python
# From list
items = [1, 2, 2, 3, 3, 3, 4]
unique = list(set(items))  # [1, 2, 3, 4] - order not preserved

# Preserve order (Python 3.7+)
unique_ordered = list(dict.fromkeys(items))

# Using set for deduplication while processing
seen = set()
for item in items:
    if item not in seen:
        seen.add(item)
        process(item)
```

### Membership Testing

```python
# Set lookup is O(1) vs list O(n)
valid_users = {"alice", "bob", "charlie"}

def is_valid(username):
    return username in valid_users  # Fast!

# Convert list to set for multiple lookups
valid_list = ["alice", "bob", "charlie"]
valid_set = set(valid_list)

for user in users_to_check:
    if user in valid_set:  # O(1) instead of O(n)
        grant_access(user)
```

### Finding Differences

```python
old_users = {"alice", "bob", "charlie"}
new_users = {"bob", "charlie", "david", "eve"}

# Who joined?
joined = new_users - old_users    # {'david', 'eve'}

# Who left?
left = old_users - new_users      # {'alice'}

# Who stayed?
stayed = old_users & new_users    # {'bob', 'charlie'}

# All users (past and present)
all_users = old_users | new_users # {'alice', 'bob', 'charlie', 'david', 'eve'}
```

### Set Operations on Multiple Sets

```python
sets = [{1, 2, 3}, {2, 3, 4}, {3, 4, 5}]

# Intersection of all
from functools import reduce
common = reduce(lambda a, b: a & b, sets)  # {3}

# Or using set method
common = sets[0].intersection(*sets[1:])    # {3}

# Union of all
all_items = set().union(*sets)              # {1, 2, 3, 4, 5}
```

### Counting Unique Elements

```python
text = "hello world"

# Unique characters
unique_chars = len(set(text))  # 8 (includes space)

# Unique words
words = text.split()
unique_words = len(set(words))  # 2
```

### Validate Constraints

```python
# Check if all elements are unique
def all_unique(items):
    return len(items) == len(set(items))

# Check if two lists have same elements
def same_elements(list1, list2):
    return set(list1) == set(list2)

# Check if list1 contains all elements of list2
def contains_all(list1, list2):
    return set(list2).issubset(set(list1))
```

### Tag/Category System

```python
class Article:
    def __init__(self, title, tags):
        self.title = title
        self.tags = set(tags)

article1 = Article("Python Basics", {"python", "programming", "tutorial"})
article2 = Article("Data Science", {"python", "data", "ml"})

# Find common topics
common_tags = article1.tags & article2.tags  # {'python'}

# All topics
all_tags = article1.tags | article2.tags

# Articles with specific tag
def find_by_tag(articles, tag):
    return [a for a in articles if tag in a.tags]
```

## Set Comprehension

```python
# Basic
squares = {x**2 for x in range(10)}

# With condition
even_squares = {x**2 for x in range(10) if x % 2 == 0}

# From string
vowels_in_text = {char for char in text.lower() if char in "aeiou"}

# Nested
all_coords = {(x, y) for x in range(3) for y in range(3)}
```

## Summary

| Operation | Set Syntax | Method |
|-----------|------------|--------|
| Union | `a \| b` | `a.union(b)` |
| Intersection | `a & b` | `a.intersection(b)` |
| Difference | `a - b` | `a.difference(b)` |
| Symmetric Diff | `a ^ b` | `a.symmetric_difference(b)` |
| Subset | `a <= b` | `a.issubset(b)` |
| Superset | `a >= b` | `a.issuperset(b)` |
| Disjoint | - | `a.isdisjoint(b)` |

| Operation | Method | Time |
|-----------|--------|------|
| Add | `s.add(x)` | O(1) |
| Remove | `s.remove(x)` | O(1) |
| Discard | `s.discard(x)` | O(1) |
| Membership | `x in s` | O(1) |
| Length | `len(s)` | O(1) |
| Union | `s1 \| s2` | O(n+m) |
| Intersection | `s1 & s2` | O(min(n,m)) |
| Difference | `s1 - s2` | O(n) |
