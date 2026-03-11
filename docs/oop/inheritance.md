---
sidebar_position: 2
---

# Inheritance

Inheritance allows classes to inherit attributes and methods from parent classes.

## Basic Inheritance

```python
# Parent class (base class)
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        raise NotImplementedError("Subclass must implement")

    def eat(self):
        return f"{self.name} is eating"

# Child class (derived class)
class Dog(Animal):
    def speak(self):
        return f"{self.name} says woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says meow!"

# Usage
dog = Dog("Buddy")
cat = Cat("Whiskers")

print(dog.speak())  # "Buddy says woof!"
print(dog.eat())    # "Buddy is eating" (inherited)
```

## Extending Parent Methods

```python
class Animal:
    def __init__(self, name, age):
        self.name = name
        self.age = age

class Dog(Animal):
    def __init__(self, name, age, breed):
        # Call parent constructor
        super().__init__(name, age)
        self.breed = breed

dog = Dog("Buddy", 3, "Labrador")
print(dog.name, dog.breed)  # Buddy Labrador
```

## Method Overriding

```python
class Shape:
    def area(self):
        return 0

    def describe(self):
        return f"A shape with area {self.area()}"

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

rect = Rectangle(4, 5)
print(rect.describe())  # "A shape with area 20"
```

## Multiple Inheritance

```python
class Flyable:
    def fly(self):
        return "Flying"

class Swimmable:
    def swim(self):
        return "Swimming"

class Duck(Flyable, Swimmable):
    def quack(self):
        return "Quack!"

duck = Duck()
print(duck.fly())   # "Flying"
print(duck.swim())  # "Swimming"
print(duck.quack()) # "Quack!"
```

## Method Resolution Order (MRO)

```python
class A:
    def method(self):
        return "A"

class B(A):
    def method(self):
        return "B"

class C(A):
    def method(self):
        return "C"

class D(B, C):
    pass

# MRO: D -> B -> C -> A
print(D.__mro__)
# (<class 'D'>, <class 'B'>, <class 'C'>, <class 'A'>, <class 'object'>)

d = D()
print(d.method())  # "B" (first in MRO)
```

## Using super() with Multiple Inheritance

```python
class A:
    def __init__(self):
        print("A init")
        super().__init__()

class B(A):
    def __init__(self):
        print("B init")
        super().__init__()

class C(A):
    def __init__(self):
        print("C init")
        super().__init__()

class D(B, C):
    def __init__(self):
        print("D init")
        super().__init__()

d = D()
# Output:
# D init
# B init
# C init
# A init
```

## Mixins

```python
# Mixin classes provide additional functionality
class JSONMixin:
    def to_json(self):
        import json
        return json.dumps(self.__dict__)

class LoggingMixin:
    def log(self, message):
        print(f"[{self.__class__.__name__}] {message}")

class User(JSONMixin, LoggingMixin):
    def __init__(self, name, email):
        self.name = name
        self.email = email

user = User("Alice", "alice@example.com")
print(user.to_json())  # {"name": "Alice", "email": "alice@example.com"}
user.log("User created")  # [User] User created
```

## Abstract Base Classes

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        """Calculate area."""
        pass

    @abstractmethod
    def perimeter(self):
        """Calculate perimeter."""
        pass

    # Concrete method
    def describe(self):
        return f"Area: {self.area()}, Perimeter: {self.perimeter()}"

# shape = Shape()  # TypeError: Can't instantiate abstract class

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

rect = Rectangle(4, 5)
print(rect.describe())
```

## isinstance() and issubclass()

```python
class Animal:
    pass

class Dog(Animal):
    pass

dog = Dog()

# isinstance - check object type
isinstance(dog, Dog)      # True
isinstance(dog, Animal)   # True
isinstance(dog, object)   # True
isinstance(dog, str)      # False

# issubclass - check class inheritance
issubclass(Dog, Animal)   # True
issubclass(Dog, object)   # True
issubclass(Animal, Dog)   # False
```

## Composition vs Inheritance

```python
# Inheritance: "is-a" relationship
class Car(Vehicle):
    pass

# Composition: "has-a" relationship (often preferred)
class Car:
    def __init__(self):
        self.engine = Engine()
        self.wheels = [Wheel() for _ in range(4)]

    def start(self):
        self.engine.ignite()

# Favor composition when:
# - You need flexibility
# - "is-a" relationship doesn't make sense
# - You want to avoid deep inheritance hierarchies
```

## Summary

| Concept | Description |
|---------|-------------|
| `class Child(Parent)` | Inherit from Parent |
| `super()` | Call parent class method |
| Method Override | Redefine parent method |
| Multiple Inheritance | `class D(B, C)` |
| MRO | Method Resolution Order (left to right) |
| Mixin | Class providing specific functionality |
| ABC | Abstract Base Class |
| `@abstractmethod` | Must be implemented by subclass |
| `isinstance()` | Check object type |
| `issubclass()` | Check class relationship |
