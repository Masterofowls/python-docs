---
sidebar_position: 2
---

# Dynamic Programming

Dynamic programming solves complex problems by breaking them into simpler subproblems.

## Core Concepts

```python
# Two main approaches:
# 1. Top-down (Memoization) - Recursive with caching
# 2. Bottom-up (Tabulation) - Iterative with table

# Key properties:
# - Optimal substructure: optimal solution contains optimal solutions to subproblems
# - Overlapping subproblems: same subproblems are solved multiple times
```

## Fibonacci Sequence

```python
# Naive recursive - O(2^n)
def fib_naive(n):
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

# Memoization (Top-down) - O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 1:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

# Manual memoization
def fib_memo_dict(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib_memo_dict(n - 1) + fib_memo_dict(n - 2)
    return memo[n]

# Tabulation (Bottom-up) - O(n)
def fib_tab(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

# Space optimized - O(1) space
def fib_optimized(n):
    if n <= 1:
        return n
    prev, curr = 0, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr
```

## Climbing Stairs

```python
def climb_stairs(n):
    """Number of ways to climb n stairs (1 or 2 steps at a time)."""
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

# With k steps possible
def climb_stairs_k(n, k):
    """Number of ways to climb n stairs with up to k steps."""
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        for step in range(1, min(k, i) + 1):
            dp[i] += dp[i - step]
    return dp[n]
```

## Coin Change

```python
def coin_change_min(coins, amount):
    """Minimum coins needed for amount."""
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0

    for coin in coins:
        for x in range(coin, amount + 1):
            dp[x] = min(dp[x], dp[x - coin] + 1)

    return dp[amount] if dp[amount] != float('inf') else -1

def coin_change_count(coins, amount):
    """Number of ways to make amount."""
    dp = [0] * (amount + 1)
    dp[0] = 1

    for coin in coins:
        for x in range(coin, amount + 1):
            dp[x] += dp[x - coin]

    return dp[amount]

# With tracking which coins
def coin_change_with_coins(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    parent = [-1] * (amount + 1)

    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i and dp[i - coin] + 1 < dp[i]:
                dp[i] = dp[i - coin] + 1
                parent[i] = coin

    # Reconstruct coins used
    if dp[amount] == float('inf'):
        return -1, []

    result = []
    current = amount
    while current > 0:
        result.append(parent[current])
        current -= parent[current]

    return dp[amount], result
```

## 0/1 Knapsack

```python
def knapsack_01(weights, values, capacity):
    """Maximum value that fits in capacity."""
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i-1] <= w:
                dp[i][w] = max(
                    dp[i-1][w],  # Don't take item
                    dp[i-1][w - weights[i-1]] + values[i-1]  # Take item
                )
            else:
                dp[i][w] = dp[i-1][w]

    return dp[n][capacity]

# Space optimized to O(W)
def knapsack_01_optimized(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for i in range(len(weights)):
        # Traverse backwards to avoid using same item twice
        for w in range(capacity, weights[i] - 1, -1):
            dp[w] = max(dp[w], dp[w - weights[i]] + values[i])

    return dp[capacity]

# With item tracking
def knapsack_with_items(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i-1] <= w:
                dp[i][w] = max(
                    dp[i-1][w],
                    dp[i-1][w - weights[i-1]] + values[i-1]
                )
            else:
                dp[i][w] = dp[i-1][w]

    # Backtrack to find items
    items = []
    w = capacity
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i-1][w]:
            items.append(i - 1)
            w -= weights[i - 1]

    return dp[n][capacity], items[::-1]
```

## Longest Common Subsequence (LCS)

```python
def lcs_length(s1, s2):
    """Length of longest common subsequence."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    return dp[m][n]

def lcs_string(s1, s2):
    """Return the actual LCS string."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    # Backtrack
    result = []
    i, j = m, n
    while i > 0 and j > 0:
        if s1[i-1] == s2[j-1]:
            result.append(s1[i-1])
            i -= 1
            j -= 1
        elif dp[i-1][j] > dp[i][j-1]:
            i -= 1
        else:
            j -= 1

    return ''.join(reversed(result))
```

## Longest Increasing Subsequence (LIS)

