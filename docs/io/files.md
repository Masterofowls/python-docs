---
sidebar_position: 2
---

# File Handling

Python provides powerful tools for reading and writing files.

## Opening Files

```python
# Basic open
file = open("file.txt", "r")  # Open for reading
content = file.read()
file.close()

# Better: use context manager (auto-closes)
with open("file.txt", "r") as file:
    content = file.read()
# File automatically closed here

# File modes
# "r"  - Read (default)
# "w"  - Write (creates new or truncates)
# "a"  - Append
# "x"  - Exclusive create (fails if exists)
# "b"  - Binary mode
# "t"  - Text mode (default)
# "+"  - Read and write

# Examples
open("file.txt", "r")   # Read text
open("file.txt", "w")   # Write text
open("file.txt", "a")   # Append text
open("file.bin", "rb")  # Read binary
open("file.bin", "wb")  # Write binary
open("file.txt", "r+")  # Read and write
```

## Reading Files

```python
# Read entire file
with open("file.txt") as f:
    content = f.read()

# Read with explicit encoding
with open("file.txt", encoding="utf-8") as f:
    content = f.read()

# Read line by line
with open("file.txt") as f:
    for line in f:
        print(line.strip())  # Remove trailing newline

# Read all lines into list
with open("file.txt") as f:
    lines = f.readlines()        # Includes newlines
    lines = f.read().splitlines() # Without newlines

# Read specific amount
with open("file.txt") as f:
    chunk = f.read(100)  # Read 100 characters
    line = f.readline()  # Read one line
```

## Writing Files

```python
# Write string
with open("output.txt", "w") as f:
    f.write("Hello, World!\n")
    f.write("Another line\n")

# Write multiple lines
lines = ["Line 1", "Line 2", "Line 3"]
with open("output.txt", "w") as f:
    f.writelines(line + "\n" for line in lines)

# Append to file
with open("output.txt", "a") as f:
    f.write("Appended text\n")

# Print to file
with open("output.txt", "w") as f:
    print("Hello", "World", file=f)
    print("Another line", file=f)
```

## File Position

```python
with open("file.txt", "r+") as f:
    # Get current position
    position = f.tell()

    # Move to position
    f.seek(0)       # Beginning
    f.seek(10)      # Byte 10
    f.seek(0, 2)    # End of file
    f.seek(-10, 2)  # 10 bytes before end

    # Read from position
    f.seek(0)
    first_line = f.readline()
```

## Binary Files

```python
# Read binary
with open("image.png", "rb") as f:
    data = f.read()

# Write binary
with open("output.bin", "wb") as f:
    f.write(b"\x00\x01\x02\x03")

# Copy binary file
with open("source.bin", "rb") as src:
    with open("dest.bin", "wb") as dst:
        dst.write(src.read())

# Read binary in chunks
with open("large_file.bin", "rb") as f:
    while True:
        chunk = f.read(8192)  # 8KB chunks
        if not chunk:
            break
        process(chunk)
```

## Working with Paths

```python
from pathlib import Path

# Create path
path = Path("folder/file.txt")
path = Path.home() / "documents" / "file.txt"

# Check existence
path.exists()
path.is_file()
path.is_dir()

# Get info
path.name       # "file.txt"
path.stem       # "file"
path.suffix     # ".txt"
path.parent     # Path("folder")

# Read/write (pathlib)
content = path.read_text()
path.write_text("content")
data = path.read_bytes()
path.write_bytes(b"\x00\x01")

# Create directories
path.parent.mkdir(parents=True, exist_ok=True)

# Iterate directory
for file in Path(".").iterdir():
    print(file)

# Glob patterns
for py_file in Path(".").glob("**/*.py"):
    print(py_file)
```

## Common Patterns

### Process File Line by Line

```python
def process_file(filename):
    with open(filename) as f:
        for line_num, line in enumerate(f, 1):
            line = line.strip()
            if line:  # Skip empty lines
                yield line_num, line

for num, line in process_file("data.txt"):
    print(f"{num}: {line}")
```

### Read/Write JSON

```python
import json

# Read JSON
with open("data.json") as f:
    data = json.load(f)

# Write JSON
with open("output.json", "w") as f:
    json.dump(data, f, indent=2)

# Pretty print
json.dump(data, f, indent=2, sort_keys=True)
```

### Read/Write CSV

```python
import csv

# Read CSV
with open("data.csv") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(row["name"], row["age"])

# Write CSV
with open("output.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerow({"name": "Alice", "age": 30})
```

### Safe File Operations

```python
import shutil
from pathlib import Path

# Atomic write (write to temp, then rename)
def safe_write(path, content):
    path = Path(path)
    temp_path = path.with_suffix(".tmp")
    temp_path.write_text(content)
    temp_path.rename(path)

# Backup before overwrite
def write_with_backup(path, content):
    path = Path(path)
    if path.exists():
        backup = path.with_suffix(path.suffix + ".bak")
        shutil.copy(path, backup)
    path.write_text(content)
```

### Temporary Files

```python
import tempfile

# Temporary file (auto-deleted)
with tempfile.NamedTemporaryFile(mode="w", delete=False) as f:
    f.write("temp content")
    temp_path = f.name

# Temporary directory
with tempfile.TemporaryDirectory() as tmpdir:
    # Use tmpdir
    pass
# Directory auto-deleted
```

## Summary

| Operation | Code |
|-----------|------|
| Read all | `f.read()` |
| Read lines | `f.readlines()` |
| Read line | `f.readline()` |
| Write | `f.write(text)` |
| Write lines | `f.writelines(list)` |
| Position | `f.tell()`, `f.seek()` |
| Pathlib read | `Path.read_text()` |
| Pathlib write | `Path.write_text()` |
