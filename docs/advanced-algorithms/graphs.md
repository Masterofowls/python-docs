---
sidebar_position: 1
---

# Graph Algorithms

Common graph algorithms and their implementations in Python.

## Graph Representations

### Adjacency List

```python
# Using dictionary
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}

# Weighted graph
weighted_graph = {
    'A': [('B', 4), ('C', 2)],
    'B': [('A', 4), ('C', 1), ('D', 5)],
    'C': [('A', 2), ('B', 1), ('D', 8)],
    'D': [('B', 5), ('C', 8)]
}

# Using defaultdict
from collections import defaultdict

graph = defaultdict(list)
graph['A'].append('B')
graph['A'].append('C')
```

### Adjacency Matrix

```python
import numpy as np

# Simple adjacency matrix
#     A  B  C  D
# A [[0, 1, 1, 0],
# B  [1, 0, 1, 1],
# C  [1, 1, 0, 0],
# D  [0, 1, 0, 0]]

vertices = ['A', 'B', 'C', 'D']
matrix = [
    [0, 1, 1, 0],
    [1, 0, 1, 1],
    [1, 1, 0, 0],
    [0, 1, 0, 0]
]

# Check if edge exists
def has_edge(u, v):
    i = vertices.index(u)
    j = vertices.index(v)
    return matrix[i][j] == 1
```

## Breadth-First Search (BFS)

```python
from collections import deque

def bfs(graph, start):
    """Traverse graph in breadth-first order."""
    visited = set()
    queue = deque([start])
    result = []

    while queue:
        vertex = queue.popleft()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            queue.extend(n for n in graph[vertex] if n not in visited)

    return result

# Find shortest path (unweighted)
def bfs_shortest_path(graph, start, end):
    if start == end:
        return [start]

    visited = {start}
    queue = deque([(start, [start])])

    while queue:
        vertex, path = queue.popleft()
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                new_path = path + [neighbor]
                if neighbor == end:
                    return new_path
                visited.add(neighbor)
                queue.append((neighbor, new_path))

    return None  # No path found

# Level-order traversal
def bfs_levels(graph, start):
    visited = {start}
    queue = deque([start])
    levels = []

    while queue:
        level_size = len(queue)
        current_level = []
        for _ in range(level_size):
            vertex = queue.popleft()
            current_level.append(vertex)
            for neighbor in graph[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)
        levels.append(current_level)

    return levels
```

## Depth-First Search (DFS)

```python
def dfs_iterative(graph, start):
    """DFS using stack."""
    visited = set()
    stack = [start]
    result = []

    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            stack.extend(n for n in graph[vertex] if n not in visited)

    return result

def dfs_recursive(graph, start, visited=None):
    """DFS using recursion."""
    if visited is None:
        visited = set()

    visited.add(start)
    result = [start]

    for neighbor in graph[start]:
        if neighbor not in visited:
            result.extend(dfs_recursive(graph, neighbor, visited))

    return result

# Find all paths between two nodes
def find_all_paths(graph, start, end, path=[]):
    path = path + [start]

    if start == end:
        return [path]

    paths = []
    for neighbor in graph[start]:
        if neighbor not in path:
            new_paths = find_all_paths(graph, neighbor, end, path)
            paths.extend(new_paths)

    return paths
```

## Dijkstra's Algorithm

```python
import heapq

def dijkstra(graph, start):
    """Find shortest paths from start to all nodes."""
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    predecessors = {node: None for node in graph}

    pq = [(0, start)]

    while pq:
        current_distance, current_node = heapq.heappop(pq)

        if current_distance > distances[current_node]:
            continue

        for neighbor, weight in graph[current_node]:
            distance = current_distance + weight

            if distance < distances[neighbor]:
                distances[neighbor] = distance
                predecessors[neighbor] = current_node
                heapq.heappush(pq, (distance, neighbor))

    return distances, predecessors

def get_shortest_path(predecessors, start, end):
    """Reconstruct path from predecessors."""
    path = []
    current = end

    while current is not None:
        path.append(current)
        current = predecessors[current]

    return path[::-1]

# Usage
graph = {
    'A': [('B', 4), ('C', 2)],
    'B': [('C', 1), ('D', 5)],
    'C': [('D', 8), ('E', 10)],
    'D': [('E', 2)],
    'E': []
}
distances, predecessors = dijkstra(graph, 'A')
path = get_shortest_path(predecessors, 'A', 'E')
```

