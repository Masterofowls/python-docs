---
sidebar_position: 2
---

# Comments

Comments are used to explain code, make it more readable, and prevent execution when testing.

## Single-Line Comments

Use the `#` symbol for single-line comments:

```python
# This is a comment
print("Hello, World!")  # This is an inline comment

# Comments can explain why something is done
# Calculate the compound interest for the given period
interest = principal * (1 + rate) ** years
```

## Multi-Line Comments

Python doesn't have a specific multi-line comment syntax. Use multiple `#`:

```python
# This is a comment
# written in
# more than just one line

# TODO: Implement the following features
# - Add user authentication
# - Implement caching
# - Add error logging
```

## Docstrings

Triple-quoted strings used for documentation:

```python
def add(a, b):
    """
    Add two numbers together.

    Arguments:
        a: First number
        b: Second number

    Returns:
        Sum of a and b
    """
    return a + b

# Access docstring
print(add.__doc__)
```

### Module Docstring

```python
"""
My Module

This module provides utilities for data processing.
It includes functions for reading, transforming, and writing data.

Author: Your Name
Version: 1.0.0
"""

import os
import sys

# Rest of the module...
```

### Class Docstring

```python
class Calculator:
    """
    A simple calculator class.

    This class provides basic arithmetic operations including
    addition, subtraction, multiplication, and division.

    Attributes:
        memory: Stores the last calculation result.

    Example:
        >>> calc = Calculator()
        >>> calc.add(5, 3)
        8
    """

    def __init__(self):
        """Initialize the calculator with memory set to 0."""
        self.memory = 0
```

### Docstring Styles

#### Google Style

```python
def fetch_data(url, timeout=30):
    """Fetch data from a URL.

    Args:
        url: The URL to fetch data from.
        timeout: Request timeout in seconds. Defaults to 30.

    Returns:
        A dictionary containing the response data.

    Raises:
        ConnectionError: If unable to connect to the URL.
        TimeoutError: If the request times out.
    """
    pass
```

#### NumPy Style

```python
def calculate_mean(values):
    """
    Calculate the arithmetic mean of a list of values.

    Parameters
    ----------
    values : list
        A list of numeric values.

    Returns
    -------
    float
        The arithmetic mean of the input values.

    Examples
    --------
    >>> calculate_mean([1, 2, 3, 4, 5])
    3.0
    """
    return sum(values) / len(values)
```

#### Sphinx Style

```python
def connect_database(host, port, username, password):
    """
    Connect to a database.

    :param host: Database host address
    :type host: str
    :param port: Database port number
    :type port: int
    :param username: Database username
    :type username: str
    :param password: Database password
    :type password: str
    :returns: Database connection object
    :rtype: Connection
    :raises ConnectionError: If connection fails
    """
    pass
```

## Comment Best Practices

### ✅ Good Comments

```python
# Calculate the discount based on membership tier
if membership_tier == "gold":
    discount = 0.20  # 20% discount for gold members
elif membership_tier == "silver":
    discount = 0.10  # 10% discount for silver members

# FIXME: This doesn't handle negative numbers correctly
def calculate_square_root(n):
    return n ** 0.5

# TODO: Add caching to improve performance
def fetch_user_data(user_id):
    return database.get_user(user_id)

# NOTE: This API is deprecated, use v2 instead
def legacy_api_call():
    pass

# HACK: Temporary workaround for issue #123
result = data.strip() or "default"

# WARNING: This operation is not thread-safe
shared_counter += 1
```

### ❌ Bad Comments

```python
# Avoid obvious comments
x = x + 1  # Increment x by 1 (unnecessary!)

# Avoid outdated comments
# Multiply by 2 (but code does something else)
result = value * 3

# Avoid commented-out code (use version control instead)
# old_function()
# another_old_function()
# yet_another_old_function()
```

## Special Comment Tags

Common tags recognized by IDEs and tools:

```python
# TODO: Something to be done in the future
# FIXME: Something that needs fixing
# BUG: Known bug that needs to be addressed
# HACK: Workaround or temporary solution
# NOTE: Important information about the code
# XXX: Warning about problematic code
# OPTIMIZE: Code that could be optimized
# REVIEW: Code that needs review
# DEPRECATED: Code that should no longer be used
```

## Type Comments (Legacy)

Before Python 3.5, type hints were done via comments:

```python
# Legacy type comments (Python 2 compatible)
def add(a, b):
    # type: (int, int) -> int
    return a + b

x = []  # type: List[int]
```

Modern Python 3.5+ uses type annotations instead:

```python
def add(a: int, b: int) -> int:
    return a + b

x: list[int] = []
```

## Magic Comments

### Encoding Declaration

```python
# -*- coding: utf-8 -*-
# This declares the file encoding (default in Python 3)
```

### Shebang Line

```python
#!/usr/bin/env python3
# Makes the script executable on Unix systems
```

### Type Checking Directives

```python
# type: ignore  # Ignore type errors on this line
# type: ignore[attr-defined]  # Ignore specific error

# mypy: ignore-errors  # Ignore all errors in file
# pyright: basic  # Set type checking mode
```

### Linter Directives

```python
# noqa: E501  # Ignore line length warning
# pylint: disable=missing-docstring
# ruff: noqa: F401  # Ignore unused import
```

## Commenting Shortcuts

Most IDEs support these shortcuts:

| Action | Windows/Linux | macOS |
|--------|--------------|-------|
| Toggle line comment | `Ctrl + /` | `Cmd + /` |
| Block comment | `Ctrl + Shift + /` | `Cmd + Shift + /` |

## Summary

| Type | Syntax | Use Case |
|------|--------|----------|
| Single-line | `# comment` | Quick explanations |
| Inline | `code  # comment` | Clarify specific lines |
| Multi-line | Multiple `#` | Longer explanations |
| Docstring | `"""..."""` | Function/class/module docs |
| Type comment | `# type: ...` | Legacy type hints |
| Directive | `# noqa`, `# type: ignore` | Tool configuration |
