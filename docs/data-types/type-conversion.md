---
sidebar_position: 4
---

# Type Conversion

Converting between different data types in Python.

## Implicit Conversion

Python automatically converts types in certain situations:

```python
# int to float in arithmetic
result = 5 + 2.0     # 7.0 (float)
result = 10 / 3      # 3.333... (always float)

# bool to int
result = True + 1    # 2
result = False + 1   # 1

# Concatenation requires same types
# "age: " + 25       # TypeError!
"age: " + str(25)    # "age: 25"
```

## Explicit Conversion

### To Integer

```python
# From float (truncates)
int(3.7)         # 3
int(-3.7)        # -3 (toward zero)
int(3.0)         # 3

# From string
int("42")        # 42
int("  42  ")    # 42 (strips whitespace)
# int("3.14")    # ValueError!
int(float("3.14"))  # 3

# From boolean
int(True)        # 1
int(False)       # 0

# From different bases
int("1010", 2)   # 10 (binary)
int("FF", 16)    # 255 (hexadecimal)
int("17", 8)     # 15 (octal)
int("Z", 36)     # 35 (base 36)
```

### To Float

```python
# From integer
float(42)        # 42.0

# From string
float("3.14")    # 3.14
float("3")       # 3.0
float(".5")      # 0.5
float("1e10")    # 10000000000.0
float("inf")     # inf
float("-inf")    # -inf
float("nan")     # nan

# From boolean
float(True)      # 1.0
float(False)     # 0.0
```

### To String

```python
# From any type
str(42)          # "42"
str(3.14)        # "3.14"
str(True)        # "True"
str(None)        # "None"
str([1, 2, 3])   # "[1, 2, 3]"
str({"a": 1})    # "{'a': 1}"

# repr() for debugging (includes quotes for strings)
repr("hello")    # "'hello'"
repr(42)         # "42"

# Format strings
f"{42}"          # "42"
f"{3.14:.2f}"    # "3.14"
format(42, 'd')  # "42"
format(3.14, '.2f')  # "3.14"
```

### To Boolean

```python
# Falsy values become False
bool(0)          # False
bool(0.0)        # False
bool("")         # False
bool([])         # False
bool({})         # False
bool(None)       # False

# Truthy values become True
bool(1)          # True
bool(-1)         # True
bool("hello")    # True
bool(" ")        # True (space is not empty)
bool([0])        # True (list is not empty)
```

### To List

```python
# From string
list("hello")         # ['h', 'e', 'l', 'l', 'o']

# From tuple
list((1, 2, 3))       # [1, 2, 3]

# From set
list({3, 1, 2})       # [1, 2, 3] (order may vary)

# From dictionary (keys only)
list({"a": 1, "b": 2})  # ['a', 'b']

# From range
list(range(5))        # [0, 1, 2, 3, 4]

# From generator
list(x**2 for x in range(5))  # [0, 1, 4, 9, 16]
```

### To Tuple

```python
# From list
tuple([1, 2, 3])      # (1, 2, 3)

# From string
tuple("hello")        # ('h', 'e', 'l', 'l', 'o')

# From set
tuple({3, 1, 2})      # (1, 2, 3) (order may vary)

# From range
tuple(range(5))       # (0, 1, 2, 3, 4)
```

### To Set

```python
# From list (removes duplicates)
set([1, 2, 2, 3, 3])  # {1, 2, 3}

# From string
set("hello")          # {'h', 'e', 'l', 'o'}

# From tuple
set((1, 2, 3))        # {1, 2, 3}

# From dict (keys only)
set({"a": 1, "b": 2}) # {'a', 'b'}
```

### To Dictionary

```python
# From list of tuples
dict([("a", 1), ("b", 2)])     # {'a': 1, 'b': 2}

# From list of lists
dict([["a", 1], ["b", 2]])     # {'a': 1, 'b': 2}

# From zip
keys = ["a", "b", "c"]
values = [1, 2, 3]
dict(zip(keys, values))        # {'a': 1, 'b': 2, 'c': 3}

# Using dict comprehension
{k: v for k, v in [("a", 1), ("b", 2)]}

# From two lists using enumerate
list_data = ["a", "b", "c"]
dict(enumerate(list_data))     # {0: 'a', 1: 'b', 2: 'c'}
```

## Type Checking Functions