## Bellman-Ford Algorithm

```python
def bellman_ford(vertices, edges, start):
    """Handle negative weights, detect negative cycles."""
    distances = {v: float('infinity') for v in vertices}
    distances[start] = 0
    predecessors = {v: None for v in vertices}

    # Relax edges V-1 times
    for _ in range(len(vertices) - 1):
        for u, v, weight in edges:
            if distances[u] + weight < distances[v]:
                distances[v] = distances[u] + weight
                predecessors[v] = u

    # Check for negative cycles
    for u, v, weight in edges:
        if distances[u] + weight < distances[v]:
            raise ValueError("Graph contains negative cycle")

    return distances, predecessors
```

## Topological Sort

```python
from collections import deque

def topological_sort_kahn(graph):
    """Kahn's algorithm for topological sort."""
    # Calculate in-degrees
    in_degree = {node: 0 for node in graph}
    for node in graph:
        for neighbor in graph[node]:
            in_degree[neighbor] = in_degree.get(neighbor, 0) + 1

    # Find nodes with no incoming edges
    queue = deque([node for node in graph if in_degree[node] == 0])
    result = []

    while queue:
        node = queue.popleft()
        result.append(node)

        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    if len(result) != len(graph):
        raise ValueError("Graph has a cycle")

    return result

def topological_sort_dfs(graph):
    """DFS-based topological sort."""
    visited = set()
    result = []

    def dfs(node):
        visited.add(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                dfs(neighbor)
        result.append(node)

    for node in graph:
        if node not in visited:
            dfs(node)

    return result[::-1]
```

## Cycle Detection

```python
def has_cycle_undirected(graph):
    """Detect cycle in undirected graph."""
    visited = set()

    def dfs(node, parent):
        visited.add(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                if dfs(neighbor, node):
                    return True
            elif neighbor != parent:
                return True
        return False

    for node in graph:
        if node not in visited:
            if dfs(node, None):
                return True
    return False

def has_cycle_directed(graph):
    """Detect cycle in directed graph."""
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {node: WHITE for node in graph}

    def dfs(node):
        color[node] = GRAY
        for neighbor in graph[node]:
            if color[neighbor] == GRAY:
                return True
            if color[neighbor] == WHITE and dfs(neighbor):
                return True
        color[node] = BLACK
        return False

    for node in graph:
        if color[node] == WHITE:
            if dfs(node):
                return True
    return False
```

## Connected Components

```python
def find_connected_components(graph):
    """Find all connected components in undirected graph."""
    visited = set()
    components = []

    def dfs(node, component):
        visited.add(node)
        component.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                dfs(neighbor, component)

    for node in graph:
        if node not in visited:
            component = []
            dfs(node, component)
            components.append(component)

    return components

def count_connected_components(graph):
    return len(find_connected_components(graph))
```

## Minimum Spanning Tree (Kruskal's)

```python
class UnionFind:
    def __init__(self, vertices):
        self.parent = {v: v for v in vertices}
        self.rank = {v: 0 for v in vertices}

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return False
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        return True

def kruskal(vertices, edges):
    """Find minimum spanning tree."""
    # Sort edges by weight
    edges = sorted(edges, key=lambda e: e[2])
    uf = UnionFind(vertices)
    mst = []
    total_weight = 0

    for u, v, weight in edges:
        if uf.union(u, v):
            mst.append((u, v, weight))
            total_weight += weight
            if len(mst) == len(vertices) - 1:
                break

    return mst, total_weight
```

## Summary

| Algorithm | Time Complexity | Use Case |
|-----------|-----------------|----------|
| BFS | O(V + E) | Shortest path (unweighted), level traversal |
| DFS | O(V + E) | Path finding, cycle detection, topological sort |
| Dijkstra | O((V + E) log V) | Shortest path (weighted, positive) |
| Bellman-Ford | O(V × E) | Shortest path (negative weights) |
| Kruskal | O(E log E) | Minimum spanning tree |
| Topological Sort | O(V + E) | Task scheduling, dependency resolution |
