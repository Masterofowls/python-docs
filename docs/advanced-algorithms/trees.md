---
sidebar_position: 3
---

# Tree Algorithms

Common tree data structures and algorithms in Python.

## Binary Tree Implementation

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Create tree
#       1
#      / \
#     2   3
#    / \
#   4   5
root = TreeNode(1)
root.left = TreeNode(2)
root.right = TreeNode(3)
root.left.left = TreeNode(4)
root.left.right = TreeNode(5)

# Create from list (level order)
def build_tree(values):
    if not values:
        return None

    root = TreeNode(values[0])
    queue = [root]
    i = 1

    while queue and i < len(values):
        node = queue.pop(0)

        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1

        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1

    return root
```

## Tree Traversals

```python
# Inorder (Left, Root, Right)
def inorder_recursive(root):
    if not root:
        return []
    return inorder_recursive(root.left) + [root.val] + inorder_recursive(root.right)

def inorder_iterative(root):
    result, stack = [], []
    current = root

    while current or stack:
        while current:
            stack.append(current)
            current = current.left
        current = stack.pop()
        result.append(current.val)
        current = current.right

    return result

# Preorder (Root, Left, Right)
def preorder_recursive(root):
    if not root:
        return []
    return [root.val] + preorder_recursive(root.left) + preorder_recursive(root.right)

def preorder_iterative(root):
    if not root:
        return []

    result, stack = [], [root]

    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)

    return result

# Postorder (Left, Right, Root)
def postorder_recursive(root):
    if not root:
        return []
    return postorder_recursive(root.left) + postorder_recursive(root.right) + [root.val]

def postorder_iterative(root):
    if not root:
        return []

    result, stack = [], [root]

    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)

    return result[::-1]

# Level Order (BFS)
def level_order(root):
    if not root:
        return []

    result = []
    queue = [root]

    while queue:
        level_size = len(queue)
        level = []
        for _ in range(level_size):
            node = queue.pop(0)
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)

    return result
```

## Tree Properties

```python
def max_depth(root):
    """Height of tree."""
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

def min_depth(root):
    """Minimum depth to leaf."""
    if not root:
        return 0
    if not root.left:
        return 1 + min_depth(root.right)
    if not root.right:
        return 1 + min_depth(root.left)
    return 1 + min(min_depth(root.left), min_depth(root.right))

def count_nodes(root):
    if not root:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)

def is_balanced(root):
    """Check if height-balanced."""
    def height(node):
        if not node:
            return 0
        left = height(node.left)
        right = height(node.right)
        if left == -1 or right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return height(root) != -1

def is_same_tree(p, q):
    """Check if two trees are identical."""
    if not p and not q:
        return True
    if not p or not q:
        return False
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)

def is_symmetric(root):
    """Check if tree is a mirror of itself."""
    def is_mirror(left, right):
        if not left and not right:
            return True
        if not left or not right:
            return False
        return (left.val == right.val and
                is_mirror(left.left, right.right) and
                is_mirror(left.right, right.left))

    return not root or is_mirror(root.left, root.right)

def diameter(root):
    """Longest path between any two nodes."""
    result = 0

    def height(node):
        nonlocal result
        if not node:
            return 0
        left = height(node.left)
        right = height(node.right)
        result = max(result, left + right)
        return 1 + max(left, right)

    height(root)
    return result
```

## Path Problems

```python
def has_path_sum(root, target):
    """Check if root-to-leaf path with sum exists."""
    if not root:
        return False
    if not root.left and not root.right:
        return root.val == target
    return (has_path_sum(root.left, target - root.val) or
            has_path_sum(root.right, target - root.val))

def path_sum_all(root, target):
    """Find all root-to-leaf paths with sum."""
    result = []

    def dfs(node, remaining, path):
        if not node:
            return
        path.append(node.val)

        if not node.left and not node.right and remaining == node.val:
            result.append(path[:])

        dfs(node.left, remaining - node.val, path)
        dfs(node.right, remaining - node.val, path)
        path.pop()

    dfs(root, target, [])
    return result

def max_path_sum(root):
    """Maximum sum path (can start/end anywhere)."""
    result = float('-inf')

    def max_gain(node):
        nonlocal result
        if not node:
            return 0

        left = max(0, max_gain(node.left))
        right = max(0, max_gain(node.right))

        result = max(result, left + right + node.val)

        return node.val + max(left, right)

    max_gain(root)
    return result
