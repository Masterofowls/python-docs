---
sidebar_position: 3
---

# Common Algorithms

Essential algorithms every programmer should know.

## String Algorithms

### Palindrome Check

```python
def is_palindrome(s):
    """Check if string is palindrome."""
    s = s.lower().replace(" ", "")
    return s == s[::-1]

# Two pointer approach
def is_palindrome_two_pointer(s):
    s = s.lower().replace(" ", "")
    left, right = 0, len(s) - 1

    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1

    return True
```

### Anagram Check

```python
from collections import Counter

def are_anagrams(s1, s2):
    """Check if two strings are anagrams."""
    return Counter(s1.lower().replace(" ", "")) == \
           Counter(s2.lower().replace(" ", ""))

# Sorting approach
def are_anagrams_sort(s1, s2):
    return sorted(s1.lower()) == sorted(s2.lower())
```

### String Reversal

```python
def reverse_string(s):
    """Reverse a string."""
    return s[::-1]

def reverse_words(s):
    """Reverse words in string."""
    return " ".join(s.split()[::-1])

# "hello world" -> "world hello"
```

## Array Algorithms

### Find Duplicates

```python
def find_duplicates(arr):
    """Find all duplicate elements."""
    seen = set()
    duplicates = set()

    for item in arr:
        if item in seen:
            duplicates.add(item)
        seen.add(item)

    return list(duplicates)

# Using Counter
from collections import Counter

def find_duplicates_counter(arr):
    return [item for item, count in Counter(arr).items() if count > 1]
```

### Remove Duplicates

```python
def remove_duplicates(arr):
    """Remove duplicates preserving order."""
    seen = set()
    result = []

    for item in arr:
        if item not in seen:
            seen.add(item)
            result.append(item)

    return result

# Simpler (loses order in Python < 3.7)
list(set(arr))

# Preserves order (Python 3.7+)
list(dict.fromkeys(arr))
```

### Rotate Array

```python
def rotate_left(arr, k):
    """Rotate array left by k positions."""
    k = k % len(arr)
    return arr[k:] + arr[:k]

def rotate_right(arr, k):
    """Rotate array right by k positions."""
    k = k % len(arr)
    return arr[-k:] + arr[:-k]

# In-place rotation
def rotate_inplace(arr, k):
    k = k % len(arr)

    def reverse(start, end):
        while start < end:
            arr[start], arr[end] = arr[end], arr[start]
            start += 1
            end -= 1

    reverse(0, len(arr) - 1)
    reverse(0, k - 1)
    reverse(k, len(arr) - 1)
```

### Max Subarray Sum (Kadane's Algorithm)

```python
def max_subarray_sum(arr):
    """
    Find maximum sum of contiguous subarray.
    O(n) time, O(1) space.
    """
    max_sum = current_sum = arr[0]

    for num in arr[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)

    return max_sum

# Return subarray
def max_subarray(arr):
    max_sum = current_sum = arr[0]
    start = end = temp_start = 0

    for i in range(1, len(arr)):
        if arr[i] > current_sum + arr[i]:
            current_sum = arr[i]
            temp_start = i
        else:
            current_sum += arr[i]

        if current_sum > max_sum:
            max_sum = current_sum
            start = temp_start
            end = i

    return arr[start:end + 1], max_sum
```

## Mathematical Algorithms

### Greatest Common Divisor

```python
import math

# Built-in
math.gcd(12, 18)  # 6

# Manual (Euclidean algorithm)
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

# LCM using GCD
def lcm(a, b):
    return abs(a * b) // gcd(a, b)
```

### Prime Numbers

```python
def is_prime(n):
    """Check if number is prime."""
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False

    for i in range(3, int(n ** 0.5) + 1, 2):
        if n % i == 0:
            return False
    return True

def sieve_of_eratosthenes(n):
    """Find all primes up to n."""
    sieve = [True] * (n + 1)
    sieve[0] = sieve[1] = False

    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            for j in range(i * i, n + 1, i):
                sieve[j] = False

    return [i for i, is_prime in enumerate(sieve) if is_prime]
```

### Fibonacci

```python
# Iterative (O(n) time, O(1) space)
def fibonacci(n):
    if n <= 1:
        return n

    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b

    return b

# Memoized (O(n) time and space)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 1:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

# Generator
def fib_generator():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
```

### Factorial

```python
import math

# Built-in
math.factorial(5)  # 120

# Iterative
def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

# Recursive
def factorial_recursive(n):
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)
```

## Dynamic Programming

### Coin Change

```python
def coin_change(coins, amount):
    """
    Minimum coins needed to make amount.
    dp[i] = minimum coins for amount i
    """
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0

    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)

    return dp[amount] if dp[amount] != float('inf') else -1
```

### Longest Common Subsequence

```python
def lcs(s1, s2):
    """Find length of longest common subsequence."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]
```

### Climbing Stairs

```python
def climb_stairs(n):
    """
    Ways to climb n stairs (1 or 2 steps at a time).
    Same as Fibonacci!
    """
    if n <= 2:
        return n

    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b

    return b
```

## Summary

| Problem | Algorithm | Complexity |
|---------|-----------|------------|
| Palindrome | Two pointers | O(n) |
| Anagram | Counter/Sort | O(n) / O(n log n) |
| Duplicates | Hash set | O(n) |
| Max subarray | Kadane's | O(n) |
| GCD | Euclidean | O(log min(a,b)) |
| Prime check | Trial division | O(√n) |
| All primes | Sieve | O(n log log n) |
| Fibonacci | Iterative | O(n) |
| Coin change | DP | O(amount × coins) |
| LCS | DP | O(m × n) |
