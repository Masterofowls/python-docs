---
sidebar_position: 2
---

# Searching Algorithms

Different techniques for finding elements in data structures.

## Linear Search

```python
def linear_search(arr, target):
    """
    O(n) time, O(1) space
    Check each element sequentially.
    """
    for i, element in enumerate(arr):
        if element == target:
            return i
    return -1

# Usage
linear_search([1, 3, 5, 7, 9], 5)  # 2
linear_search([1, 3, 5, 7, 9], 4)  # -1

# Python built-in
try:
    index = [1, 3, 5, 7, 9].index(5)  # 2
except ValueError:
    index = -1

# Using 'in' operator
5 in [1, 3, 5, 7, 9]  # True
```

## Binary Search

```python
def binary_search(arr, target):
    """
    O(log n) time, O(1) space
    Requires sorted array.
    Divide search space in half.
    """
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1

# Recursive version
def binary_search_recursive(arr, target, left=0, right=None):
    if right is None:
        right = len(arr) - 1

    if left > right:
        return -1

    mid = (left + right) // 2

    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)

# Python's bisect module
import bisect

arr = [1, 3, 5, 7, 9]
bisect.bisect_left(arr, 5)   # 2 (insertion point, left of equal)
bisect.bisect_right(arr, 5)  # 3 (insertion point, right of equal)
bisect.insort(arr, 4)        # Insert maintaining order
```

## Binary Search Variations

```python
def find_first_occurrence(arr, target):
    """Find first index of target."""
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            right = mid - 1  # Continue searching left
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result

def find_last_occurrence(arr, target):
    """Find last index of target."""
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            left = mid + 1  # Continue searching right
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result

def count_occurrences(arr, target):
    """Count occurrences of target."""
    first = find_first_occurrence(arr, target)
    if first == -1:
        return 0
    last = find_last_occurrence(arr, target)
    return last - first + 1
```

## Search in Rotated Array

```python
def search_rotated(arr, target):
    """
    Search in a rotated sorted array.
    [4, 5, 6, 7, 0, 1, 2] - rotated at index 3
    """
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid

        # Left half is sorted
        if arr[left] <= arr[mid]:
            if arr[left] <= target < arr[mid]:
                right = mid - 1
            else:
                left = mid + 1
        # Right half is sorted
        else:
            if arr[mid] < target <= arr[right]:
                left = mid + 1
            else:
                right = mid - 1

    return -1
```

## Find Peak Element

```python
def find_peak(arr):
    """
    Find a peak element (greater than neighbors).
    Works on unsorted array.
    """
    left, right = 0, len(arr) - 1

    while left < right:
        mid = (left + right) // 2

        if arr[mid] < arr[mid + 1]:
            left = mid + 1
        else:
            right = mid

    return left
```

## Two Pointers Search

```python
def two_sum_sorted(arr, target):
    """
    Find two numbers that sum to target (sorted array).
    O(n) time, O(1) space.
    """
    left, right = 0, len(arr) - 1

    while left < right:
        current_sum = arr[left] + arr[right]

        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1
        else:
            right -= 1

    return []

# Using hash map (unsorted, O(n) time and space)
def two_sum(arr, target):
    seen = {}
    for i, num in enumerate(arr):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
```

## Jump Search

```python
import math

def jump_search(arr, target):
    """
    O(√n) time, O(1) space
    Jump by fixed steps, then linear search.
    """
    n = len(arr)
    step = int(math.sqrt(n))

    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1

    for i in range(prev, min(step, n)):
        if arr[i] == target:
            return i

    return -1
```

## Interpolation Search

```python
def interpolation_search(arr, target):
    """
    O(log log n) average for uniform distribution.
    O(n) worst case.
    Estimates position based on value.
    """
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            if arr[low] == target:
                return low
            return -1

        # Estimate position
        pos = low + int(
            (target - arr[low]) * (high - low) /
            (arr[high] - arr[low])
        )

        if arr[pos] == target:
            return pos
        elif arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1

    return -1
```

## Summary

| Algorithm | Time | Space | Requirements |
|-----------|------|-------|--------------|
| Linear | O(n) | O(1) | None |
| Binary | O(log n) | O(1) | Sorted |
| Jump | O(√n) | O(1) | Sorted |
| Interpolation | O(log log n) | O(1) | Sorted, uniform |
| Two Pointers | O(n) | O(1) | Sorted |
| Hash Map | O(n) | O(n) | None |
