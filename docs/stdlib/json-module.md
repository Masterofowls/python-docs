---
sidebar_position: 2
---

# JSON Module

The `json` module provides functions for encoding and decoding JSON data.

## Importing

```python
import json
```

## Basic Operations

### Parse JSON String (Decode)

```python
# Parse JSON string to Python object
json_string = '{"name": "Alice", "age": 30}'
data = json.loads(json_string)
print(data)  # {'name': 'Alice', 'age': 30}
print(data['name'])  # 'Alice'

# Parse JSON array
json_array = '[1, 2, 3, 4, 5]'
numbers = json.loads(json_array)
print(numbers)  # [1, 2, 3, 4, 5]
```

### Create JSON String (Encode)

```python
# Convert Python object to JSON string
data = {'name': 'Bob', 'age': 25, 'active': True}
json_string = json.dumps(data)
print(json_string)  # '{"name": "Bob", "age": 25, "active": true}'

# Pretty print
json_pretty = json.dumps(data, indent=2)
print(json_pretty)
# {
#   "name": "Bob",
#   "age": 25,
#   "active": true
# }

# Sort keys
json_sorted = json.dumps(data, sort_keys=True)
```

## File Operations

### Read JSON File

```python
# Load JSON from file
with open('data.json', 'r') as f:
    data = json.load(f)

# With encoding
with open('data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
```

### Write JSON File

```python
# Save to JSON file
data = {'users': [{'name': 'Alice'}, {'name': 'Bob'}]}

with open('data.json', 'w') as f:
    json.dump(data, f)

# Pretty formatted
with open('data.json', 'w') as f:
    json.dump(data, f, indent=2)

# With encoding
with open('data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
```

## Formatting Options

```python
data = {'name': 'Alice', 'city': 'New York'}

# Indent (pretty print)
json.dumps(data, indent=2)
json.dumps(data, indent=4)
json.dumps(data, indent='\t')  # Tab indent

# Sort keys alphabetically
json.dumps(data, sort_keys=True)

# Separators (compact)
json.dumps(data, separators=(',', ':'))  # No spaces
# '{"name":"Alice","city":"New York"}'

# Default separators
json.dumps(data, separators=(', ', ': '))  # With spaces

# Ensure ASCII (escape non-ASCII characters)
json.dumps({'city': 'München'}, ensure_ascii=True)
# '{"city": "M\\u00fcnchen"}'

json.dumps({'city': 'München'}, ensure_ascii=False)
# '{"city": "München"}'
```

## Data Type Mapping

| JSON Type | Python Type |
|-----------|-------------|
| object | dict |
| array | list |
| string | str |
| number (int) | int |
| number (float) | float |
| true | True |
| false | False |
| null | None |

```python
# All JSON types
data = {
    "string": "hello",
    "number": 42,
    "float": 3.14,
    "boolean": True,
    "null": None,
    "array": [1, 2, 3],
    "object": {"nested": "value"}
}

json_str = json.dumps(data)
```

## Custom Encoding

### Handle Non-JSON Types

```python
import json
from datetime import datetime, date
from decimal import Decimal
import uuid

# Custom encoder class
class CustomEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, datetime):
            return obj.isoformat()
        if isinstance(obj, date):
            return obj.isoformat()
        if isinstance(obj, Decimal):
            return float(obj)
        if isinstance(obj, uuid.UUID):
            return str(obj)
        if isinstance(obj, set):
            return list(obj)
        if isinstance(obj, bytes):
            return obj.decode('utf-8')
        return super().default(obj)

# Usage
data = {
    'created': datetime.now(),
    'date': date.today(),
    'price': Decimal('19.99'),
    'id': uuid.uuid4(),
    'tags': {'python', 'json'}
}

json_str = json.dumps(data, cls=CustomEncoder)

# Using default function
def serialize(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    if isinstance(obj, set):
        return list(obj)
    raise TypeError(f"Object of type {type(obj)} is not JSON serializable")

json.dumps(data, default=serialize)
```

## Custom Decoding

```python
from datetime import datetime

# Object hook (for all objects)
def parse_dates(obj):
    for key, value in obj.items():
        if isinstance(value, str):
            try:
                obj[key] = datetime.fromisoformat(value)
            except ValueError:
                pass
    return obj

data = json.loads('{"created": "2024-01-15T10:30:00"}', object_hook=parse_dates)
print(data['created'])  # datetime object

# Object pairs hook (process in order)
def ordered_pairs(pairs):
    from collections import OrderedDict
    return OrderedDict(pairs)

data = json.loads('{"b": 1, "a": 2}', object_pairs_hook=ordered_pairs)

# Parse specific types
def parse_int(s):
    return hex(int(s))

data = json.loads('{"value": 255}', parse_int=parse_int)
# {'value': '0xff'}
```

