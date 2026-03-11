---
sidebar_position: 1
---

# OS Module

The `os` module provides functions for interacting with the operating system.

## Importing

```python
import os
from os import path
```

## Current Directory

```python
# Get current working directory
os.getcwd()  # '/home/user/project'

# Change directory
os.chdir('/path/to/directory')
os.chdir('..')  # Parent directory
```

## Directory Operations

```python
# List directory contents
os.listdir()                  # Current directory
os.listdir('/path/to/dir')    # Specific directory

# Create directory
os.mkdir('new_folder')               # Single directory
os.makedirs('path/to/nested/folder') # Create nested directories
os.makedirs('folder', exist_ok=True) # Don't error if exists

# Remove directory
os.rmdir('empty_folder')             # Only empty directories
os.removedirs('path/to/nested')      # Remove nested empty dirs

# Remove directory with contents
import shutil
shutil.rmtree('folder_with_files')

# Check if directory exists
os.path.isdir('/path/to/dir')
```

## File Operations

```python
# Rename/move file
os.rename('old_name.txt', 'new_name.txt')
os.rename('file.txt', 'folder/file.txt')  # Move

# Remove file
os.remove('file.txt')
os.unlink('file.txt')  # Same as remove

# Check if file exists
os.path.isfile('/path/to/file')
os.path.exists('/path/to/file_or_dir')

# Get file size
os.path.getsize('file.txt')  # In bytes

# Get file stats
stats = os.stat('file.txt')
stats.st_size      # Size in bytes
stats.st_mtime     # Modification time
stats.st_ctime     # Creation time
stats.st_atime     # Access time
```

## Path Operations

```python
# Join paths (cross-platform)
os.path.join('folder', 'subfolder', 'file.txt')
# Windows: 'folder\\subfolder\\file.txt'
# Unix: 'folder/subfolder/file.txt'

# Split path
os.path.split('/path/to/file.txt')      # ('/path/to', 'file.txt')
os.path.dirname('/path/to/file.txt')    # '/path/to'
os.path.basename('/path/to/file.txt')   # 'file.txt'

# File extension
os.path.splitext('file.txt')            # ('file', '.txt')
os.path.splitext('archive.tar.gz')      # ('archive.tar', '.gz')

# Absolute path
os.path.abspath('file.txt')             # Full path
os.path.realpath('link')                # Resolve symlinks

# Normalize path
os.path.normpath('/path//to/../file')   # '/path/file'

# Common prefix
os.path.commonpath(['/a/b/c', '/a/b/d']) # '/a/b'

# Expand user
os.path.expanduser('~/documents')       # '/home/user/documents'

# Expand variables
os.path.expandvars('$HOME/documents')   # '/home/user/documents'
```

## Walking Directory Trees

```python
# Walk through directory
for root, dirs, files in os.walk('/path/to/start'):
    print(f'Directory: {root}')
    for d in dirs:
        print(f'  Subdir: {d}')
    for f in files:
        print(f'  File: {f}')

# Find all Python files
python_files = []
for root, dirs, files in os.walk('.'):
    for file in files:
        if file.endswith('.py'):
            python_files.append(os.path.join(root, file))

# Exclude directories
for root, dirs, files in os.walk('.'):
    dirs[:] = [d for d in dirs if d != '__pycache__']  # Modify in-place
    # Process files...
```

## Environment Variables

```python
# Get environment variable
os.environ.get('HOME')
os.environ.get('API_KEY', 'default_value')
os.getenv('PATH')

# Set environment variable (current process only)
os.environ['MY_VAR'] = 'value'

# Check if variable exists
'MY_VAR' in os.environ

# Get all environment variables
dict(os.environ)

# Remove environment variable
del os.environ['MY_VAR']
os.environ.pop('MY_VAR', None)  # Don't error if missing
```

## System Information