```python
def lis_length(nums):
    """O(n²) DP solution."""
    if not nums:
        return 0

    n = len(nums)
    dp = [1] * n

    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)

def lis_binary_search(nums):
    """O(n log n) solution."""
    from bisect import bisect_left

    if not nums:
        return 0

    tails = []
    for num in nums:
        pos = bisect_left(tails, num)
        if pos == len(tails):
            tails.append(num)
        else:
            tails[pos] = num

    return len(tails)

def lis_sequence(nums):
    """Return actual LIS."""
    from bisect import bisect_left

    if not nums:
        return []

    n = len(nums)
    tails = []
    indices = []
    predecessors = [-1] * n

    for i, num in enumerate(nums):
        pos = bisect_left(tails, num)
        if pos == len(tails):
            tails.append(num)
            indices.append(i)
        else:
            tails[pos] = num
            indices[pos] = i

        if pos > 0:
            predecessors[i] = indices[pos - 1]

    # Reconstruct
    result = []
    idx = indices[-1] if indices else -1
    while idx != -1:
        result.append(nums[idx])
        idx = predecessors[idx]

    return result[::-1]
```

## Edit Distance (Levenshtein)

```python
def edit_distance(s1, s2):
    """Minimum edits to transform s1 into s2."""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    # Base cases
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],     # Delete
                    dp[i][j-1],     # Insert
                    dp[i-1][j-1]    # Replace
                )

    return dp[m][n]

# Space optimized
def edit_distance_optimized(s1, s2):
    m, n = len(s1), len(s2)
    prev = list(range(n + 1))
    curr = [0] * (n + 1)

    for i in range(1, m + 1):
        curr[0] = i
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                curr[j] = prev[j-1]
            else:
                curr[j] = 1 + min(prev[j], curr[j-1], prev[j-1])
        prev, curr = curr, prev

    return prev[n]
```

## Maximum Subarray (Kadane's)

```python
def max_subarray(nums):
    """Find maximum sum contiguous subarray."""
    max_sum = curr_sum = nums[0]

    for num in nums[1:]:
        curr_sum = max(num, curr_sum + num)
        max_sum = max(max_sum, curr_sum)

    return max_sum

def max_subarray_indices(nums):
    """Return max sum and indices."""
    max_sum = curr_sum = nums[0]
    start = end = temp_start = 0

    for i in range(1, len(nums)):
        if nums[i] > curr_sum + nums[i]:
            curr_sum = nums[i]
            temp_start = i
        else:
            curr_sum += nums[i]

        if curr_sum > max_sum:
            max_sum = curr_sum
            start = temp_start
            end = i

    return max_sum, start, end
```

## Matrix Chain Multiplication

```python
def matrix_chain_order(dimensions):
    """Minimum multiplications for matrix chain."""
    n = len(dimensions) - 1
    dp = [[0] * n for _ in range(n)]

    # Length of chain
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                cost = (dp[i][k] + dp[k+1][j] +
                        dimensions[i] * dimensions[k+1] * dimensions[j+1])
                dp[i][j] = min(dp[i][j], cost)

    return dp[0][n-1]
```

## House Robber

```python
def rob(nums):
    """Maximum money without robbing adjacent houses."""
    if not nums:
        return 0
    if len(nums) <= 2:
        return max(nums)

    dp = [0] * len(nums)
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])

    for i in range(2, len(nums)):
        dp[i] = max(dp[i-1], dp[i-2] + nums[i])

    return dp[-1]

# Space optimized
def rob_optimized(nums):
    prev, curr = 0, 0
    for num in nums:
        prev, curr = curr, max(curr, prev + num)
    return curr

# Circular houses (House Robber II)
def rob_circular(nums):
    if len(nums) == 1:
        return nums[0]
    return max(rob_optimized(nums[:-1]), rob_optimized(nums[1:]))
```

## Summary

| Problem | Time | Space | Key Idea |
|---------|------|-------|----------|
| Fibonacci | O(n) | O(1) | Store last two values |
| Coin Change | O(n×m) | O(n) | Min coins for each amount |
| 0/1 Knapsack | O(n×W) | O(W) | Take or skip each item |
| LCS | O(m×n) | O(n) | Match or skip character |
| LIS | O(n log n) | O(n) | Binary search + patience |
| Edit Distance | O(m×n) | O(n) | Insert, delete, or replace |
| Max Subarray | O(n) | O(1) | Kadane's algorithm |
