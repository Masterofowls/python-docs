---
sidebar_position: 1
---

# Strings

Strings are sequences of characters, used for storing text data.

## Creating Strings

```python
# Single quotes
name = 'Alice'

# Double quotes
message = "Hello, World!"

# Triple quotes (multi-line)
paragraph = """This is a
multi-line string
that spans several lines."""

# Triple single quotes
another = '''Also works
with single quotes'''

# Raw strings (ignore escape sequences)
path = r"C:\Users\name\Documents"
regex = r"\d+\s+\w+"

# f-strings (formatted strings)
name = "Alice"
age = 30
greeting = f"Hello, {name}! You are {age} years old."
```

## String Operations

### Concatenation

```python
first = "Hello"
second = "World"

# Using +
result = first + " " + second  # "Hello World"

# Using join (more efficient for multiple strings)
words = ["Hello", "World", "Python"]
result = " ".join(words)  # "Hello World Python"

# f-strings
result = f"{first} {second}"  # "Hello World"
```

### Repetition

```python
echo = "Hello " * 3  # "Hello Hello Hello "
line = "-" * 50      # 50 dashes
```

### Length

```python
text = "Hello, World!"
print(len(text))  # 13
```

## Indexing and Slicing

```python
text = "Python"

# Indexing (0-based)
print(text[0])   # 'P' (first character)
print(text[1])   # 'y'
print(text[-1])  # 'n' (last character)
print(text[-2])  # 'o' (second to last)

# Slicing [start:end:step]
print(text[0:3])   # 'Pyt' (characters 0, 1, 2)
print(text[2:5])   # 'tho'
print(text[:3])    # 'Pyt' (first 3)
print(text[3:])    # 'hon' (from index 3 to end)
print(text[::2])   # 'Pto' (every other character)
print(text[::-1])  # 'nohtyP' (reversed)

# Slicing creates copies
copy = text[:]  # Full copy of string
```

## String Methods

### Case Methods

```python
text = "Hello, World!"

text.lower()       # "hello, world!"
text.upper()       # "HELLO, WORLD!"
text.capitalize()  # "Hello, world!"
text.title()       # "Hello, World!"
text.swapcase()    # "hELLO, wORLD!"
text.casefold()    # "hello, world!" (aggressive lowercase)
```

### Search Methods

```python
text = "Hello, World! Hello, Python!"

# Find (returns index or -1)
text.find("Hello")      # 0
text.find("Hello", 5)   # 14 (start searching from index 5)
text.rfind("Hello")     # 14 (search from right)
text.find("Java")       # -1 (not found)

# Index (returns index or raises ValueError)
text.index("Hello")     # 0
# text.index("Java")    # ValueError!

# Count occurrences
text.count("Hello")     # 2
text.count("l")         # 5

# Check content
text.startswith("Hello")   # True
text.endswith("!")         # True
text.startswith(("Hi", "Hello"))  # True (tuple of options)
```

### Check Methods

```python
# Content checks
"Hello123".isalnum()    # True (letters or numbers)
"Hello".isalpha()       # True (only letters)
"123".isdigit()         # True (only digits)
"123".isnumeric()       # True (numeric characters)
"  ".isspace()          # True (only whitespace)

# Case checks
"HELLO".isupper()       # True
"hello".islower()       # True
"Hello World".istitle() # True

# Identifier checks
"my_var".isidentifier() # True
"123abc".isidentifier() # False
```

### Modification Methods

```python
text = "  Hello, World!  "

# Stripping whitespace
text.strip()       # "Hello, World!"
text.lstrip()      # "Hello, World!  "
text.rstrip()      # "  Hello, World!"
text.strip(" !")   # "Hello, World" (strip specific chars)

# Replacing
"Hello".replace("l", "L")        # "HeLLo"
"Hello".replace("l", "L", 1)     # "HeLlo" (only first occurrence)

# Padding
"Hello".center(11)       # "   Hello   "
"Hello".center(11, "*")  # "***Hello***"
"Hello".ljust(10)        # "Hello     "
"Hello".rjust(10)        # "     Hello"
"42".zfill(5)            # "00042"

# Expanding tabs
"Hello\tWorld".expandtabs(4)  # "Hello   World"
```

### Split and Join

```python
# Splitting
"Hello World Python".split()          # ['Hello', 'World', 'Python']
"a,b,c,d".split(",")                  # ['a', 'b', 'c', 'd']
"a,b,c,d".split(",", 2)               # ['a', 'b', 'c,d'] (max 2 splits)
"Line1\nLine2\nLine3".splitlines()    # ['Line1', 'Line2', 'Line3']
"Hello".rsplit("l", 1)                # ['Hel', 'o'] (split from right)

# Partition (split into 3 parts)
"hello@world.com".partition("@")      # ('hello', '@', 'world.com')
"hello@world.com".rpartition(".")     # ('hello@world', '.', 'com')

# Joining
"-".join(["a", "b", "c"])             # "a-b-c"
"".join(["H", "e", "l", "l", "o"])    # "Hello"
"\n".join(["Line1", "Line2"])         # "Line1\nLine2"
```

## String Formatting

### f-strings (Python 3.6+)

