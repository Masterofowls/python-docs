---
sidebar_position: 4
---

# Standard Library

Python's standard library provides many useful modules out of the box.

## File System

```python
# os - Operating system interface
import os

os.getcwd()                    # Current directory
os.listdir(".")                # List directory contents
os.makedirs("path/to/dir", exist_ok=True)
os.path.exists("file.txt")     # Check if exists
os.path.join("path", "to", "file")
os.environ["HOME"]             # Environment variables

# pathlib - Object-oriented paths (preferred)
from pathlib import Path

path = Path(".")
path.cwd()                     # Current directory
list(path.iterdir())           # List directory
path.mkdir(parents=True, exist_ok=True)
path.exists()
path / "subdir" / "file.txt"   # Join paths
path.read_text()               # Read file content
path.write_text("content")     # Write to file

# shutil - High-level file operations
import shutil

shutil.copy("src", "dst")      # Copy file
shutil.copytree("src", "dst")  # Copy directory
shutil.rmtree("dir")           # Remove directory
shutil.move("src", "dst")      # Move/rename
```

## Data Handling

```python
# json - JSON encoding/decoding
import json

data = {"name": "Alice", "age": 30}
json_str = json.dumps(data)              # To JSON string
json.dump(data, open("file.json", "w"))  # To file

data = json.loads(json_str)              # From string
data = json.load(open("file.json"))      # From file

# csv - CSV files
import csv

# Read
with open("data.csv") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"])

# Write
with open("output.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerow({"name": "Alice", "age": 30})

# pickle - Python object serialization
import pickle

data = {"key": [1, 2, 3]}
pickle.dump(data, open("data.pkl", "wb"))
data = pickle.load(open("data.pkl", "rb"))
```

## Date and Time

```python
from datetime import datetime, date, time, timedelta

# Current date/time
now = datetime.now()
today = date.today()

# Create date/time
dt = datetime(2024, 1, 15, 10, 30, 0)
d = date(2024, 1, 15)

# Formatting
now.strftime("%Y-%m-%d %H:%M:%S")  # "2024-01-15 10:30:00"
now.strftime("%B %d, %Y")          # "January 15, 2024"

# Parsing
datetime.strptime("2024-01-15", "%Y-%m-%d")

# Arithmetic
tomorrow = today + timedelta(days=1)
diff = datetime(2024, 12, 31) - now

# time module
import time

time.time()           # Unix timestamp
time.sleep(1)         # Sleep 1 second
```

## Collections

```python
from collections import (
    Counter, defaultdict, OrderedDict,
    deque, namedtuple, ChainMap
)

# Counter - count occurrences
counter = Counter("abracadabra")
counter.most_common(2)  # [('a', 5), ('b', 2)]

# defaultdict - dict with default factory
dd = defaultdict(list)
dd["key"].append(1)  # No KeyError

# deque - double-ended queue
dq = deque([1, 2, 3])
dq.appendleft(0)
dq.popleft()

# namedtuple - lightweight class
Point = namedtuple("Point", ["x", "y"])
p = Point(10, 20)
p.x, p.y
```

## Itertools

```python
from itertools import (
    chain, cycle, repeat, count,
    islice, groupby, permutations, combinations
)

# Chain iterables
list(chain([1, 2], [3, 4]))  # [1, 2, 3, 4]

# Cycle infinitely
c = cycle("AB")
[next(c) for _ in range(4)]  # ['A', 'B', 'A', 'B']

# Count infinitely
c = count(10, 2)
[next(c) for _ in range(4)]  # [10, 12, 14, 16]

# Combinations and permutations
list(combinations("ABC", 2))  # [('A','B'), ('A','C'), ('B','C')]
list(permutations("AB"))      # [('A','B'), ('B','A')]

# Group by
data = [("a", 1), ("a", 2), ("b", 3)]
for key, group in groupby(data, key=lambda x: x[0]):
    print(key, list(group))
```

## Regular Expressions

```python
import re

# Match/search
re.match(r"\d+", "123abc")   # Match at start
re.search(r"\d+", "abc123")  # Search anywhere
re.findall(r"\d+", "1a2b3")  # Find all: ["1", "2", "3"]

# Replace
re.sub(r"\d+", "X", "a1b2c3")  # "aXbXcX"

# Compile for reuse
pattern = re.compile(r"(\w+)@(\w+)\.(\w+)")
match = pattern.search("email@example.com")
match.groups()  # ('email', 'example', 'com')

# Common patterns
r"\d+"          # One or more digits
r"\w+"          # Word characters
r"\s+"          # Whitespace
r"[a-zA-Z]+"    # Letters only
r"^start"       # Start of string
r"end$"         # End of string
```

## Logging

```python
import logging

# Basic usage
logging.basicConfig(level=logging.INFO)
logging.debug("Debug message")
logging.info("Info message")
logging.warning("Warning message")
logging.error("Error message")

# Custom logger
logger = logging.getLogger(__name__)
logger.setLevel(logging.DEBUG)

handler = logging.FileHandler("app.log")
handler.setFormatter(logging.Formatter(
    "%(asctime)s - %(name)s - %(levelname)s - %(message)s"
))
logger.addHandler(handler)

logger.info("Application started")
```

## Concurrent Execution

```python
# threading - Thread-based parallelism
import threading

def worker():
    print("Working...")

thread = threading.Thread(target=worker)
thread.start()
thread.join()

# concurrent.futures - High-level interface
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

with ThreadPoolExecutor(max_workers=4) as executor:
    results = executor.map(process_item, items)

# asyncio - Async I/O
import asyncio

async def main():
    await asyncio.sleep(1)
    print("Done")

asyncio.run(main())
```

## HTTP Requests

```python
import urllib.request
import urllib.parse

# GET request
response = urllib.request.urlopen("https://api.example.com/data")
data = response.read().decode("utf-8")

# POST request
data = urllib.parse.urlencode({"key": "value"}).encode()
req = urllib.request.Request("https://api.example.com/post", data=data)
response = urllib.request.urlopen(req)

# Note: For complex HTTP, use `requests` library
# pip install requests
import requests

response = requests.get("https://api.example.com/data")
data = response.json()

response = requests.post("https://api.example.com/post", json={"key": "value"})
```

## Quick Reference

| Module | Purpose |
|--------|---------|
| `os`, `pathlib` | File system operations |
| `sys` | System-specific parameters |
| `json`, `csv`, `pickle` | Data serialization |
| `datetime`, `time` | Date and time |
| `collections` | Specialized containers |
| `itertools` | Iterator functions |
| `functools` | Higher-order functions |
| `re` | Regular expressions |
| `logging` | Logging facility |
| `threading`, `asyncio` | Concurrency |
| `urllib` | URL handling |
| `math`, `statistics` | Mathematics |
| `random` | Random numbers |
| `hashlib` | Cryptographic hashes |
| `copy` | Object copying |
| `typing` | Type hints |
