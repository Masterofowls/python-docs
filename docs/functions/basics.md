---
sidebar_position: 1
---

# Function Basics

Functions are reusable blocks of code that perform specific tasks.

## Defining Functions

```python
# Basic function
def greet():
    print("Hello, World!")

# Function with parameters
def greet(name):
    print(f"Hello, {name}!")

# Function with return value
def add(a, b):
    return a + b

# Function with type hints
def add(a: int, b: int) -> int:
    return a + b

# Docstring (documentation)
def calculate_area(length: float, width: float) -> float:
    """
    Calculate the area of a rectangle.

    Args:
        length: The length of the rectangle.
        width: The width of the rectangle.

    Returns:
        The area of the rectangle.
    """
    return length * width
```

## Calling Functions

```python
# Basic call
greet()

# With arguments
greet("Alice")

# Capture return value
result = add(3, 5)

# Use in expressions
total = add(1, 2) + add(3, 4)

# Chain function calls
result = str(add(1, 2))  # "3"
```

## Return Statement

```python
# Return single value
def square(n):
    return n * n

# Return multiple values (tuple)
def divide(a, b):
    quotient = a // b
    remainder = a % b
    return quotient, remainder

q, r = divide(17, 5)  # q=3, r=2

# Early return
def is_even(n):
    if n % 2 == 0:
        return True
    return False

# Return None (implicit)
def greet(name):
    print(f"Hello, {name}")
    # returns None implicitly

# Return None (explicit)
def process(data):
    if not data:
        return None
    return data.upper()

# Return expression directly
def is_adult(age):
    return age >= 18

# Guard clauses
def process_order(order):
    if not order:
        return None
    if not order.is_valid():
        return None
    if order.is_processed:
        return order

    # Main logic here
    order.process()
    return order
```

## Parameters vs Arguments

```python
# Parameters: variables in function definition
def greet(name, greeting):  # name, greeting are parameters
    print(f"{greeting}, {name}!")

# Arguments: values passed when calling
greet("Alice", "Hello")  # "Alice", "Hello" are arguments
```

## Function Scope

```python
# Local scope
def my_func():
    x = 10  # Local variable
    print(x)

# Global scope
x = 10  # Global variable

def my_func():
    print(x)  # Can read global

def my_func():
    x = 20  # Creates new local, doesn't change global
    print(x)  # 20

# Modify global variable
x = 10

def my_func():
    global x
    x = 20  # Modifies global

my_func()
print(x)  # 20

# Nested function scope (enclosing)
def outer():
    x = 10

    def inner():
        nonlocal x
        x = 20  # Modifies enclosing scope

    inner()
    print(x)  # 20
```

## Nested Functions

```python
def outer(x):
    def inner(y):
        return x + y
    return inner

add_5 = outer(5)
add_5(3)  # 8

# Helper functions
def process_data(data):
    def validate(item):
        return item is not None

    def transform(item):
        return item.upper()

    valid_items = filter(validate, data)
    return [transform(item) for item in valid_items]
```

## First-Class Functions

Functions are objects in Python:

```python
# Assign to variable
def greet(name):
    return f"Hello, {name}"

say_hello = greet
say_hello("Alice")  # "Hello, Alice"

# Pass as argument
def apply(func, value):
    return func(value)

apply(len, "hello")  # 5
apply(str.upper, "hello")  # "HELLO"

# Return from function
def make_multiplier(n):
    def multiplier(x):
        return x * n
    return multiplier

double = make_multiplier(2)
double(5)  # 10

# Store in data structures
operations = {
    "add": lambda a, b: a + b,
    "sub": lambda a, b: a - b,
    "mul": lambda a, b: a * b,
}

operations["add"](3, 5)  # 8
```

## Best Practices

```python
# Single responsibility
def calculate_and_save(data):  # ❌ Does too much
    result = sum(data)
    save_to_file(result)
    return result

def calculate_total(data):     # ✅ One job
    return sum(data)

def save_result(result):       # ✅ One job
    save_to_file(result)

# Clear naming
def p(x):                      # ❌ Unclear
    return x * x

def calculate_square(number):  # ✅ Clear
    return number * number

# Use docstrings
def complex_function(data, options=None):
    """
    Process data according to specified options.

    Args:
        data: The input data to process.
        options: Optional dict of processing options.
            - 'sort': Whether to sort output (default: False)
            - 'limit': Max items to return (default: None)

    Returns:
        Processed data as a list.

    Raises:
        ValueError: If data is empty.

    Example:
        >>> complex_function([3, 1, 2], {'sort': True})
        [1, 2, 3]
    """
    pass

# Avoid side effects
total = 0

def add_to_total(value):       # ❌ Side effect
    global total
    total += value
    return total

def add(a, b):                 # ✅ Pure function
    return a + b

# Keep functions short
def process_data(data):        # ❌ Too long
    # 100+ lines of code
    pass

def process_data(data):        # ✅ Composed of smaller functions
    validated = validate(data)
    transformed = transform(validated)
    return format_output(transformed)
```

## Summary

| Concept | Description |
|---------|-------------|
| `def` | Keyword to define a function |
| Parameters | Variables in function definition |
| Arguments | Values passed to function call |
| `return` | Return a value from function |
| Docstring | Documentation string (triple quotes) |
| Scope | LEGB - Local, Enclosing, Global, Built-in |
| `global` | Access global variable for modification |
| `nonlocal` | Access enclosing scope variable |
| First-class | Functions are objects, can be passed around |
