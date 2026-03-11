---
sidebar_position: 1
---

# Pytest

Pytest is the most popular Python testing framework, known for its simple syntax and powerful features.

## Installation

```bash
pip install pytest
pip install pytest-cov  # Coverage
pip install pytest-mock  # Mocking
pip install pytest-asyncio  # Async testing
```

## Basic Tests

```python
# test_basic.py

def test_addition():
    assert 1 + 1 == 2

def test_string():
    assert "hello".upper() == "HELLO"

def test_list():
    numbers = [1, 2, 3]
    assert len(numbers) == 3
    assert 2 in numbers
```

```bash
# Run tests
pytest                    # Run all tests
pytest test_basic.py      # Run specific file
pytest -v                 # Verbose output
pytest -q                 # Quiet output
pytest -x                 # Stop on first failure
pytest --tb=short         # Shorter traceback
```

## Test Classes

```python
class TestCalculator:
    def test_add(self):
        assert 1 + 1 == 2

    def test_subtract(self):
        assert 5 - 3 == 2

    def test_multiply(self):
        assert 3 * 4 == 12

    def test_divide(self):
        assert 10 / 2 == 5
```

## Assertions

```python
def test_assertions():
    # Equality
    assert 1 == 1
    assert "hello" == "hello"

    # Inequality
    assert 1 != 2

    # Boolean
    assert True
    assert not False

    # Membership
    assert 3 in [1, 2, 3]
    assert "a" in "abc"
    assert "key" in {"key": "value"}

    # Identity
    a = [1, 2, 3]
    b = a
    assert a is b

    # Type checking
    assert isinstance(42, int)
    assert isinstance("hello", str)

    # Approximate equality (floats)
    assert 0.1 + 0.2 == pytest.approx(0.3)

    # None checking
    assert None is None
    assert result is not None
```

## Exception Testing

```python
import pytest

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(10, 0)

def test_exception_message():
    with pytest.raises(ValueError) as exc_info:
        divide(10, 0)
    assert "zero" in str(exc_info.value)

def test_exception_match():
    with pytest.raises(ValueError, match="Cannot divide"):
        divide(10, 0)
```

## Fixtures

```python
import pytest

# Basic fixture
@pytest.fixture
def sample_list():
    return [1, 2, 3, 4, 5]

def test_list_length(sample_list):
    assert len(sample_list) == 5

def test_list_sum(sample_list):
    assert sum(sample_list) == 15

# Fixture with setup and teardown
@pytest.fixture
def database():
    # Setup
    db = {"users": []}
    yield db
    # Teardown
    db.clear()

def test_add_user(database):
    database["users"].append("Alice")
    assert len(database["users"]) == 1

# Fixture scope
@pytest.fixture(scope="module")  # Run once per module
def expensive_resource():
    return create_resource()

@pytest.fixture(scope="session")  # Run once per test session
def global_config():
    return load_config()

# Fixture with parameters
@pytest.fixture(params=[1, 2, 3])
def number(request):
    return request.param

def test_number_positive(number):
    assert number > 0
```

### Fixture Scopes

| Scope | Description |
|-------|-------------|
| `function` | Default, runs for each test function |
| `class` | Runs once per test class |
| `module` | Runs once per test module |
| `package` | Runs once per package |
| `session` | Runs once per test session |

## Parametrized Tests

```python
import pytest

@pytest.mark.parametrize("input,expected", [
    (1, 2),
    (2, 4),
    (3, 6),
    (4, 8),
])
def test_double(input, expected):
    assert input * 2 == expected

@pytest.mark.parametrize("a,b,expected", [
    (1, 2, 3),
    (0, 0, 0),
    (-1, 1, 0),
    (100, 200, 300),
])
def test_add(a, b, expected):
    assert a + b == expected

# Multiple parameter sets
@pytest.mark.parametrize("x", [1, 2])
@pytest.mark.parametrize("y", [10, 20])
def test_multiply(x, y):
    assert x * y in [10, 20, 40]  # All combinations

# Parametrize with IDs
@pytest.mark.parametrize("input,expected", [
    pytest.param(1, 2, id="one"),
    pytest.param(2, 4, id="two"),
    pytest.param(3, 6, id="three"),
])
def test_double_with_ids(input, expected):
    assert input * 2 == expected
```

## Markers

```python
import pytest

# Skip tests
@pytest.mark.skip(reason="Not implemented yet")
def test_future_feature():
    pass

@pytest.mark.skipif(sys.version_info < (3, 10), reason="Requires Python 3.10+")
def test_new_feature():
    pass

# Expected failures
@pytest.mark.xfail(reason="Known bug")
def test_known_bug():
    assert 1 == 2

@pytest.mark.xfail(raises=ValueError)
def test_raises_value_error():
    raise ValueError()

# Custom markers
@pytest.mark.slow
def test_slow_operation():
    time.sleep(5)

@pytest.mark.integration
def test_database_connection():
    pass
```

```bash
# Run tests by marker
pytest -m slow              # Run tests marked as 'slow'
pytest -m "not slow"        # Skip slow tests
pytest -m "slow or integration"  # Run slow OR integration
```

Register custom markers in `pytest.ini`:

```ini
[pytest]
markers =
    slow: marks tests as slow
    integration: marks tests as integration tests
```

## Mocking

```python
from unittest.mock import Mock, patch, MagicMock
import pytest

# Mock objects
def test_mock_basic():
    mock = Mock()
    mock.method.return_value = 42
    assert mock.method() == 42
    mock.method.assert_called_once()

# Patch decorator
@patch('module.function')
def test_with_patch(mock_function):
    mock_function.return_value = "mocked"
    result = module.function()
    assert result == "mocked"

# Patch context manager
def test_with_context_patch():
    with patch('requests.get') as mock_get:
        mock_get.return_value.status_code = 200
        mock_get.return_value.json.return_value = {"data": "test"}

        response = requests.get("http://example.com")
        assert response.status_code == 200

# pytest-mock (fixture-based)
def test_with_mocker(mocker):
    mock_func = mocker.patch('module.function')
    mock_func.return_value = "mocked"

    result = module.function()
    assert result == "mocked"

# MagicMock for complex objects
def test_magic_mock():
    mock = MagicMock()
    mock.__len__.return_value = 5
    mock.__getitem__.return_value = "item"

    assert len(mock) == 5
    assert mock[0] == "item"
```

## Async Testing

```python
import pytest
import asyncio

# Install: pip install pytest-asyncio

@pytest.mark.asyncio
async def test_async_function():
    result = await async_fetch_data()
    assert result is not None

@pytest.mark.asyncio
async def test_async_wait():
    await asyncio.sleep(0.1)
    assert True

# Async fixture
@pytest.fixture
async def async_client():
    client = await create_async_client()
    yield client
    await client.close()

@pytest.mark.asyncio
async def test_with_async_fixture(async_client):
    result = await async_client.get("/")
    assert result.status == 200
```

## Test Coverage

```bash
# Install
pip install pytest-cov

# Run with coverage
pytest --cov=mypackage
pytest --cov=mypackage --cov-report=html  # HTML report
pytest --cov=mypackage --cov-report=xml   # XML report
pytest --cov=mypackage --cov-fail-under=80  # Fail if <80%
```

## Conftest.py

```python
# conftest.py - Shared fixtures and hooks

import pytest

@pytest.fixture(scope="session")
def app():
    """Create application instance."""
    from myapp import create_app
    return create_app(testing=True)

@pytest.fixture
def client(app):
    """Create test client."""
    return app.test_client()

@pytest.fixture(autouse=True)
def reset_database():
    """Auto-run before each test."""
    db.clear()
    yield
    db.clear()

# Hooks
def pytest_addoption(parser):
    parser.addoption("--env", default="test", help="Environment to run tests")

@pytest.fixture
def env(request):
    return request.config.getoption("--env")
```

## Testing Best Practices

### AAA Pattern (Arrange, Act, Assert)

```python
def test_user_creation():
    # Arrange
    name = "Alice"
    email = "alice@example.com"

    # Act
    user = User.create(name=name, email=email)

    # Assert
    assert user.name == name
    assert user.email == email
    assert user.id is not None
```

### Test Naming

```python
# Good naming
def test_add_returns_sum_of_two_numbers():
    pass

def test_user_save_raises_error_when_email_invalid():
    pass

def test_list_filter_returns_empty_list_when_no_matches():
    pass
```

### Independence

```python
# Bad: Tests depend on each other
class TestBad:
    user_id = None

    def test_create_user(self):
        TestBad.user_id = create_user()  # Set class variable

    def test_get_user(self):
        user = get_user(TestBad.user_id)  # Depends on previous test

# Good: Each test is independent
def test_create_user(user_factory):
    user = user_factory.create()
    assert user.id is not None

def test_get_user(user_factory):
    user = user_factory.create()
    retrieved = get_user(user.id)
    assert retrieved.id == user.id
```

## pytest.ini Configuration

```ini
[pytest]
testpaths = tests
python_files = test_*.py *_test.py
python_functions = test_*
python_classes = Test*

addopts = -v --tb=short --strict-markers

markers =
    slow: marks tests as slow
    integration: marks tests as integration tests
    unit: marks tests as unit tests

filterwarnings =
    ignore::DeprecationWarning
```

## pyproject.toml Configuration

```toml
[tool.pytest.ini_options]
testpaths = ["tests"]
python_files = ["test_*.py"]
addopts = "-v --tb=short"
markers = [
    "slow: marks tests as slow",
    "integration: marks tests as integration tests",
]
```

## Summary

| Command | Description |
|---------|-------------|
| `pytest` | Run all tests |
| `pytest -v` | Verbose output |
| `pytest -x` | Stop on first failure |
| `pytest -k "test_name"` | Run tests matching pattern |
| `pytest -m marker` | Run tests with marker |
| `pytest --cov` | Run with coverage |
| `pytest --fixtures` | List available fixtures |
| `pytest --collect-only` | List tests without running |

| Decorator | Description |
|-----------|-------------|
| `@pytest.fixture` | Create reusable test fixtures |
| `@pytest.mark.parametrize` | Run test with multiple inputs |
| `@pytest.mark.skip` | Skip a test |
| `@pytest.mark.xfail` | Mark expected failure |
| `@pytest.mark.asyncio` | Mark async test |
