---
sidebar_position: 5
---

# Sorting Algorithms

Implementation and analysis of common sorting algorithms.

## Quick Reference

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting Sort | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |
| Radix Sort | O(nk) | O(nk) | O(nk) | O(n+k) | Yes |

## Bubble Sort

```python
def bubble_sort(arr):
    """Repeatedly swap adjacent elements if in wrong order."""
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:  # Already sorted
            break
    return arr
```

## Selection Sort

```python
def selection_sort(arr):
    """Find minimum and place at beginning."""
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
    """Insert each element into its correct position."""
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
    """Divide and conquer - split, sort, merge."""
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

# In-place merge sort
def merge_sort_inplace(arr, left=0, right=None):
    if right is None:
        right = len(arr) - 1

    if left < right:
        mid = (left + right) // 2
        merge_sort_inplace(arr, left, mid)
        merge_sort_inplace(arr, mid + 1, right)
        merge_inplace(arr, left, mid, right)

def merge_inplace(arr, left, mid, right):
    left_copy = arr[left:mid + 1]
    right_copy = arr[mid + 1:right + 1]

    i = j = 0
    k = left

    while i < len(left_copy) and j < len(right_copy):
        if left_copy[i] <= right_copy[j]:
            arr[k] = left_copy[i]
            i += 1
        else:
            arr[k] = right_copy[j]
            j += 1
        k += 1

    while i < len(left_copy):
        arr[k] = left_copy[i]
        i += 1
        k += 1

    while j < len(right_copy):
        arr[k] = right_copy[j]
        j += 1
        k += 1
```

## Quick Sort

```python
def quick_sort(arr):
    """Divide and conquer using pivot."""
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)

# In-place quick sort
def quick_sort_inplace(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low < high:
        pivot_idx = partition(arr, low, high)
        quick_sort_inplace(arr, low, pivot_idx - 1)
        quick_sort_inplace(arr, pivot_idx + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1

    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

# Randomized quick sort (better average case)
import random

def quick_sort_random(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low < high:
        # Randomize pivot
        rand_idx = random.randint(low, high)
        arr[rand_idx], arr[high] = arr[high], arr[rand_idx]

        pivot_idx = partition(arr, low, high)
        quick_sort_random(arr, low, pivot_idx - 1)
        quick_sort_random(arr, pivot_idx + 1, high)
```

## Heap Sort

```python
def heap_sort(arr):
    """Build max heap, then extract elements."""
    n = len(arr)

    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Extract elements one by one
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
    """Sort integers in range [0, max]."""
    if not arr:
        return arr

    max_val = max(arr)
    count = [0] * (max_val + 1)

    # Count occurrences
    for num in arr:
        count[num] += 1

    # Reconstruct sorted array
    result = []
    for i, c in enumerate(count):
        result.extend([i] * c)

    return result

# Stable counting sort (for radix sort)
def counting_sort_stable(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10

    # Count occurrences of each digit
    for num in arr:
        index = (num // exp) % 10
        count[index] += 1

    # Cumulative count
    for i in range(1, 10):
        count[i] += count[i - 1]

    # Build output array (backwards for stability)
    for i in range(n - 1, -1, -1):
        index = (arr[i] // exp) % 10
        output[count[index] - 1] = arr[i]
        count[index] -= 1

    for i in range(n):
        arr[i] = output[i]
```

## Radix Sort

```python
def radix_sort(arr):
    """Sort using digit by digit approach."""
    if not arr:
        return arr

    max_val = max(arr)
    exp = 1

    while max_val // exp > 0:
        counting_sort_stable(arr, exp)
        exp *= 10

    return arr
```

## Python Built-in Sorting

```python
# list.sort() - in-place, returns None
nums = [3, 1, 4, 1, 5]
nums.sort()  # nums is now [1, 1, 3, 4, 5]

# sorted() - returns new list
nums = [3, 1, 4, 1, 5]
sorted_nums = sorted(nums)  # nums unchanged

# Reverse order
nums.sort(reverse=True)
sorted(nums, reverse=True)

# Custom key function
words = ['banana', 'apple', 'cherry']
words.sort(key=len)  # Sort by length
sorted(words, key=str.lower)  # Case-insensitive

# Sort by multiple criteria
data = [('Alice', 25), ('Bob', 20), ('Charlie', 25)]
data.sort(key=lambda x: (x[1], x[0]))  # Age, then name

# Sort objects
from dataclasses import dataclass

@dataclass
class Person:
    name: str
    age: int

people = [Person('Alice', 30), Person('Bob', 25)]
people.sort(key=lambda p: p.age)

# Using operator module
from operator import attrgetter, itemgetter

people.sort(key=attrgetter('age'))  # For objects
data.sort(key=itemgetter(1))  # For tuples/lists
```

## Specialized Algorithms

### Quick Select (Kth Element)

```python
def quick_select(arr, k):
    """Find kth smallest element in O(n) average."""
    def partition(left, right, pivot_idx):
        pivot = arr[pivot_idx]
        arr[pivot_idx], arr[right] = arr[right], arr[pivot_idx]
        store_idx = left

        for i in range(left, right):
            if arr[i] < pivot:
                arr[i], arr[store_idx] = arr[store_idx], arr[i]
                store_idx += 1

        arr[store_idx], arr[right] = arr[right], arr[store_idx]
        return store_idx

    def select(left, right, k):
        if left == right:
            return arr[left]

        pivot_idx = random.randint(left, right)
        pivot_idx = partition(left, right, pivot_idx)

        if k == pivot_idx:
            return arr[k]
        elif k < pivot_idx:
            return select(left, pivot_idx - 1, k)
        else:
            return select(pivot_idx + 1, right, k)

    return select(0, len(arr) - 1, k - 1)
```

### Dutch National Flag (3-way Partition)

```python
def dutch_national_flag(arr, pivot):
    """Partition into <pivot, ==pivot, >pivot in O(n)."""
    low, mid, high = 0, 0, len(arr) - 1

    while mid <= high:
        if arr[mid] < pivot:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] > pivot:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
        else:
            mid += 1

    return arr

# Sort array of 0s, 1s, 2s
def sort_colors(nums):
    dutch_national_flag(nums, 1)
```

## When to Use What

```python
# Use built-in sort() for most cases - it's highly optimized (Timsort)

# Use counting/radix sort when:
# - Elements are integers in known range
# - Need O(n) time complexity

# Use quick sort when:
# - Average case matters more than worst case
# - Memory is limited (in-place)

# Use merge sort when:
# - Stability is required
# - Linked lists (no random access)

# Use heap sort when:
# - Need guaranteed O(n log n)
# - Memory is very limited

# Use insertion sort when:
# - Array is small (<10-50 elements)
# - Array is nearly sorted
```
