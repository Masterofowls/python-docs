---
sidebar_position: 2
---

# Numbers

Python has three numeric types: integers, floating-point numbers, and complex numbers.

## Integer (int)

Whole numbers without a decimal point:

```python
# Integer literals
x = 10
y = -5
z = 0

# Large numbers (use underscores for readability)
population = 7_900_000_000
bytes_per_gb = 1_073_741_824

# Different bases
binary = 0b1010      # Binary (10 in decimal)
octal = 0o17         # Octal (15 in decimal)
hexadecimal = 0xFF   # Hexadecimal (255 in decimal)

# Check type
print(type(x))  # <class 'int'>

# Integers have unlimited precision
big_number = 10 ** 100  # Works fine!
```

## Float (Floating-Point)

Numbers with a decimal point:

```python
# Float literals
x = 3.14
y = -2.5
z = 0.0

# Scientific notation
avogadro = 6.022e23     # 6.022 × 10²³
electron = 9.109e-31    # 9.109 × 10⁻³¹

# Float from integer
a = float(10)  # 10.0

# Check type
print(type(x))  # <class 'float'>

# Special float values
import math
print(math.inf)     # Infinity
print(-math.inf)    # Negative infinity
print(math.nan)     # Not a Number
print(float('inf')) # Also infinity
```

### Float Precision

```python
# Floating-point precision issues
print(0.1 + 0.2)           # 0.30000000000000004
print(0.1 + 0.2 == 0.3)    # False!

# Solutions
import math
math.isclose(0.1 + 0.2, 0.3)  # True

# Use Decimal for precision
from decimal import Decimal
Decimal('0.1') + Decimal('0.2')  # Decimal('0.3')
```

## Complex Numbers

Numbers with real and imaginary parts:

```python
# Complex literals
z = 3 + 4j
w = complex(3, 4)  # Same as above

# Access parts
print(z.real)  # 3.0
print(z.imag)  # 4.0

# Operations
z1 = 2 + 3j
z2 = 1 - 1j
print(z1 + z2)   # (3+2j)
print(z1 * z2)   # (5+1j)
print(abs(z1))   # 3.605... (magnitude)

# Conjugate
print(z1.conjugate())  # (2-3j)
```

## Arithmetic Operators

```python
a = 10
b = 3

# Basic operations
a + b    # 13 (addition)
a - b    # 7 (subtraction)
a * b    # 30 (multiplication)
a / b    # 3.333... (true division - always float)
a // b   # 3 (floor division - rounds down)
a % b    # 1 (modulo - remainder)
a ** b   # 1000 (exponentiation)

# Division behavior
print(7 / 2)   # 3.5
print(7 // 2)  # 3
print(-7 // 2) # -4 (rounds toward negative infinity)
print(7 % 2)   # 1
print(-7 % 2)  # 1 (result has same sign as divisor)
```

## Augmented Assignment

```python
x = 10

x += 5   # x = x + 5 → 15
x -= 3   # x = x - 3 → 12
x *= 2   # x = x * 2 → 24
x /= 4   # x = x / 4 → 6.0
x //= 2  # x = x // 2 → 3.0
x %= 2   # x = x % 2 → 1.0
x **= 3  # x = x ** 3 → 1.0
```

## Built-in Functions

```python
# Absolute value
abs(-5)      # 5
abs(-3.14)   # 3.14

# Rounding
round(3.7)      # 4
round(3.14159, 2)  # 3.14
round(2.5)      # 2 (banker's rounding - to nearest even)
round(3.5)      # 4

# Min and max
min(1, 2, 3)         # 1
max(1, 2, 3)         # 3
min([1, 2, 3, 4])    # 1
max([1, 2, 3, 4])    # 4

# Sum
sum([1, 2, 3, 4])    # 10
sum(range(1, 101))   # 5050

# Power (alternative to **)
pow(2, 3)            # 8
pow(2, 3, 5)         # 3 (2³ mod 5)

# Division with remainder
divmod(17, 5)        # (3, 2) - quotient and remainder
```

## Type Conversion

```python
# To integer
int(3.7)        # 3 (truncates)
int(-3.7)       # -3 (truncates toward zero)
int("42")       # 42
int("2A", 16)   # 42 (hexadecimal)
int("101", 2)   # 5 (binary)

# To float
float(42)       # 42.0
float("3.14")   # 3.14
float("inf")    # inf
float("nan")    # nan

# To complex
complex(3)          # (3+0j)
complex(3, 4)       # (3+4j)
complex("3+4j")     # (3+4j)

# Number checks
isinstance(42, int)        # True
isinstance(3.14, float)    # True
isinstance(1+2j, complex)  # True
isinstance(42, (int, float))  # True
```

## Math Module

```python
import math

# Constants
math.pi      # 3.141592653589793
math.e       # 2.718281828459045
math.tau     # 6.283185307179586 (2π)
math.inf     # Infinity
math.nan     # Not a Number

# Rounding functions
math.floor(3.7)    # 3 (round down)
math.ceil(3.2)     # 4 (round up)
math.trunc(-3.7)   # -3 (truncate toward zero)

# Power and logarithms
math.sqrt(16)      # 4.0
math.pow(2, 3)     # 8.0
math.exp(1)        # 2.718... (e¹)
math.log(10)       # 2.302... (natural log)
math.log10(100)    # 2.0
math.log2(8)       # 3.0
math.log(8, 2)     # 3.0 (log base 2)

# Trigonometry (radians)
math.sin(math.pi / 2)   # 1.0
math.cos(0)             # 1.0
math.tan(math.pi / 4)   # ~1.0
math.asin(1)            # ~1.57 (π/2)
math.atan2(1, 1)        # 0.785... (π/4)

# Degrees and radians
math.degrees(math.pi)   # 180.0
math.radians(180)       # 3.14159...

# Hyperbolic functions
math.sinh(1)
math.cosh(1)
math.tanh(1)

# Other useful functions
math.factorial(5)       # 120
math.gcd(48, 18)       # 6 (greatest common divisor)
math.lcm(4, 6)         # 12 (least common multiple) - Python 3.9+
math.isqrt(10)         # 3 (integer square root) - Python 3.8+
math.copysign(1, -3)   # -1.0 (copy sign)
math.fabs(-3.5)        # 3.5 (absolute value as float)

# Checking values
math.isfinite(3.14)    # True
math.isinf(math.inf)   # True
math.isnan(math.nan)   # True
math.isclose(0.1 + 0.2, 0.3)  # True
```

