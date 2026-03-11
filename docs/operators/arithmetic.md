---
sidebar_position: 1
---

# Arithmetic Operators

Operators for mathematical calculations.

## Basic Operators

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `+` | Addition | `5 + 3` | `8` |
| `-` | Subtraction | `5 - 3` | `2` |
| `*` | Multiplication | `5 * 3` | `15` |
| `/` | Division | `5 / 3` | `1.666...` |
| `//` | Floor Division | `5 // 3` | `1` |
| `%` | Modulo | `5 % 3` | `2` |
| `**` | Exponentiation | `5 ** 3` | `125` |

## Addition `+`

```python
# Numbers
5 + 3           # 8
2.5 + 1.5       # 4.0
1 + 2.0         # 3.0 (int + float = float)

# Strings (concatenation)
"Hello" + " " + "World"  # "Hello World"

# Lists (concatenation)
[1, 2] + [3, 4]  # [1, 2, 3, 4]

# Tuples
(1, 2) + (3, 4)  # (1, 2, 3, 4)
```

## Subtraction `-`

```python
5 - 3       # 2
3 - 5       # -2
5.0 - 2.5   # 2.5

# Negation
x = 5
-x          # -5
--x         # 5
```

## Multiplication `*`

```python
# Numbers
5 * 3           # 15
2.5 * 4         # 10.0

# String repetition
"Hi" * 3        # "HiHiHi"

# List repetition
[1, 2] * 3      # [1, 2, 1, 2, 1, 2]

# Tuple repetition
(0,) * 5        # (0, 0, 0, 0, 0)
```

## Division `/`

Always returns a float:

```python
10 / 3      # 3.3333333333333335
10 / 2      # 5.0 (not 5!)
-10 / 3     # -3.3333333333333335

# Division by zero
# 10 / 0    # ZeroDivisionError
```

## Floor Division `//`

Returns the floor of the division (rounds toward negative infinity):

```python
10 // 3     # 3
-10 // 3    # -4 (not -3!)
10 // -3    # -4
10.5 // 3   # 3.0 (returns float if any operand is float)

# Integer division with truncation toward zero
import math
math.trunc(-10 / 3)  # -3
```

## Modulo `%`

Returns the remainder of division:

```python
10 % 3      # 1
10 % 2      # 0 (even number)
-10 % 3     # 2 (matches divisor sign)
10 % -3     # -2

# Common uses
n % 2 == 0          # Check if even
n % 2 == 1          # Check if odd (positive numbers)
n % 10              # Get last digit
n % 100             # Get last two digits

# Wrap around (circular index)
index = (current_index + 1) % length

# divmod() returns both quotient and remainder
divmod(10, 3)       # (3, 1)
```

## Exponentiation `**`

```python
2 ** 3      # 8
2 ** 0.5    # 1.4142... (square root)
(-1) ** 0.5 # Complex number support
4 ** -1     # 0.25

# Alternative: pow()
pow(2, 3)       # 8
pow(2, 3, 5)    # 3 (2³ mod 5) - modular exponentiation

# math.pow() always returns float
import math
math.pow(2, 3)  # 8.0
```

## Augmented Assignment

Combine operation with assignment:

```python
x = 10

x += 5   # x = x + 5  → 15
x -= 3   # x = x - 3  → 12
x *= 2   # x = x * 2  → 24
x /= 4   # x = x / 4  → 6.0
x //= 2  # x = x // 2 → 3.0
x %= 2   # x = x % 2  → 1.0
x **= 3  # x = x ** 3 → 1.0

# Works with other types too
s = "Hello"
s += " World"  # "Hello World"

nums = [1, 2]
nums += [3, 4]  # [1, 2, 3, 4]
```

## Operator Precedence

From highest to lowest:

```python
# 1. Parentheses ()
# 2. Exponentiation **
# 3. Unary +, -
# 4. *, /, //, %
# 5. +, -

# Examples
2 + 3 * 4       # 14 (not 20)
(2 + 3) * 4     # 20
2 ** 3 ** 2     # 512 (right associative: 2^(3^2) = 2^9)
-2 ** 2         # -4 (-(2^2))
(-2) ** 2       # 4
```

## Numeric Functions

```python
# Built-in
abs(-5)         # 5
round(3.7)      # 4
round(3.14159, 2)  # 3.14
min(1, 2, 3)    # 1
max(1, 2, 3)    # 3
sum([1, 2, 3])  # 6

# math module
import math
math.floor(3.7)     # 3
math.ceil(3.2)      # 4
math.trunc(-3.7)    # -3
math.sqrt(16)       # 4.0
math.gcd(48, 18)    # 6
math.lcm(4, 6)      # 12 (Python 3.9+)
```

## Examples

```python
# Calculate compound interest
principal = 1000
rate = 0.05
years = 10
amount = principal * (1 + rate) ** years  # 1628.89...

# Distance formula
import math
x1, y1 = 0, 0
x2, y2 = 3, 4
distance = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)  # 5.0

# Celsius to Fahrenheit
celsius = 25
fahrenheit = celsius * 9 / 5 + 32  # 77.0

# Check divisibility
def is_divisible(n, d):
    return n % d == 0

is_divisible(15, 3)  # True
is_divisible(15, 4)  # False

# Get digits of a number
def get_digits(n):
    digits = []
    while n > 0:
        digits.append(n % 10)
        n //= 10
    return digits[::-1]

get_digits(12345)  # [1, 2, 3, 4, 5]
```

## Summary

| Operator | Operation | Example | Result |
|----------|-----------|---------|--------|
| `+` | Add | `2 + 3` | `5` |
| `-` | Subtract | `5 - 2` | `3` |
| `*` | Multiply | `3 * 4` | `12` |
| `/` | Divide (float) | `7 / 2` | `3.5` |
| `//` | Divide (floor) | `7 // 2` | `3` |
| `%` | Modulo | `7 % 2` | `1` |
| `**` | Power | `2 ** 3` | `8` |
