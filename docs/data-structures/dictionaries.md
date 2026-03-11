---
sidebar_position: 2
---

# Dictionaries

Dictionaries are mutable, unordered (as of Python 3.7, insertion-ordered) collections of key-value pairs.

## Creating Dictionaries

```python
# Empty dictionary
empty = {}
empty = dict()

# With initial values
person = {"name": "Alice", "age": 30, "city": "NYC"}

# Using dict() constructor
person = dict(name="Alice", age=30, city="NYC")

# From list of tuples
items = [("a", 1), ("b", 2), ("c", 3)]
d = dict(items)  # {'a': 1, 'b': 2, 'c': 3}

# From two lists using zip
keys = ["a", "b", "c"]
values = [1, 2, 3]
d = dict(zip(keys, values))

# Dictionary comprehension
squares = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# fromkeys() - same value for all keys
d = dict.fromkeys(["a", "b", "c"], 0)
# {'a': 0, 'b': 0, 'c': 0}
```

## Accessing Values

```python
person = {"name": "Alice", "age": 30, "city": "NYC"}

# Using key
person["name"]        # "Alice"
# person["email"]     # KeyError!

# Using get() - safe access
person.get("name")           # "Alice"
person.get("email")          # None
person.get("email", "N/A")   # "N/A" (default value)

# Check if key exists
"name" in person      # True
"email" in person     # False
"name" not in person  # False
```

## Modifying Dictionaries

```python
person = {"name": "Alice", "age": 30}

# Add/update single item
person["email"] = "alice@example.com"
person["age"] = 31

# Update multiple items
person.update({"age": 32, "city": "NYC"})
person.update(job="Engineer", salary=100000)

# Merge (Python 3.9+)
defaults = {"theme": "dark", "lang": "en"}
user_prefs = {"theme": "light"}
prefs = defaults | user_prefs  # {'theme': 'light', 'lang': 'en'}

# In-place merge (Python 3.9+)
defaults |= user_prefs

# setdefault() - set if not present
person.setdefault("country", "USA")  # Sets and returns "USA"
person.setdefault("name", "Bob")     # Returns "Alice" (not changed)
```

## Removing Items

```python
person = {"name": "Alice", "age": 30, "city": "NYC"}

# pop() - remove and return value
age = person.pop("age")           # 30
email = person.pop("email", None)  # None (default if not found)
# person.pop("email")             # KeyError without default

# popitem() - remove and return last item
key, value = person.popitem()     # ("city", "NYC")

# del - delete key
del person["name"]

# clear() - remove all
person.clear()
```

## Dictionary Views

```python
person = {"name": "Alice", "age": 30, "city": "NYC"}

# Get keys
person.keys()     # dict_keys(['name', 'age', 'city'])
list(person.keys())

# Get values
person.values()   # dict_values(['Alice', 30, 'NYC'])
list(person.values())

# Get key-value pairs
person.items()    # dict_items([('name', 'Alice'), ('age', 30), ('city', 'NYC')])
list(person.items())

# Views are dynamic
keys = person.keys()
person["email"] = "alice@example.com"
# keys now includes "email"
```

## Iterating

```python
person = {"name": "Alice", "age": 30, "city": "NYC"}

# Iterate over keys (default)
for key in person:
    print(key)

# Iterate over keys (explicit)
for key in person.keys():
    print(key)

# Iterate over values
for value in person.values():
    print(value)

# Iterate over key-value pairs
for key, value in person.items():
    print(f"{key}: {value}")

# Sorted iteration
for key in sorted(person.keys()):
    print(f"{key}: {person[key]}")
```

## Dictionary Operations

```python
d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}

# Length
len(d1)           # 2

# Equality
d1 == {"a": 1, "b": 2}  # True

# Copy (shallow)
d_copy = d1.copy()
d_copy = dict(d1)

# Membership (checks keys)
"a" in d1         # True
1 in d1           # False (1 is a value, not a key)

# Merge (Python 3.9+)
merged = d1 | d2  # {'a': 1, 'b': 3, 'c': 4}

# Merge (older Python)
merged = {**d1, **d2}
```

## Nested Dictionaries

