---
sidebar_position: 1
---

# Python Syntax

Python syntax is designed to be readable and straightforward. Here are the fundamental rules.

## Indentation

Python uses **indentation** to define code blocks (not curly braces like many other languages).

```python
# Correct indentation
if True:
    print("This is indented")
    if True:
        print("This is nested")

# Incorrect - will cause IndentationError
if True:
print("This will fail")  # ❌ IndentationError
```

### Standard Indentation

Use **4 spaces** per indentation level (PEP 8 standard):

```python
def function_example():
    level_one = 1
    if level_one:
        level_two = 2
        for i in range(3):
            level_three = 3
            print(f"Level: {level_three}")
```

:::warning
Never mix tabs and spaces. Configure your editor to use 4 spaces.
:::

## Statements

### Single-Line Statements

```python
x = 5
print(x)
name = "Python"
```

### Multi-Line Statements

Use backslash `\` for explicit line continuation:

```python
total = 1 + 2 + 3 + \
        4 + 5 + 6 + \
        7 + 8 + 9

message = "This is a very long string that " \
          "continues on the next line"
```

Use parentheses for implicit line continuation (preferred):

```python
numbers = (
    1 + 2 + 3 +
    4 + 5 + 6 +
    7 + 8 + 9
)

colors = [
    "red",
    "green",
    "blue",
]

person = {
    "name": "Alice",
    "age": 30,
    "city": "New York",
}
```

### Multiple Statements on One Line

Use semicolons (not recommended, but valid):

```python
a = 1; b = 2; c = 3  # Valid but avoid this
```

## Comments

### Single-Line Comments

```python
# This is a single-line comment
x = 5  # This is an inline comment
```

### Multi-Line Comments

Python doesn't have true multi-line comments, but you can use:

```python
# Method 1: Multiple single-line comments
# This is a comment
# that spans multiple
# lines

# Method 2: Triple-quoted strings (docstrings)
"""
This is a multi-line string
that can be used as a comment.
It's technically a string literal, not a comment.
"""

'''
Single quotes work too
for multi-line strings.
'''
```

### Docstrings

Special documentation strings for modules, classes, and functions:

```python
def calculate_area(radius):
    """
    Calculate the area of a circle.

    Args:
        radius: The radius of the circle.

    Returns:
        The area of the circle (π * r²).

    Example:
        >>> calculate_area(5)
        78.54
    """
    import math
    return math.pi * radius ** 2
```

## Keywords

Python has 35 reserved keywords that cannot be used as identifiers:

```python
import keyword
print(keyword.kwlist)
```

| Category | Keywords |
|----------|----------|
| **Boolean** | `True`, `False`, `None` |
| **Control Flow** | `if`, `elif`, `else`, `for`, `while`, `break`, `continue`, `pass` |
| **Functions** | `def`, `return`, `yield`, `lambda` |
| **Classes** | `class`, `self` (convention) |
| **Exceptions** | `try`, `except`, `finally`, `raise`, `assert` |
| **Imports** | `import`, `from`, `as` |
| **Logical** | `and`, `or`, `not`, `in`, `is` |
| **Scope** | `global`, `nonlocal` |
| **Async** | `async`, `await` |
| **Other** | `with`, `del` |

## Identifiers

Rules for naming variables, functions, classes, etc.:

```python
# Valid identifiers
name = "Alice"
_private = "hidden"
__dunder__ = "special"
camelCase = "works"
snake_case = "preferred"
PascalCase = "for classes"
UPPER_CASE = "for constants"
name2 = "numbers allowed"

# Invalid identifiers
# 2name = "error"     # ❌ Cannot start with number
# my-var = "error"    # ❌ No hyphens
# my var = "error"    # ❌ No spaces
# class = "error"     # ❌ Reserved keyword
```

### Naming Conventions (PEP 8)

| Type | Convention | Example |
|------|------------|---------|
| Variables | snake_case | `user_name` |
| Functions | snake_case | `calculate_total()` |
| Constants | UPPER_SNAKE_CASE | `MAX_SIZE` |
| Classes | PascalCase | `UserAccount` |
| Private | _leading_underscore | `_internal_value` |
| Dunder | __double_underscore__ | `__init__` |

## Case Sensitivity

Python is case-sensitive:

```python
name = "Alice"
Name = "Bob"
NAME = "Charlie"

print(name)  # Alice
print(Name)  # Bob
print(NAME)  # Charlie

# These are three different variables!
```

## String Delimiters

```python
# Single quotes
single = 'Hello'

# Double quotes
double = "Hello"

# Triple quotes (multi-line)
triple_single = '''
Multi-line
string
'''

triple_double = """
Another multi-line
string
"""

# Mixing quotes
quote1 = "It's a string"
quote2 = 'She said "Hello"'
quote3 = """It's a "quoted" string"""
```

## Line Length

PEP 8 recommends max **79 characters** per line (or 99 for modern projects):

```python
# Too long - hard to read
result = some_function(argument_one, argument_two, argument_three, argument_four)

# Better - split across lines
result = some_function(
    argument_one,
    argument_two,
    argument_three,
    argument_four,
)
```

## Blank Lines

```python
import os
import sys
                            # 2 blank lines before top-level definitions

def function_one():
    """First function."""
    pass
                            # 2 blank lines between top-level definitions

def function_two():
    """Second function."""
    pass


class MyClass:
    """A class example."""

    def method_one(self):   # 1 blank line between methods
        pass

    def method_two(self):
        pass
```

## Quick Reference

```python
# ✅ Good Python syntax
import math

CONSTANT_VALUE = 42


def calculate_circle_area(radius):
    """Calculate area of a circle."""
    if radius <= 0:
        raise ValueError("Radius must be positive")

    return math.pi * radius ** 2


class Circle:
    """Represents a circle."""

    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return calculate_circle_area(self.radius)


# Main execution
if __name__ == "__main__":
    circle = Circle(5)
    print(f"Area: {circle.area():.2f}")
```