## Working with Classes

```python
import json
from dataclasses import dataclass, asdict

# Using dataclass
@dataclass
class User:
    name: str
    email: str
    age: int

# Serialize dataclass
user = User('Alice', 'alice@example.com', 30)
json_str = json.dumps(asdict(user))

# Deserialize to dataclass
data = json.loads(json_str)
user = User(**data)

# Using __dict__ for regular classes
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def to_dict(self):
        return self.__dict__

    @classmethod
    def from_dict(cls, data):
        return cls(**data)

person = Person('Bob', 25)
json_str = json.dumps(person.to_dict())
person2 = Person.from_dict(json.loads(json_str))
```

## Error Handling

```python
# JSONDecodeError
try:
    data = json.loads('invalid json')
except json.JSONDecodeError as e:
    print(f"Error: {e.msg}")
    print(f"Position: {e.pos}")
    print(f"Line: {e.lineno}, Column: {e.colno}")

# TypeError (non-serializable)
try:
    json.dumps({'func': lambda x: x})
except TypeError as e:
    print(f"Cannot serialize: {e}")

# Safe parsing
def safe_json_loads(text, default=None):
    try:
        return json.loads(text)
    except (json.JSONDecodeError, TypeError):
        return default

data = safe_json_loads('invalid', default={})
```

## JSON Lines (JSONL)

```python
# Write JSON Lines
records = [
    {'name': 'Alice', 'age': 30},
    {'name': 'Bob', 'age': 25},
    {'name': 'Charlie', 'age': 35}
]

with open('data.jsonl', 'w') as f:
    for record in records:
        f.write(json.dumps(record) + '\n')

# Read JSON Lines
records = []
with open('data.jsonl', 'r') as f:
    for line in f:
        records.append(json.loads(line))

# Generator for large files
def read_jsonl(filepath):
    with open(filepath, 'r') as f:
        for line in f:
            yield json.loads(line)
```

## Streaming JSON

```python
# Iterative encoding (large data)
import json

def stream_json_array(items, filepath):
    with open(filepath, 'w') as f:
        f.write('[\n')
        for i, item in enumerate(items):
            if i > 0:
                f.write(',\n')
            f.write(json.dumps(item))
        f.write('\n]')

# Memory-efficient reading (requires ijson library)
# pip install ijson
import ijson

def read_large_json(filepath):
    with open(filepath, 'rb') as f:
        for item in ijson.items(f, 'item'):
            yield item
```

## Validation

```python
def is_valid_json(text):
    """Check if string is valid JSON."""
    try:
        json.loads(text)
        return True
    except (json.JSONDecodeError, TypeError):
        return False

# JSON Schema validation (requires jsonschema)
# pip install jsonschema
from jsonschema import validate, ValidationError

schema = {
    "type": "object",
    "properties": {
        "name": {"type": "string"},
        "age": {"type": "integer", "minimum": 0}
    },
    "required": ["name"]
}

try:
    validate({'name': 'Alice', 'age': 30}, schema)
    print("Valid!")
except ValidationError as e:
    print(f"Invalid: {e.message}")
```

## Common Patterns

```python
# Deep copy using JSON
import json

def deep_copy(obj):
    return json.loads(json.dumps(obj))

# Merge JSON objects
def merge_json(*dicts):
    result = {}
    for d in dicts:
        result.update(d)
    return result

# Filter JSON object
def filter_json(obj, keys):
    return {k: v for k, v in obj.items() if k in keys}

# Flatten nested JSON
def flatten_json(obj, prefix=''):
    items = {}
    for key, value in obj.items():
        new_key = f"{prefix}.{key}" if prefix else key
        if isinstance(value, dict):
            items.update(flatten_json(value, new_key))
        else:
            items[new_key] = value
    return items

# Example
nested = {'a': 1, 'b': {'c': 2, 'd': {'e': 3}}}
flat = flatten_json(nested)
# {'a': 1, 'b.c': 2, 'b.d.e': 3}
```

## Summary

| Function | Description |
|----------|-------------|
| `json.loads(string)` | Parse JSON string to Python object |
| `json.dumps(obj)` | Convert Python object to JSON string |
| `json.load(file)` | Read JSON from file |
| `json.dump(obj, file)` | Write JSON to file |
| `indent=2` | Pretty print with indentation |
| `sort_keys=True` | Sort dictionary keys |
| `ensure_ascii=False` | Allow non-ASCII characters |
| `default=func` | Custom serialization function |
| `object_hook=func` | Custom deserialization function |
| `cls=Encoder` | Custom encoder class |
