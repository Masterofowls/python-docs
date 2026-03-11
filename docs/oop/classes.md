---
sidebar_position: 1
---

# Classes and Objects

Python is an object-oriented language where everything is an object.

## Defining Classes

```python
class Dog:
    """A simple Dog class."""

    # Class attribute (shared by all instances)
    species = "Canis familiaris"

    # Constructor (initializer)
    def __init__(self, name, age):
        # Instance attributes
        self.name = name
        self.age = age

    # Instance method
    def bark(self):
        return f"{self.name} says woof!"

    # Another method
    def description(self):
        return f"{self.name} is {self.age} years old"
```

## Creating Objects

```python
# Create instances
buddy = Dog("Buddy", 3)
max = Dog("Max", 5)

# Access attributes
print(buddy.name)       # "Buddy"
print(buddy.species)    # "Canis familiaris"

# Call methods
print(buddy.bark())     # "Buddy says woof!"
```

## Instance vs Class Attributes

```python
class Counter:
    # Class attribute
    total_count = 0

    def __init__(self):
        # Instance attribute
        self.count = 0
        Counter.total_count += 1

    def increment(self):
        self.count += 1

c1 = Counter()
c2 = Counter()

c1.increment()
c1.increment()

print(c1.count)         # 2
print(c2.count)         # 0
print(Counter.total_count)  # 2
```

## Methods

### Instance Methods

```python
class Circle:
    def __init__(self, radius):
        self.radius = radius

    # Instance method - first parameter is self
    def area(self):
        return 3.14159 * self.radius ** 2

    def circumference(self):
        return 2 * 3.14159 * self.radius
```

### Class Methods

```python
class Date:
    def __init__(self, year, month, day):
        self.year = year
        self.month = month
        self.day = day

    @classmethod
    def from_string(cls, date_str):
        """Alternative constructor from string."""
        year, month, day = map(int, date_str.split("-"))
        return cls(year, month, day)

    @classmethod
    def today(cls):
        """Return today's date."""
        import datetime
        t = datetime.date.today()
        return cls(t.year, t.month, t.day)

# Usage
d1 = Date(2024, 1, 15)
d2 = Date.from_string("2024-01-15")
d3 = Date.today()
```

### Static Methods

```python
class MathUtils:
    @staticmethod
    def add(a, b):
        return a + b

    @staticmethod
    def is_even(n):
        return n % 2 == 0

# No self or cls - just a regular function in class namespace
print(MathUtils.add(3, 5))      # 8
print(MathUtils.is_even(4))     # True
```

## Properties

```python
class Temperature:
    def __init__(self, celsius=0):
        self._celsius = celsius

    @property
    def celsius(self):
        """Get temperature in Celsius."""
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        """Set temperature in Celsius."""
        if value < -273.15:
            raise ValueError("Temperature below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        """Get temperature in Fahrenheit (read-only)."""
        return self._celsius * 9/5 + 32

# Usage
temp = Temperature(25)
print(temp.celsius)     # 25
print(temp.fahrenheit)  # 77.0

temp.celsius = 30       # Uses setter
# temp.fahrenheit = 100  # AttributeError (no setter)
```

## Encapsulation

```python
class BankAccount:
    def __init__(self, balance=0):
        # Public attribute
        self.holder = ""

        # "Protected" (convention: single underscore)
        self._balance = balance

        # "Private" (name mangling: double underscore)
        self.__pin = "1234"

    def deposit(self, amount):
        if amount > 0:
            self._balance += amount

    def get_balance(self):
        return self._balance

    def __validate_pin(self, pin):
        return pin == self.__pin

account = BankAccount(100)
account._balance        # Works but discouraged
# account.__pin         # AttributeError
account._BankAccount__pin  # Works (name mangled)
```

## Special Methods (Dunder Methods)

```python
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    # String representation
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __str__(self):
        return f"({self.x}, {self.y})"

    # Arithmetic
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)

    # Comparison
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __lt__(self, other):
        return (self.x ** 2 + self.y ** 2) < (other.x ** 2 + other.y ** 2)

    # Length
    def __len__(self):
        return 2

    # Indexing
    def __getitem__(self, index):
        if index == 0:
            return self.x
        elif index == 1:
            return self.y
        raise IndexError("Index out of range")

    # Boolean
    def __bool__(self):
        return self.x != 0 or self.y != 0

    # Callable
    def __call__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

# Usage
v1 = Vector(3, 4)
v2 = Vector(1, 2)

print(v1)           # (3, 4)
print(repr(v1))     # Vector(3, 4)
print(v1 + v2)      # (4, 6)
print(v1 * 2)       # (6, 8)
print(v1 == Vector(3, 4))  # True
print(len(v1))      # 2
print(v1[0])        # 3
print(v1())         # 5.0 (magnitude)
```

## Dataclasses (Python 3.7+)

```python
from dataclasses import dataclass, field
from typing import List

@dataclass
class Person:
    name: str
    age: int
    email: str = ""

# Auto-generates __init__, __repr__, __eq__
p = Person("Alice", 30)
print(p)  # Person(name='Alice', age=30, email='')

@dataclass
class Product:
    name: str
    price: float
    tags: List[str] = field(default_factory=list)

    @property
    def price_with_tax(self):
        return self.price * 1.1

# Immutable dataclass
@dataclass(frozen=True)
class Point:
    x: float
    y: float

p = Point(1.0, 2.0)
# p.x = 3.0  # FrozenInstanceError
```

## Summary

| Concept | Description |
|---------|-------------|
| `class` | Blueprint for objects |
| `self` | Reference to current instance |
| `__init__` | Constructor/initializer |
| Instance attribute | Unique to each object |
| Class attribute | Shared by all instances |
| `@classmethod` | Method that receives class |
| `@staticmethod` | Method without self/cls |
| `@property` | Getter/setter as attribute |
| Dunder methods | Special methods (`__xx__`) |
| `@dataclass` | Auto-generate boilerplate |
