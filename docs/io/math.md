---
sidebar_position: 3
---

# Math Operations

Python provides comprehensive math functionality through built-in functions and the `math` module.

## Built-in Math Functions

```python
# Absolute value
abs(-5)        # 5
abs(-3.14)     # 3.14

# Round
round(3.7)     # 4
round(3.2)     # 3
round(3.14159, 2)  # 3.14

# Min and max
min(1, 2, 3)   # 1
max(1, 2, 3)   # 3
min([1, 2, 3]) # 1
max([1, 2, 3]) # 3

# Sum
sum([1, 2, 3, 4, 5])  # 15
sum([1, 2, 3], 10)    # 16 (start with 10)

# Power
pow(2, 3)      # 8
pow(2, 3, 5)   # 3 (2^3 % 5)
2 ** 3         # 8

# Division
divmod(17, 5)  # (3, 2) - (quotient, remainder)
```

## The math Module

```python
import math

# Constants
math.pi        # 3.141592653589793
math.e         # 2.718281828459045
math.inf       # Infinity
math.nan       # Not a Number
math.tau       # 2 * pi (6.283...)

# Rounding
math.ceil(3.2)     # 4 (round up)
math.floor(3.8)    # 3 (round down)
math.trunc(3.7)    # 3 (truncate toward zero)
math.trunc(-3.7)   # -3

# Square root and powers
math.sqrt(16)      # 4.0
math.pow(2, 3)     # 8.0
math.exp(1)        # e^1 = 2.718...
math.exp(2)        # e^2 = 7.389...

# Logarithms
math.log(10)       # Natural log: 2.302...
math.log(100, 10)  # Log base 10: 2.0
math.log10(100)    # Log base 10: 2.0
math.log2(8)       # Log base 2: 3.0

# Trigonometry (radians)
math.sin(math.pi / 2)   # 1.0
math.cos(0)             # 1.0
math.tan(math.pi / 4)   # 1.0
math.asin(1)            # pi/2
math.acos(0)            # pi/2
math.atan(1)            # pi/4

# Convert degrees <-> radians
math.radians(180)       # pi
math.degrees(math.pi)   # 180.0

# Hyperbolic functions
math.sinh(1)
math.cosh(1)
math.tanh(1)

# Special functions
math.factorial(5)       # 120
math.gcd(12, 18)        # 6 (greatest common divisor)
math.lcm(4, 6)          # 12 (least common multiple, Python 3.9+)
math.comb(5, 2)         # 10 (combinations)
math.perm(5, 2)         # 20 (permutations)

# Checks
math.isnan(float('nan'))  # True
math.isinf(float('inf'))  # True
math.isfinite(1.0)        # True
```

## Statistics Module

```python
import statistics

data = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9]

# Central tendency
statistics.mean(data)      # 5.0 (average)
statistics.median(data)    # 5.0
statistics.mode(data)      # 5 (most common)
statistics.multimode(data) # [5] (all modes)

# Spread
statistics.stdev(data)     # Sample standard deviation
statistics.pstdev(data)    # Population standard deviation
statistics.variance(data)  # Sample variance
statistics.pvariance(data) # Population variance

# Quantiles (Python 3.8+)
statistics.quantiles(data, n=4)  # Quartiles
```

## Random Numbers

```python
import random

# Basic random
random.random()              # Float [0.0, 1.0)
random.uniform(1, 10)        # Float [1, 10]
random.randint(1, 10)        # Integer [1, 10]
random.randrange(0, 10, 2)   # Even numbers 0-8

# Sequences
items = [1, 2, 3, 4, 5]
random.choice(items)         # Random element
random.choices(items, k=3)   # 3 elements (with replacement)
random.sample(items, k=3)    # 3 elements (without replacement)
random.shuffle(items)        # Shuffle in place

# Distributions
random.gauss(0, 1)          # Normal distribution (mean=0, std=1)
random.normalvariate(0, 1)  # Normal distribution (thread-safe)
random.expovariate(1.0)     # Exponential distribution

# Reproducible randomness
random.seed(42)
random.random()  # Always same result with seed 42
```

## Decimal (Precise Arithmetic)

```python
from decimal import Decimal, getcontext

# Float precision issues
0.1 + 0.2  # 0.30000000000000004

# Decimal solves this
Decimal('0.1') + Decimal('0.2')  # Decimal('0.3')

# Set precision
getcontext().prec = 50

# Financial calculations
price = Decimal('19.99')
quantity = Decimal('3')
total = price * quantity  # Decimal('59.97')

# Rounding
Decimal('1.555').quantize(Decimal('0.01'))  # 1.56
```

## Fractions

```python
from fractions import Fraction

# Create fractions
f = Fraction(1, 3)      # 1/3
f = Fraction('1/3')     # 1/3
f = Fraction(0.5)       # 1/2

# Arithmetic
Fraction(1, 3) + Fraction(1, 6)  # 1/2
Fraction(1, 2) * Fraction(2, 3)  # 1/3

# Convert
float(Fraction(1, 3))   # 0.333...
```

## Complex Numbers

```python
# Create complex numbers
z = 3 + 4j
z = complex(3, 4)

# Operations
z.real        # 3.0
z.imag        # 4.0
z.conjugate() # (3-4j)
abs(z)        # 5.0 (magnitude)

# cmath module for complex math
import cmath

cmath.sqrt(-1)          # 1j
cmath.phase(1 + 1j)     # 0.785... (angle in radians)
cmath.polar(1 + 1j)     # (1.414..., 0.785...) - (magnitude, phase)
cmath.rect(1, math.pi)  # (-1+0j) - from polar
```

## Practical Examples

```python
# Distance between two points
def distance(p1, p2):
    return math.sqrt((p2[0]-p1[0])**2 + (p2[1]-p1[1])**2)

# Check if number is prime
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(math.sqrt(n)) + 1):
        if n % i == 0:
            return False
    return True

# Calculate compound interest
def compound_interest(principal, rate, years, n=12):
    """
    principal: initial amount
    rate: annual interest rate (decimal)
    years: time in years
    n: compounding frequency per year
    """
    return principal * (1 + rate/n) ** (n * years)

# Normalize angle to [0, 360)
def normalize_angle(degrees):
    return degrees % 360

# Linear interpolation
def lerp(a, b, t):
    return a + (b - a) * t
```

## Summary

| Category | Functions |
|----------|-----------|
| Built-in | `abs`, `round`, `min`, `max`, `sum`, `pow` |
| math | `sqrt`, `sin`, `cos`, `log`, `ceil`, `floor` |
| statistics | `mean`, `median`, `stdev`, `variance` |
| random | `random`, `randint`, `choice`, `shuffle` |
| decimal | Precise decimal arithmetic |
| fractions | Rational number arithmetic |
| cmath | Complex number math |