```

## Binary Search Tree (BST)

```python
class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        if not self.root:
            self.root = TreeNode(val)
        else:
            self._insert(self.root, val)

    def _insert(self, node, val):
        if val < node.val:
            if node.left:
                self._insert(node.left, val)
            else:
                node.left = TreeNode(val)
        else:
            if node.right:
                self._insert(node.right, val)
            else:
                node.right = TreeNode(val)

    def search(self, val):
        return self._search(self.root, val)

    def _search(self, node, val):
        if not node or node.val == val:
            return node
        if val < node.val:
            return self._search(node.left, val)
        return self._search(node.right, val)

    def delete(self, val):
        self.root = self._delete(self.root, val)

    def _delete(self, node, val):
        if not node:
            return None

        if val < node.val:
            node.left = self._delete(node.left, val)
        elif val > node.val:
            node.right = self._delete(node.right, val)
        else:
            # Node found
            if not node.left:
                return node.right
            if not node.right:
                return node.left

            # Find inorder successor
            successor = node.right
            while successor.left:
                successor = successor.left
            node.val = successor.val
            node.right = self._delete(node.right, successor.val)

        return node

def is_valid_bst(root, min_val=float('-inf'), max_val=float('inf')):
    """Validate BST."""
    if not root:
        return True
    if root.val <= min_val or root.val >= max_val:
        return False
    return (is_valid_bst(root.left, min_val, root.val) and
            is_valid_bst(root.right, root.val, max_val))

def kth_smallest(root, k):
    """Find kth smallest in BST."""
    stack = []
    current = root
    count = 0

    while current or stack:
        while current:
            stack.append(current)
            current = current.left

        current = stack.pop()
        count += 1
        if count == k:
            return current.val
        current = current.right

    return None
```

## Lowest Common Ancestor (LCA)

```python
def lca_binary_tree(root, p, q):
    """LCA in binary tree."""
    if not root or root == p or root == q:
        return root

    left = lca_binary_tree(root.left, p, q)
    right = lca_binary_tree(root.right, p, q)

    if left and right:
        return root
    return left or right

def lca_bst(root, p, q):
    """LCA in BST (optimized)."""
    while root:
        if p.val < root.val and q.val < root.val:
            root = root.left
        elif p.val > root.val and q.val > root.val:
            root = root.right
        else:
            return root
    return None
```

## Trie (Prefix Tree)

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word):
        node = self._find_node(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._find_node(prefix) is not None

    def _find_node(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return None
            node = node.children[char]
        return node

    def get_words_with_prefix(self, prefix):
        """Get all words with given prefix."""
        result = []
        node = self._find_node(prefix)

        if node:
            self._collect_words(node, prefix, result)

        return result

    def _collect_words(self, node, prefix, result):
        if node.is_end:
            result.append(prefix)
        for char, child in node.children.items():
            self._collect_words(child, prefix + char, result)
```

## Heap / Priority Queue

```python
import heapq

# Min heap
heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 2)
heapq.heappush(heap, 8)
smallest = heapq.heappop(heap)  # 2

# Build heap from list
nums = [5, 2, 8, 1, 9]
heapq.heapify(nums)  # In-place

# Max heap (negate values)
max_heap = []
heapq.heappush(max_heap, -5)
heapq.heappush(max_heap, -2)
largest = -heapq.heappop(max_heap)  # 5

# K largest/smallest
k_largest = heapq.nlargest(3, nums)
k_smallest = heapq.nsmallest(3, nums)

# With custom key
items = [('a', 5), ('b', 2), ('c', 8)]
heapq.nsmallest(2, items, key=lambda x: x[1])
```

## Summary

| Operation | Binary Tree | BST | Comments |
|-----------|-------------|-----|----------|
| Search | O(n) | O(log n) avg | BST is sorted |
| Insert | O(1)* | O(log n) avg | *If position known |
| Delete | O(n) | O(log n) avg | Need to find node |
| Traversal | O(n) | O(n) | Visit all nodes |
| Height | O(n) | O(n) | DFS to find max depth |
| LCA | O(n) | O(log n) | BST can use values |

| Traversal | Order | Use Case |
|-----------|-------|----------|
| Inorder | Left, Root, Right | BST: sorted order |
| Preorder | Root, Left, Right | Copy tree, serialize |
| Postorder | Left, Right, Root | Delete tree, calculate |
| Level Order | By level | BFS, find shortest path |