## Decimal Module

For precise decimal arithmetic:

```python
from decimal import Decimal, getcontext

# Create Decimals (use strings for precision)
d1 = Decimal('0.1')
d2 = Decimal('0.2')
print(d1 + d2)  # 0.3 (exact!)

# Set precision
getcontext().prec = 50
Decimal(1) / Decimal(7)  # 0.14285714285714285714285714285714285714285714285714

# Rounding modes
from decimal import ROUND_HALF_UP, ROUND_DOWN
d = Decimal('2.5')
d.quantize(Decimal('1'), rounding=ROUND_HALF_UP)  # 3
d.quantize(Decimal('1'), rounding=ROUND_DOWN)     # 2

# Financial calculations
price = Decimal('19.99')
quantity = 3
tax_rate = Decimal('0.0825')
subtotal = price * quantity
tax = (subtotal * tax_rate).quantize(Decimal('0.01'))
total = subtotal + tax
```

## Fractions Module

For rational number arithmetic:

```python
from fractions import Fraction

# Create fractions
f1 = Fraction(1, 3)      # 1/3
f2 = Fraction(2, 3)      # 2/3
print(f1 + f2)           # 1

# From float (can be imprecise)
Fraction(0.5)            # 1/2
Fraction(0.1)            # 3602879701896397/36028797018963968

# From string (precise)
Fraction('0.1')          # 1/10
Fraction('3/7')          # 3/7

# Operations
f = Fraction(3, 4)
f.numerator              # 3
f.denominator            # 4
f.limit_denominator(10)  # Approximation with max denominator
```

## Random Numbers

```python
import random

# Random float [0.0, 1.0)
random.random()

# Random float in range
random.uniform(1.0, 10.0)

# Random integer in range [a, b]
random.randint(1, 10)

# Random element from sequence
random.choice(['a', 'b', 'c'])

# Multiple random elements
random.choices(['a', 'b', 'c'], k=5)  # With replacement
random.sample(['a', 'b', 'c', 'd'], k=2)  # Without replacement

# Shuffle list in place
deck = list(range(52))
random.shuffle(deck)

# Reproducible random numbers (set seed)
random.seed(42)
print(random.random())  # Always same result
```

## Statistics Module

```python
import statistics

data = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9]

# Averages
statistics.mean(data)       # 5.0 (arithmetic mean)
statistics.median(data)     # 4.5
statistics.mode(data)       # 5 (most common)
statistics.multimode(data)  # [5] (all modes) - Python 3.8+

# Spread
statistics.stdev(data)      # Standard deviation (sample)
statistics.pstdev(data)     # Standard deviation (population)
statistics.variance(data)   # Variance (sample)
statistics.pvariance(data)  # Variance (population)

# Quantiles (Python 3.8+)
statistics.quantiles(data, n=4)  # Quartiles
```

## Bitwise Operations

```python
a = 0b1010  # 10
b = 0b1100  # 12

# Bitwise operators
a & b   # 0b1000 = 8 (AND)
a | b   # 0b1110 = 14 (OR)
a ^ b   # 0b0110 = 6 (XOR)
~a      # -11 (NOT - inverts all bits)

# Bit shifts
a << 1  # 0b10100 = 20 (left shift)
a >> 1  # 0b101 = 5 (right shift)

# Useful patterns
# Check if odd
n & 1  # 1 if odd, 0 if even

# Clear lowest set bit
n & (n - 1)

# Get lowest set bit
n & (-n)

# Check if power of 2
n > 0 and (n & (n - 1)) == 0
```

## Number Formatting

```python
x = 1234567.89

# Thousands separator
f"{x:,}"           # "1,234,567.89"
f"{x:_}"           # "1_234_567.89"

# Fixed decimal places
f"{x:.2f}"         # "1234567.89"
f"{3.14159:.3f}"   # "3.142"

# Percentage
f"{0.85:.1%}"      # "85.0%"

# Scientific notation
f"{x:.2e}"         # "1.23e+06"
f"{x:.2E}"         # "1.23E+06"

# Padding
f"{42:05d}"        # "00042"
f"{42:>10}"        # "        42"
f"{42:<10}"        # "42        "
f"{42:^10}"        # "    42    "

# Binary, octal, hexadecimal
f"{255:b}"         # "11111111"
f"{255:o}"         # "377"
f"{255:x}"         # "ff"
f"{255:X}"         # "FF"
f"{255:#x}"        # "0xff" (with prefix)
```

## Summary

| Type | Example | Notes |
|------|---------|-------|
| int | `42`, `-5`, `0xFF` | Unlimited precision |
| float | `3.14`, `2.5e-3` | ~15-17 decimal digits precision |
| complex | `3+4j` | Real and imaginary parts |
| Decimal | `Decimal('0.1')` | Exact decimal arithmetic |
| Fraction | `Fraction(1, 3)` | Exact rational arithmetic |