```python
# Operating system name
os.name  # 'posix' (Linux/Mac), 'nt' (Windows)

# Detailed platform info
import platform
platform.system()       # 'Linux', 'Windows', 'Darwin'
platform.release()      # '5.4.0-42-generic'
platform.machine()      # 'x86_64'
platform.processor()    # 'x86_64'

# Path separator
os.sep           # '/' on Unix, '\\' on Windows
os.pathsep       # ':' on Unix, ';' on Windows
os.linesep       # '\n' on Unix, '\r\n' on Windows

# CPU count
os.cpu_count()   # Number of CPUs
```

## Process Management

```python
# Get process ID
os.getpid()      # Current process ID
os.getppid()     # Parent process ID

# Run system command (not recommended, use subprocess)
os.system('ls -la')

# Execute program (replaces current process)
os.execvp('python', ['python', 'script.py'])
```

## Permissions

```python
# Check access
os.access('file.txt', os.R_OK)  # Readable
os.access('file.txt', os.W_OK)  # Writable
os.access('file.txt', os.X_OK)  # Executable
os.access('file.txt', os.F_OK)  # Exists

# Change permissions (Unix)
os.chmod('file.txt', 0o755)     # rwxr-xr-x
os.chmod('file.txt', 0o644)     # rw-r--r--

# Change owner (Unix)
os.chown('file.txt', uid, gid)
```

## Temporary Files

```python
import tempfile

# Temporary directory
temp_dir = tempfile.gettempdir()  # System temp directory

# Create temporary file
fd, path = tempfile.mkstemp()
os.close(fd)

# Create temporary directory
temp_dir = tempfile.mkdtemp()

# Context manager (auto-cleanup)
with tempfile.NamedTemporaryFile(delete=False) as f:
    f.write(b'Hello')
    print(f.name)

with tempfile.TemporaryDirectory() as d:
    print(d)  # Directory deleted on exit
```

## Useful Patterns

```python
# Safe file operations
def safe_remove(filepath):
    try:
        os.remove(filepath)
    except FileNotFoundError:
        pass

# Create directory if not exists
def ensure_dir(directory):
    os.makedirs(directory, exist_ok=True)

# Get all files with extension
def find_files(directory, extension):
    return [
        os.path.join(root, file)
        for root, _, files in os.walk(directory)
        for file in files
        if file.endswith(extension)
    ]

# Get directory size
def get_dir_size(path):
    total = 0
    for root, dirs, files in os.walk(path):
        for file in files:
            total += os.path.getsize(os.path.join(root, file))
    return total
```

## pathlib Alternative

```python
from pathlib import Path

# Path operations
p = Path('/path/to/file.txt')
p.name           # 'file.txt'
p.stem           # 'file'
p.suffix         # '.txt'
p.parent         # Path('/path/to')
p.exists()       # True/False
p.is_file()      # True/False
p.is_dir()       # True/False

# Create paths
p = Path.home() / 'documents' / 'file.txt'
p = Path.cwd() / 'data'

# List directory
list(Path('.').iterdir())
list(Path('.').glob('*.py'))
list(Path('.').rglob('*.py'))  # Recursive

# File operations
p.mkdir(parents=True, exist_ok=True)
p.unlink()       # Delete file
p.rmdir()        # Delete empty directory
p.rename('new_name')
p.read_text()    # Read file content
p.write_text('content')  # Write file
```

## Summary

| Function | Description |
|----------|-------------|
| `os.getcwd()` | Get current directory |
| `os.chdir()` | Change directory |
| `os.listdir()` | List directory contents |
| `os.mkdir()` | Create directory |
| `os.makedirs()` | Create nested directories |
| `os.remove()` | Delete file |
| `os.rmdir()` | Delete empty directory |
| `os.rename()` | Rename/move file |
| `os.path.join()` | Join paths |
| `os.path.exists()` | Check if path exists |
| `os.path.isfile()` | Check if file |
| `os.path.isdir()` | Check if directory |
| `os.environ` | Environment variables |
| `os.walk()` | Walk directory tree |