```python
name = "Alice"
age = 30
pi = 3.14159

# Basic formatting
f"Name: {name}, Age: {age}"

# Expressions
f"Next year: {age + 1}"
f"Uppercase: {name.upper()}"

# Format specifications
f"Pi: {pi:.2f}"           # "Pi: 3.14"
f"Padded: {42:05d}"       # "Padded: 00042"
f"Percentage: {0.85:.1%}" # "Percentage: 85.0%"
f"Binary: {42:b}"         # "Binary: 101010"
f"Hex: {255:x}"           # "Hex: ff"

# Alignment
f"{'left':<10}"    # "left      "
f"{'right':>10}"   # "     right"
f"{'center':^10}"  # "  center  "

# Debugging (Python 3.8+)
x = 10
y = 20
f"{x=}, {y=}"      # "x=10, y=20"

# Multiline f-strings
message = (
    f"Name: {name}\n"
    f"Age: {age}\n"
    f"Status: Active"
)
```

### format() Method

```python
# Positional arguments
"{} {}".format("Hello", "World")     # "Hello World"
"{0} {1} {0}".format("a", "b")       # "a b a"

# Keyword arguments
"{name} is {age}".format(name="Alice", age=30)

# Format specifications
"{:.2f}".format(3.14159)             # "3.14"
"{:05d}".format(42)                  # "00042"

# Accessing attributes and items
person = {"name": "Alice"}
"{p[name]}".format(p=person)         # "Alice"
```

### % Formatting (Legacy)

```python
# Old style (still works, but not recommended)
"Hello, %s" % "World"               # "Hello, World"
"%s is %d years old" % ("Alice", 30)
"Pi is %.2f" % 3.14159              # "Pi is 3.14"
"%(name)s: %(age)d" % {"name": "Alice", "age": 30}
```

## Escape Sequences

```python
# Common escape sequences
print("Hello\nWorld")    # Newline
print("Hello\tWorld")    # Tab
print("Hello\\World")    # Backslash
print("Hello\"World")    # Double quote
print('Hello\'World')    # Single quote
print("Hello\rWorld")    # Carriage return
print("Hello\bWorld")    # Backspace

# Unicode
print("\u0048\u0065\u006C\u006C\u006F")  # "Hello"
print("\N{GREEK SMALL LETTER ALPHA}")    # "α"

# Raw strings (ignore escapes)
print(r"Hello\nWorld")   # "Hello\nWorld" (literal)
```

## String Encoding

```python
# Encode string to bytes
text = "Hello, 世界"
encoded = text.encode("utf-8")  # b'Hello, \xe4\xb8\x96\xe7\x95\x8c'

# Decode bytes to string
decoded = encoded.decode("utf-8")  # "Hello, 世界"

# Different encodings
text.encode("ascii", errors="ignore")   # b'Hello, '
text.encode("ascii", errors="replace")  # b'Hello, ??'
```

## String Constants

```python
import string

string.ascii_letters    # 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
string.ascii_lowercase  # 'abcdefghijklmnopqrstuvwxyz'
string.ascii_uppercase  # 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
string.digits           # '0123456789'
string.hexdigits        # '0123456789abcdefABCDEF'
string.octdigits        # '01234567'
string.punctuation      # '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~'
string.whitespace       # ' \t\n\r\x0b\x0c'
string.printable        # All printable characters
```

## Common Patterns

```python
# Check if string is empty
if not my_string:
    print("Empty or None")

if len(my_string) == 0:
    print("Empty string")

# Remove prefix/suffix (Python 3.9+)
"HelloWorld".removeprefix("Hello")  # "World"
"HelloWorld".removesuffix("World")  # "Hello"

# Reverse a string
text = "Hello"
reversed_text = text[::-1]  # "olleH"

# Check if palindrome
def is_palindrome(s):
    clean = s.lower().replace(" ", "")
    return clean == clean[::-1]

is_palindrome("A man a plan a canal Panama")  # True

# Count words
text = "Hello World Python Programming"
word_count = len(text.split())  # 4

# Title case with exceptions
def smart_title(text):
    minor_words = {"a", "an", "the", "and", "but", "or", "in", "on", "at"}
    words = text.split()
    return " ".join(
        word if word.lower() in minor_words and i > 0
        else word.capitalize()
        for i, word in enumerate(words)
    )
```

## Summary

| Operation | Syntax | Example |
|-----------|--------|---------|
| Create | `"text"`, `'text'`, `"""text"""` | `name = "Alice"` |
| Concatenate | `+` or `join()` | `"a" + "b"` |
| Repeat | `*` | `"x" * 3` |
| Index | `[i]` | `text[0]` |
| Slice | `[start:end:step]` | `text[1:4]` |
| Length | `len()` | `len(text)` |
| Format | f-string | `f"Hello, {name}"` |
| Split | `split()` | `text.split(",")` |
| Join | `"sep".join()` | `"-".join(list)` |
| Find | `find()` or `in` | `text.find("x")` |
| Replace | `replace()` | `text.replace("a", "b")` |
| Case | `upper()`, `lower()` | `text.upper()` |
| Strip | `strip()` | `text.strip()` |
