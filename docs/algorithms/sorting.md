---
sidebar_position: 1
---

# Sorting Algorithms

Different ways to sort data in Python.

## Built-in Sorting

```python
# sort() - in-place, returns None
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
numbers.sort()
print(numbers)  # [1, 1, 2, 3, 4, 5, 6, 9]

# sorted() - returns new list
original = [3, 1, 4, 1, 5]
sorted_list = sorted(original)
print(original)     # [3, 1, 4, 1, 5] (unchanged)
print(sorted_list)  # [1, 1, 3, 4, 5]

# Reverse sort
numbers.sort(reverse=True)
sorted(numbers, reverse=True)

# Custom key
words = ["banana", "Apple", "cherry"]
sorted(words)                    # ['Apple', 'banana', 'cherry']
sorted(words, key=str.lower)     # ['Apple', 'banana', 'cherry']
sorted(words, key=len)           # ['Apple', 'banana', 'cherry']

# Sort by multiple keys
students = [("Alice", 85), ("Bob", 90), ("Charlie", 85)]
sorted(students, key=lambda x: (-x[1], x[0]))  # Score desc, name asc
```

## Bubble Sort

```python
def bubble_sort(arr):
    """
    O(n²) time, O(1) space
    Repeatedly swap adjacent elements if out of order.
    """
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

# Usage
bubble_sort([64, 34, 25, 12, 22, 11, 90])
```

## Selection Sort

```python
def selection_sort(arr):
    """
    O(n²) time, O(1) space
    Find minimum and place at beginning.
    """
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr
```

## Insertion Sort

```python
def insertion_sort(arr):
    """
    O(n²) time, O(1) space
    Build sorted portion by inserting elements.
    Good for small or nearly sorted arrays.
    """
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr
```

## Merge Sort

```python
def merge_sort(arr):
    """
    O(n log n) time, O(n) space
    Divide and conquer: split, sort, merge.
    """
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result
```

## Quick Sort

```python
def quick_sort(arr):
    """
    O(n log n) average, O(n²) worst time
    O(log n) space
    Partition around pivot.
    """
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)

# In-place version
def quick_sort_inplace(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low < high:
        pivot_idx = partition(arr, low, high)
        quick_sort_inplace(arr, low, pivot_idx - 1)
        quick_sort_inplace(arr, pivot_idx + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1

    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1
```

## Heap Sort

```python
import heapq

def heap_sort(arr):
    """
    O(n log n) time, O(1) space (if in-place)
    Use heap data structure.
    """
    heapq.heapify(arr)
    return [heapq.heappop(arr) for _ in range(len(arr))]

# Manual implementation
def heap_sort_manual(arr):
    n = len(arr)

    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

    return arr

def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)
```

## Counting Sort

```python
def counting_sort(arr):
    """
    O(n + k) time, O(k) space
    k = range of input values
    Works for non-negative integers.
    """
    if not arr:
        return arr

    max_val = max(arr)
    count = [0] * (max_val + 1)

    for num in arr:
        count[num] += 1

    result = []
    for num, freq in enumerate(count):
        result.extend([num] * freq)

    return result
```

## Comparison Summary

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |
| Python's Timsort | O(n) | O(n log n) | O(n log n) | O(n) | Yes |
