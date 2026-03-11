---
sidebar_position: 6
---

# Searching Algorithms

Common searching algorithms and techniques.

## Binary Search

```python
def binary_search(arr, target):
    """Find target in sorted array."""
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2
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

    mid = left + (right - left) // 2

    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)
```

## Binary Search Variations

```python
def lower_bound(arr, target):
    """Find first position where target could be inserted."""
    left, right = 0, len(arr)

    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid

    return left

def upper_bound(arr, target):
    """Find first position where element > target."""
    left, right = 0, len(arr)

    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] <= target:
            left = mid + 1
        else:
            right = mid

    return left

def first_occurrence(arr, target):
    """Find index of first occurrence."""
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            result = mid
            right = mid - 1  # Keep searching left
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result

def last_occurrence(arr, target):
    """Find index of last occurrence."""
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            result = mid
            left = mid + 1  # Keep searching right
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result

def count_occurrences(arr, target):
    """Count occurrences using binary search."""
    first = first_occurrence(arr, target)
    if first == -1:
        return 0
    last = last_occurrence(arr, target)
    return last - first + 1
```

## Search in Rotated Array

```python
def search_rotated(nums, target):
    """Search in rotated sorted array."""
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            return mid

        # Left half is sorted
        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        # Right half is sorted
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1

    return -1

def find_rotation_point(nums):
    """Find index of minimum element (rotation point)."""
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > nums[right]:
            left = mid + 1
        else:
            right = mid

    return left
```

## Search in 2D Matrix

```python
def search_matrix(matrix, target):
    """Search in row-wise and column-wise sorted matrix."""
    if not matrix or not matrix[0]:
        return False

    rows, cols = len(matrix), len(matrix[0])
    row, col = 0, cols - 1

    while row < rows and col >= 0:
        if matrix[row][col] == target:
            return True
        elif matrix[row][col] > target:
            col -= 1
        else:
            row += 1

    return False

def search_matrix_binary(matrix, target):
    """Treat matrix as flattened sorted array."""
    if not matrix or not matrix[0]:
        return False

    rows, cols = len(matrix), len(matrix[0])
    left, right = 0, rows * cols - 1

    while left <= right:
        mid = left + (right - left) // 2
        row, col = mid // cols, mid % cols

        if matrix[row][col] == target:
            return True
        elif matrix[row][col] < target:
            left = mid + 1
        else:
            right = mid - 1

    return False
```

## Peak Finding

```python
def find_peak_element(nums):
    """Find any local maximum."""
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > nums[mid + 1]:
            right = mid
        else:
            left = mid + 1

    return left

def find_peak_2d(matrix):
    """Find peak in 2D matrix."""
    def find_max_in_col(col):
        max_row = 0
        for i in range(len(matrix)):
            if matrix[i][col] > matrix[max_row][col]:
                max_row = i
        return max_row

    left, right = 0, len(matrix[0]) - 1

    while left <= right:
        mid = left + (right - left) // 2
        max_row = find_max_in_col(mid)

        left_val = matrix[max_row][mid - 1] if mid > 0 else float('-inf')
        right_val = matrix[max_row][mid + 1] if mid < len(matrix[0]) - 1 else float('-inf')

        if matrix[max_row][mid] >= left_val and matrix[max_row][mid] >= right_val:
            return (max_row, mid)
        elif left_val > matrix[max_row][mid]:
            right = mid - 1
        else:
            left = mid + 1

    return None
```

## Binary Search on Answer

```python
def sqrt_int(x):
    """Integer square root."""
    if x < 2:
        return x

    left, right = 1, x // 2

    while left <= right:
        mid = left + (right - left) // 2
        square = mid * mid

        if square == x:
            return mid
        elif square < x:
            left = mid + 1
        else:
            right = mid - 1

    return right

def min_eating_speed(piles, h):
    """Minimum speed to eat all piles in h hours."""
    def can_finish(speed):
        hours = sum((pile + speed - 1) // speed for pile in piles)
        return hours <= h

    left, right = 1, max(piles)

    while left < right:
        mid = left + (right - left) // 2
        if can_finish(mid):
            right = mid
        else:
            left = mid + 1

    return left

def ship_packages(weights, days):
    """Minimum capacity to ship all in days."""
    def can_ship(capacity):
        day_count = 1
        current = 0
        for w in weights:
            if current + w > capacity:
                day_count += 1
                current = 0
            current += w
        return day_count <= days

    left = max(weights)
    right = sum(weights)

    while left < right:
        mid = left + (right - left) // 2
        if can_ship(mid):
            right = mid
        else:
            left = mid + 1

    return left
```

## Python bisect Module

```python
import bisect

arr = [1, 3, 5, 5, 5, 7, 9]

# Find insertion point
bisect.bisect_left(arr, 5)   # 2 (first 5)
bisect.bisect_right(arr, 5)  # 5 (after last 5)
bisect.bisect(arr, 5)        # Same as bisect_right

# Insert and maintain sorted order
bisect.insort_left(arr, 4)   # Insert 4, arr sorted
bisect.insort_right(arr, 6)  # Insert 6, arr sorted

# Find element
def binary_search_bisect(arr, target):
    idx = bisect.bisect_left(arr, target)
    if idx < len(arr) and arr[idx] == target:
        return idx
    return -1

# Count occurrences
def count_bisect(arr, target):
    left = bisect.bisect_left(arr, target)
    right = bisect.bisect_right(arr, target)
    return right - left
```

## Summary

| Algorithm | Complexity | Use Case |
|-----------|------------|----------|
| Binary Search | O(log n) | Find exact element in sorted array |
| Lower/Upper Bound | O(log n) | Find insertion point |
| Search Rotated | O(log n) | Handle rotated sorted arrays |
| 2D Matrix Search | O(m + n) | Sorted matrix search |
| Binary Search on Answer | O(log(range) × check) | Optimization problems |
| Peak Finding | O(log n) | Find local maximum |

### Binary Search Template

```python
# Template for finding left boundary
def binary_search_left(condition):
    left, right = min_val, max_val
    while left < right:
        mid = left + (right - left) // 2
        if condition(mid):
            right = mid
        else:
            left = mid + 1
    return left

# Template for finding right boundary
def binary_search_right(condition):
    left, right = min_val, max_val
    while left < right:
        mid = left + (right - left + 1) // 2  # Round up
        if condition(mid):
            left = mid
        else:
            right = mid - 1
    return left
```