```python
# type() - get exact type
type(42)          # <class 'int'>
type(3.14)        # <class 'float'>
type("hello")     # <class 'str'>

# isinstance() - check type (includes inheritance)
isinstance(42, int)           # True
isinstance(42, (int, float))  # True (any of)
isinstance(True, int)         # True (bool is subclass of int)

# issubclass() - check class relationship
issubclass(bool, int)         # True
issubclass(int, object)       # True
```

## Conversion Utilities

### ASCII/Unicode

```python
# Character to code point
ord('A')          # 65
ord('€')          # 8364

# Code point to character
chr(65)           # 'A'
chr(8364)         # '€'

# ASCII values
[ord(c) for c in "Hello"]  # [72, 101, 108, 108, 111]
```

### Binary, Octal, Hexadecimal

```python
# From integer to string representation
bin(42)           # '0b101010'
oct(42)           # '0o52'
hex(42)           # '0x2a'
hex(255)          # '0xff'

# Remove prefix
bin(42)[2:]       # '101010'
hex(255)[2:]      # 'ff'

# Format without prefix
format(42, 'b')   # '101010'
format(42, 'o')   # '52'
format(42, 'x')   # '2a'
format(42, 'X')   # '2A'
f"{42:b}"         # '101010'
f"{42:#x}"        # '0x2a' (with prefix)

# From string to integer
int('101010', 2)  # 42
int('52', 8)      # 42
int('2a', 16)     # 42
int('0x2a', 16)   # 42 (with prefix)
```

### Bytes and Strings

```python
# String to bytes
"Hello".encode('utf-8')       # b'Hello'
"Héllo".encode('utf-8')       # b'H\xc3\xa9llo'

# Bytes to string
b'Hello'.decode('utf-8')      # 'Hello'

# Bytes to list of integers
list(b'Hello')                # [72, 101, 108, 108, 111]

# List of integers to bytes
bytes([72, 101, 108, 108, 111])  # b'Hello'

# Hex string conversions
bytes.fromhex('48656c6c6f')   # b'Hello'
b'Hello'.hex()                 # '48656c6c6f'
```

## Safe Conversion

### Try/Except Pattern

```python
def safe_int(value, default=0):
    """Convert to int safely."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

safe_int("42")        # 42
safe_int("hello")     # 0
safe_int(None)        # 0
safe_int("3.14")      # 0
```

### Validation Before Conversion

```python
# Check if string is numeric
"123".isdigit()       # True
"-123".isdigit()      # False (has minus sign)
"3.14".isdigit()      # False (has decimal)

# More robust numeric check
def is_numeric(s):
    try:
        float(s)
        return True
    except (ValueError, TypeError):
        return False

is_numeric("3.14")    # True
is_numeric("-42")     # True
is_numeric("hello")   # False
```

## Common Conversion Patterns

### Parse CSV Line

```python
line = "Alice,30,True,3.14"
parts = line.split(",")
name = parts[0]
age = int(parts[1])
active = parts[2] == "True"
score = float(parts[3])
```

### Parse JSON-like String

```python
import ast

# Safe literal evaluation
data_str = "{'name': 'Alice', 'age': 30}"
data = ast.literal_eval(data_str)  # {'name': 'Alice', 'age': 30}

list_str = "[1, 2, 3, 4, 5]"
data = ast.literal_eval(list_str)  # [1, 2, 3, 4, 5]
```

### Convert Types in Dataclass

```python
from dataclasses import dataclass

@dataclass
class User:
    name: str
    age: int
    active: bool = True

    @classmethod
    def from_dict(cls, data: dict):
        return cls(
            name=str(data.get('name', '')),
            age=int(data.get('age', 0)),
            active=bool(data.get('active', True))
        )
```

## Summary

| From | To | Function |
|------|-----|----------|
| Any | `int` | `int()` |
| Any | `float` | `float()` |
| Any | `str` | `str()` |
| Any | `bool` | `bool()` |
| Iterable | `list` | `list()` |
| Iterable | `tuple` | `tuple()` |
| Iterable | `set` | `set()` |
| Pairs | `dict` | `dict()` |
| Char | Code | `ord()` |
| Code | Char | `chr()` |
| Int | Binary | `bin()` |
| Int | Octal | `oct()` |
| Int | Hex | `hex()` |
| String | Bytes | `.encode()` |
| Bytes | String | `.decode()` |
