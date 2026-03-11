---
sidebar_position: 4
---

# Bitwise Operators

Operators that work on individual bits of integers.

## Bitwise Operators

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `&` | AND | `5 & 3` | `1` |
| `\|` | OR | `5 \| 3` | `7` |
| `^` | XOR | `5 ^ 3` | `6` |
| `~` | NOT | `~5` | `-6` |
| `<<` | Left shift | `5 << 1` | `10` |
| `>>` | Right shift | `5 >> 1` | `2` |

## Binary Representation

```python
# View binary representation
bin(5)        # '0b101'
bin(3)        # '0b11'
bin(255)      # '0b11111111'

# Create from binary
0b101         # 5
0b11111111    # 255
int('101', 2) # 5

# Format with leading zeros
f"{5:08b}"    # '00000101'
f"{3:08b}"    # '00000011'
```

## Bitwise AND `&`

Returns 1 only when both bits are 1:

```python
# 5 = 101
# 3 = 011
# -------
# 1 = 001

5 & 3         # 1

# More examples
0b1100 & 0b1010   # 0b1000 = 8
255 & 15          # 15 (0xFF & 0x0F)
```

### Common Uses

```python
# Check if number is even/odd
n & 1 == 0        # Even
n & 1 == 1        # Odd

# Check if bit is set
def is_bit_set(num, bit):
    return (num & (1 << bit)) != 0

is_bit_set(5, 0)  # True (5 = 101, bit 0 is set)
is_bit_set(5, 1)  # False (bit 1 not set)
is_bit_set(5, 2)  # True (bit 2 is set)

# Mask bits (keep only certain bits)
value = 0b11011010
mask = 0b00001111
value & mask      # 0b00001010 (keep lower 4 bits)
```

## Bitwise OR `|`

Returns 1 when at least one bit is 1:

```python
# 5 = 101
# 3 = 011
# -------
# 7 = 111

5 | 3         # 7

# More examples
0b1100 | 0b1010   # 0b1110 = 14
```

### Common Uses

```python
# Set a bit
def set_bit(num, bit):
    return num | (1 << bit)

set_bit(0b0000, 2)  # 0b0100 = 4
set_bit(5, 1)       # 0b111 = 7

# Combine flags
READ = 0b001    # 1
WRITE = 0b010   # 2
EXECUTE = 0b100 # 4

permissions = READ | WRITE  # 0b011 = 3
permissions = READ | WRITE | EXECUTE  # 0b111 = 7
```

## Bitwise XOR `^`

Returns 1 when bits are different:

```python
# 5 = 101
# 3 = 011
# -------
# 6 = 110

5 ^ 3         # 6

# Properties
a ^ 0 == a           # XOR with 0 returns same value
a ^ a == 0           # XOR with itself returns 0
a ^ b ^ b == a       # XOR twice cancels out
```

### Common Uses

```python
# Toggle a bit
def toggle_bit(num, bit):
    return num ^ (1 << bit)

toggle_bit(5, 0)    # 4 (0b101 -> 0b100)
toggle_bit(4, 0)    # 5 (0b100 -> 0b101)

# Swap without temp variable
a, b = 5, 3
a = a ^ b  # a = 6
b = a ^ b  # b = 5
a = a ^ b  # a = 3

# Simple encryption/decryption
def xor_encrypt(text, key):
    return ''.join(chr(ord(c) ^ key) for c in text)

encrypted = xor_encrypt("Hello", 42)
decrypted = xor_encrypt(encrypted, 42)  # "Hello"

# Find number appearing odd times
def find_odd_occurrence(arr):
    result = 0
    for num in arr:
        result ^= num
    return result

find_odd_occurrence([1, 2, 3, 2, 1])  # 3
```

## Bitwise NOT `~`