```python
users = {
    "user1": {
        "name": "Alice",
        "email": "alice@example.com",
        "settings": {
            "theme": "dark",
            "notifications": True
        }
    },
    "user2": {
        "name": "Bob",
        "email": "bob@example.com"
    }
}

# Access nested values
users["user1"]["name"]                    # "Alice"
users["user1"]["settings"]["theme"]       # "dark"

# Safe nested access
def get_nested(d, *keys, default=None):
    for key in keys:
        if isinstance(d, dict):
            d = d.get(key, default)
        else:
            return default
    return d

get_nested(users, "user1", "settings", "theme")  # "dark"
get_nested(users, "user1", "settings", "font")   # None
```

## Common Patterns

### Counting

```python
from collections import Counter

# Count occurrences
words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
counts = Counter(words)
# Counter({'apple': 3, 'banana': 2, 'cherry': 1})

counts.most_common(2)  # [('apple', 3), ('banana', 2)]

# Manual counting
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
```

### Grouping

```python
from collections import defaultdict

# Group by key
people = [
    {"name": "Alice", "dept": "Engineering"},
    {"name": "Bob", "dept": "Sales"},
    {"name": "Charlie", "dept": "Engineering"},
]

by_dept = defaultdict(list)
for person in people:
    by_dept[person["dept"]].append(person["name"])
# {'Engineering': ['Alice', 'Charlie'], 'Sales': ['Bob']}
```

### Invert Dictionary

```python
original = {"a": 1, "b": 2, "c": 3}
inverted = {v: k for k, v in original.items()}
# {1: 'a', 2: 'b', 3: 'c'}
```

### Default Values

```python
from collections import defaultdict

# defaultdict with default factory
word_counts = defaultdict(int)  # Default is 0
word_counts["hello"] += 1

groups = defaultdict(list)  # Default is []
groups["a"].append(1)

# setdefault pattern
cache = {}
def get_expensive_value(key):
    return cache.setdefault(key, compute_expensive_value(key))
```

### Dictionary as Switch/Case

```python
def get_handler(action):
    handlers = {
        "start": start_handler,
        "stop": stop_handler,
        "pause": pause_handler,
    }
    return handlers.get(action, default_handler)

# With lambdas
operations = {
    "add": lambda x, y: x + y,
    "sub": lambda x, y: x - y,
    "mul": lambda x, y: x * y,
}

result = operations["add"](5, 3)  # 8
```

### Merging with Custom Logic

```python
def merge_dicts(*dicts, resolver=lambda old, new: new):
    """Merge dictionaries with custom conflict resolution."""
    result = {}
    for d in dicts:
        for key, value in d.items():
            if key in result:
                result[key] = resolver(result[key], value)
            else:
                result[key] = value
    return result

# Sum values for duplicate keys
d1 = {"a": 1, "b": 2}
d2 = {"b": 3, "c": 4}
merged = merge_dicts(d1, d2, resolver=lambda old, new: old + new)
# {'a': 1, 'b': 5, 'c': 4}
```

## OrderedDict and Counter

```python
from collections import OrderedDict, Counter

# OrderedDict - maintains insertion order (less needed in Python 3.7+)
od = OrderedDict()
od["first"] = 1
od["second"] = 2
od.move_to_end("first")  # Move to end

# Counter - count hashable objects
c = Counter("abracadabra")
# Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})

c.most_common(2)        # [('a', 5), ('b', 2)]
c["a"]                  # 5
c["z"]                  # 0 (doesn't raise KeyError)
c.update("aaa")         # Add more counts
c.subtract("a")         # Subtract counts
+c                      # Remove zero and negative counts
```

## Summary

| Operation | Method | Time |
|-----------|--------|------|
| Access | `d[key]`, `d.get(key)` | O(1) |
| Insert/Update | `d[key] = value` | O(1) |
| Delete | `del d[key]`, `pop()` | O(1) |
| Check key | `key in d` | O(1) |
| Length | `len(d)` | O(1) |
| Iterate | `for k in d` | O(n) |
| Keys | `d.keys()` | O(1) |
| Values | `d.values()` | O(1) |
| Items | `d.items()` | O(1) |
| Copy | `d.copy()` | O(n) |
| Merge | `d1 \| d2` | O(m+n) |
