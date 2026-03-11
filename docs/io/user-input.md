---
sidebar_position: 1
---

# User Input

Python provides several ways to get input from users.

## Basic Input

```python
# Get string input
name = input("Enter your name: ")
print(f"Hello, {name}!")

# Input always returns a string
age_str = input("Enter your age: ")
print(type(age_str))  # <class 'str'>

# Convert to number
age = int(input("Enter your age: "))
price = float(input("Enter price: "))
```

## Input Validation

```python
# Handle invalid input
def get_integer(prompt):
    while True:
        try:
            return int(input(prompt))
        except ValueError:
            print("Please enter a valid integer.")

age = get_integer("Enter your age: ")

# With range validation
def get_integer_in_range(prompt, min_val, max_val):
    while True:
        try:
            value = int(input(prompt))
            if min_val <= value <= max_val:
                return value
            print(f"Please enter a number between {min_val} and {max_val}.")
        except ValueError:
            print("Please enter a valid integer.")

score = get_integer_in_range("Enter score (0-100): ", 0, 100)
```

## Yes/No Input

```python
def get_yes_no(prompt):
    while True:
        response = input(prompt).strip().lower()
        if response in ("y", "yes"):
            return True
        if response in ("n", "no"):
            return False
        print("Please enter 'yes' or 'no'.")

if get_yes_no("Continue? (y/n): "):
    print("Continuing...")
```

## Multiple Inputs

```python
# Multiple values on one line
numbers = input("Enter numbers separated by spaces: ").split()
numbers = [int(x) for x in numbers]

# Using unpacking
x, y = input("Enter x and y: ").split()
x, y = int(x), int(y)

# Multiple lines
lines = []
print("Enter text (empty line to finish):")
while True:
    line = input()
    if not line:
        break
    lines.append(line)
```

## Password Input

```python
import getpass

# Hide password while typing
password = getpass.getpass("Enter password: ")
```

## Command Line Arguments

```python
import sys

# sys.argv contains command line arguments
# python script.py arg1 arg2
# sys.argv = ['script.py', 'arg1', 'arg2']

script_name = sys.argv[0]
if len(sys.argv) > 1:
    first_arg = sys.argv[1]

# Better: use argparse
import argparse

parser = argparse.ArgumentParser(description="My program")
parser.add_argument("filename", help="Input file")
parser.add_argument("-v", "--verbose", action="store_true", help="Verbose output")
parser.add_argument("-n", "--count", type=int, default=1, help="Number of iterations")

args = parser.parse_args()
print(args.filename)
print(args.verbose)
print(args.count)

# Usage: python script.py input.txt -v -n 5
```

## Interactive Menu

```python
def display_menu():
    print("\n=== Main Menu ===")
    print("1. Option One")
    print("2. Option Two")
    print("3. Exit")
    return input("Choose an option: ")

def main():
    while True:
        choice = display_menu()

        if choice == "1":
            print("Running option one...")
        elif choice == "2":
            print("Running option two...")
        elif choice == "3":
            print("Goodbye!")
            break
        else:
            print("Invalid choice. Try again.")

main()
```

## Input with Default Value

```python
def input_with_default(prompt, default):
    response = input(f"{prompt} [{default}]: ").strip()
    return response if response else default

name = input_with_default("Enter name", "Anonymous")
port = int(input_with_default("Enter port", "8080"))
```

## Timeout Input (Unix)

```python
import select
import sys

def input_with_timeout(prompt, timeout):
    print(prompt, end="", flush=True)
    ready, _, _ = select.select([sys.stdin], [], [], timeout)
    if ready:
        return sys.stdin.readline().strip()
    return None

# Only works on Unix systems
response = input_with_timeout("Enter within 5 seconds: ", 5)
if response is None:
    print("\nTimeout!")
```

## Summary

| Function | Purpose |
|----------|---------|
| `input(prompt)` | Get string from user |
| `int(input())` | Get integer |
| `float(input())` | Get decimal number |
| `getpass.getpass()` | Hidden password input |
| `sys.argv` | Command line arguments |
| `argparse` | Parse command line options |
| `input().split()` | Get multiple values |