Inverts all bits (two's complement):

```python
~5            # -6
~0            # -1
~(-1)         # 0

# Formula: ~n = -(n + 1)
~5 == -(5 + 1)    # True

# Binary representation (two's complement)
# ~5 in binary:
# 5 =  00000101
# ~5 = 11111010 (inverted, which is -6 in two's complement)
```

### Common Uses

```python
# Create mask of all 1s
~0             # -1 (all bits set in two's complement)

# Clear a bit
def clear_bit(num, bit):
    return num & ~(1 << bit)

clear_bit(7, 1)    # 5 (0b111 -> 0b101)

# Invert bits (for unsigned behavior, use mask)
n = 0b00001111
inverted = ~n & 0xFF  # 0b11110000 = 240
```

## Left Shift `<<`

Shifts bits left, filling with zeros:

```python
5 << 1        # 10 (0b101 -> 0b1010)
5 << 2        # 20 (0b101 -> 0b10100)
5 << 3        # 40 (0b101 -> 0b101000)

# Equivalent to multiplying by 2^n
5 << 1 == 5 * 2      # True
5 << 3 == 5 * 8      # True
```

### Common Uses

```python
# Multiply by power of 2 (faster than *)
n * 2     # Same as n << 1
n * 4     # Same as n << 2
n * 8     # Same as n << 3

# Create bit mask
1 << 0    # 1   (0b00000001)
1 << 1    # 2   (0b00000010)
1 << 2    # 4   (0b00000100)
1 << 7    # 128 (0b10000000)

# Calculate powers of 2
2 ** n == 1 << n
```

## Right Shift `>>`

Shifts bits right:

```python
10 >> 1       # 5 (0b1010 -> 0b101)
10 >> 2       # 2 (0b1010 -> 0b10)
10 >> 3       # 1 (0b1010 -> 0b1)

# Equivalent to integer division by 2^n
10 >> 1 == 10 // 2     # True
10 >> 2 == 10 // 4     # True

# Negative numbers (arithmetic shift, preserves sign)
-10 >> 1      # -5
-10 >> 2      # -3
```

### Common Uses

```python
# Divide by power of 2 (faster than //)
n // 2    # Same as n >> 1
n // 4    # Same as n >> 2
n // 8    # Same as n >> 3

# Extract bits
def get_byte(n, byte_index):
    """Extract a specific byte from an integer."""
    return (n >> (8 * byte_index)) & 0xFF

get_byte(0x12345678, 0)  # 0x78
get_byte(0x12345678, 1)  # 0x56
get_byte(0x12345678, 2)  # 0x34
get_byte(0x12345678, 3)  # 0x12
```

## Augmented Assignment

```python
x = 0b1111

x &= 0b1010   # x = x & 0b1010 → 0b1010
x |= 0b0001   # x = x | 0b0001 → 0b1011
x ^= 0b1111   # x = x ^ 0b1111 → 0b0100
x <<= 1       # x = x << 1 → 0b1000
x >>= 2       # x = x >> 2 → 0b0010
```

## Bit Manipulation Patterns

### Count Set Bits (Population Count)

```python
def count_bits(n):
    """Count number of 1 bits."""
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count

count_bits(7)    # 3 (0b111)
count_bits(8)    # 1 (0b1000)

# Python 3.10+
(7).bit_count()  # 3
```

### Check Power of 2

```python
def is_power_of_two(n):
    """Check if n is a power of 2."""
    return n > 0 and (n & (n - 1)) == 0

is_power_of_two(8)    # True (0b1000)
is_power_of_two(6)    # False (0b110)
```

### Get/Clear Lowest Set Bit

```python
# Get lowest set bit
def lowest_set_bit(n):
    return n & (-n)

lowest_set_bit(0b10100)   # 0b100 = 4

# Clear lowest set bit
def clear_lowest_bit(n):
    return n & (n - 1)

clear_lowest_bit(0b10100)  # 0b10000 = 16
```

### Bit Flags

```python
class Permission:
    NONE = 0
    READ = 1 << 0     # 1
    WRITE = 1 << 1    # 2
    EXECUTE = 1 << 2  # 4
    DELETE = 1 << 3   # 8
    ADMIN = 1 << 4    # 16

# Set permissions
user_perms = Permission.READ | Permission.WRITE  # 3

# Check permission
has_read = user_perms & Permission.READ  # 1 (truthy)
has_exec = user_perms & Permission.EXECUTE  # 0 (falsy)

# Add permission
user_perms |= Permission.EXECUTE  # 7

# Remove permission
user_perms &= ~Permission.WRITE  # 5

# Toggle permission
user_perms ^= Permission.READ  # 4
```

### Color Manipulation (RGB)

```python
# Pack RGB into single integer
def rgb_to_int(r, g, b):
    return (r << 16) | (g << 8) | b

# Unpack RGB from integer
def int_to_rgb(color):
    r = (color >> 16) & 0xFF
    g = (color >> 8) & 0xFF
    b = color & 0xFF
    return r, g, b

color = rgb_to_int(255, 128, 64)  # 0xFF8040 = 16744512
int_to_rgb(color)  # (255, 128, 64)
```

## Summary

| Operator | Name | Operation |
|----------|------|-----------|
| `&` | AND | Both bits 1 |
| `\|` | OR | Either bit 1 |
| `^` | XOR | Bits differ |
| `~` | NOT | Invert bits |
| `<<` | Left shift | Multiply by 2^n |
| `>>` | Right shift | Divide by 2^n |

| Pattern | Code | Description |
|---------|------|-------------|
| Check bit | `n & (1 << i)` | Is bit i set? |
| Set bit | `n \| (1 << i)` | Set bit i |
| Clear bit | `n & ~(1 << i)` | Clear bit i |
| Toggle bit | `n ^ (1 << i)` | Flip bit i |
| Is even | `n & 1 == 0` | Last bit is 0 |
| Is power of 2 | `n & (n-1) == 0` | Only one bit set |
