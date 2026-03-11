---
sidebar_position: 1
---

# Pandas

Pandas is a powerful data manipulation and analysis library for Python.

## Installation

```bash
pip install pandas
```

## Importing

```python
import pandas as pd
import numpy as np
```

## Data Structures

### Series (1D)

```python
# Create from list
s = pd.Series([1, 2, 3, 4, 5])

# Create with custom index
s = pd.Series([10, 20, 30], index=['a', 'b', 'c'])

# Create from dictionary
s = pd.Series({'a': 10, 'b': 20, 'c': 30})

# Access elements
s[0]       # By position
s['a']     # By label
s.iloc[0]  # By integer position
s.loc['a'] # By label
```

### DataFrame (2D)

```python
# Create from dictionary
df = pd.DataFrame({
    'name': ['Alice', 'Bob', 'Charlie'],
    'age': [25, 30, 35],
    'city': ['NYC', 'LA', 'Chicago']
})

# Create from list of dictionaries
df = pd.DataFrame([
    {'name': 'Alice', 'age': 25},
    {'name': 'Bob', 'age': 30},
])

# Create with custom index
df = pd.DataFrame(
    {'A': [1, 2], 'B': [3, 4]},
    index=['row1', 'row2']
)
```

## Reading Data

```python
# CSV
df = pd.read_csv('data.csv')
df = pd.read_csv('data.csv', sep=';', header=0, encoding='utf-8')

# Excel
df = pd.read_excel('data.xlsx', sheet_name='Sheet1')

# JSON
df = pd.read_json('data.json')

# SQL
import sqlite3
conn = sqlite3.connect('database.db')
df = pd.read_sql('SELECT * FROM table', conn)

# Clipboard
df = pd.read_clipboard()

# URL
df = pd.read_csv('https://example.com/data.csv')
```

## Writing Data

```python
# CSV
df.to_csv('output.csv', index=False)

# Excel
df.to_excel('output.xlsx', sheet_name='Sheet1', index=False)

# JSON
df.to_json('output.json', orient='records')

# SQL
df.to_sql('table_name', conn, if_exists='replace', index=False)
```

## Viewing Data

```python
df.head()        # First 5 rows
df.head(10)      # First 10 rows
df.tail()        # Last 5 rows
df.sample(5)     # Random 5 rows
df.shape         # (rows, columns)
df.columns       # Column names
df.index         # Row index
df.dtypes        # Column data types
df.info()        # Summary info
df.describe()    # Statistical summary
df.values        # NumPy array
```

## Selection

### Column Selection

```python
df['name']           # Single column (Series)
df[['name', 'age']]  # Multiple columns (DataFrame)
df.name              # Attribute access (not recommended)
```

### Row Selection

```python
df.iloc[0]           # First row by position
df.iloc[0:5]         # Rows 0-4
df.iloc[[0, 2, 4]]   # Specific rows

df.loc[0]            # Row with index 0
df.loc[0:5]          # Rows with index 0-5 (inclusive)
df.loc['row_name']   # Row by label
```

### Cell Selection

```python
df.iloc[0, 1]        # Row 0, Column 1
df.loc[0, 'name']    # Row 0, Column 'name'
df.at[0, 'name']     # Fast scalar access
df.iat[0, 1]         # Fast scalar access by position
```

### Boolean Selection

```python
df[df['age'] > 25]                    # Filter rows
df[df['city'] == 'NYC']               # Equal to
df[df['name'].str.contains('li')]     # String contains
df[df['age'].isin([25, 30])]          # In list
df[(df['age'] > 25) & (df['city'] == 'NYC')]  # Multiple conditions
df[df['age'].between(20, 30)]         # Range
df[df['name'].notna()]                # Not null
```

## Adding/Modifying Data

```python
# Add new column
df['salary'] = [50000, 60000, 70000]
df['bonus'] = df['salary'] * 0.1

# Assign multiple columns
df = df.assign(
    tax=df['salary'] * 0.2,
    net=df['salary'] * 0.8
)

# Modify column
df['age'] = df['age'] + 1

# Rename columns
df = df.rename(columns={'name': 'full_name', 'age': 'years'})

# Insert column at position
df.insert(1, 'middle_name', ['A', 'B', 'C'])

# Add row
df.loc[len(df)] = ['David', 40, 'Boston']
new_row = pd.DataFrame([{'name': 'Eve', 'age': 28}])
df = pd.concat([df, new_row], ignore_index=True)
```

## Removing Data

```python
# Drop columns
df = df.drop('column_name', axis=1)
df = df.drop(['col1', 'col2'], axis=1)

# Drop rows
df = df.drop(0)                    # Drop row at index 0
df = df.drop([0, 1, 2])            # Drop multiple rows

# Drop rows with conditions
df = df[df['age'] >= 18]           # Keep rows where age >= 18
df = df.query('age >= 18')         # Same with query

# Drop duplicates
df = df.drop_duplicates()
df = df.drop_duplicates(subset=['name'])
df = df.drop_duplicates(keep='last')

# Drop missing values
df = df.dropna()                   # Drop rows with any NaN
df = df.dropna(subset=['name'])    # Drop if 'name' is NaN
df = df.dropna(how='all')          # Drop if all values are NaN
```

## Handling Missing Data

```python
# Check for missing
df.isna()            # Boolean mask
df.isna().sum()      # Count per column
df.notna()           # Inverse

# Fill missing values
df.fillna(0)                       # Fill with value
df.fillna({'col1': 0, 'col2': 'Unknown'})  # Fill per column
df.fillna(method='ffill')          # Forward fill
df.fillna(method='bfill')          # Backward fill
df['col'].fillna(df['col'].mean()) # Fill with mean

# Interpolate
df.interpolate()
df.interpolate(method='linear')

# Replace values
df.replace('old', 'new')
df.replace({'old1': 'new1', 'old2': 'new2'})
```

## Sorting

```python
# Sort by column
df.sort_values('age')
df.sort_values('age', ascending=False)
df.sort_values(['city', 'age'])
df.sort_values(['city', 'age'], ascending=[True, False])

# Sort by index
df.sort_index()
df.sort_index(ascending=False)

# Get largest/smallest
df.nlargest(5, 'age')
df.nsmallest(5, 'age')
```

## Grouping

```python
# Basic groupby
df.groupby('city').mean()
df.groupby('city')['age'].mean()
df.groupby(['city', 'department']).sum()

# Multiple aggregations
df.groupby('city').agg({
    'age': 'mean',
    'salary': ['sum', 'mean', 'max']
})

# Named aggregations
df.groupby('city').agg(
    avg_age=('age', 'mean'),
    total_salary=('salary', 'sum'),
    count=('name', 'count')
)

# Custom functions
df.groupby('city').agg(lambda x: x.max() - x.min())

# Transform (keeps original shape)
df['age_normalized'] = df.groupby('city')['age'].transform(lambda x: (x - x.mean()) / x.std())

# Filter groups
df.groupby('city').filter(lambda x: x['age'].mean() > 25)
```

## Pivot Tables

```python
# Pivot table
pd.pivot_table(
    df,
    values='sales',
    index='product',
    columns='region',
    aggfunc='sum',
    fill_value=0
)

# Multiple values/aggfuncs
pd.pivot_table(
    df,
    values=['sales', 'quantity'],
    index='product',
    aggfunc={'sales': 'sum', 'quantity': 'mean'}
)

# Crosstab
pd.crosstab(df['product'], df['region'])
pd.crosstab(df['product'], df['region'], normalize=True)
```

## Merging & Joining

```python
# Merge (SQL-like join)
pd.merge(df1, df2, on='key')
pd.merge(df1, df2, on=['key1', 'key2'])
pd.merge(df1, df2, left_on='a', right_on='b')
pd.merge(df1, df2, how='left')    # left, right, outer, inner
pd.merge(df1, df2, how='outer', indicator=True)

# Join (index-based)
df1.join(df2, how='left')
df1.join(df2, on='key')

# Concatenate
pd.concat([df1, df2])             # Stack vertically
pd.concat([df1, df2], axis=1)     # Stack horizontally
pd.concat([df1, df2], ignore_index=True)
```

## String Methods

```python
df['name'].str.lower()
df['name'].str.upper()
df['name'].str.title()
df['name'].str.strip()
df['name'].str.replace('old', 'new')
df['name'].str.contains('pattern')
df['name'].str.startswith('A')
df['name'].str.endswith('son')
df['name'].str.split(' ')
df['name'].str.len()
df['name'].str.slice(0, 5)
df['name'].str.extract(r'(\d+)')
```

## Date/Time

```python
# Convert to datetime
df['date'] = pd.to_datetime(df['date'])
df['date'] = pd.to_datetime(df['date'], format='%Y-%m-%d')

# Extract components
df['year'] = df['date'].dt.year
df['month'] = df['date'].dt.month
df['day'] = df['date'].dt.day
df['dayofweek'] = df['date'].dt.dayofweek
df['hour'] = df['date'].dt.hour

# Date arithmetic
df['next_week'] = df['date'] + pd.Timedelta(days=7)
df['days_ago'] = (pd.Timestamp.now() - df['date']).dt.days

# Resample time series
df.set_index('date').resample('M').mean()  # Monthly
df.set_index('date').resample('W').sum()   # Weekly

# Date range
pd.date_range('2024-01-01', periods=10, freq='D')
pd.date_range('2024-01-01', '2024-12-31', freq='M')
```

## Apply Functions

```python
# Apply to column
df['age_group'] = df['age'].apply(lambda x: 'Adult' if x >= 18 else 'Minor')

# Apply to row
df['total'] = df.apply(lambda row: row['a'] + row['b'], axis=1)

# Apply to entire DataFrame
df.applymap(lambda x: x * 2)  # Deprecated, use df.map()
df.map(lambda x: x * 2)

# Vectorized operations (preferred)
df['double'] = df['value'] * 2
df['result'] = np.where(df['score'] > 50, 'Pass', 'Fail')
```

## Aggregation

```python
df['column'].sum()
df['column'].mean()
df['column'].median()
df['column'].min()
df['column'].max()
df['column'].std()
df['column'].var()
df['column'].count()
df['column'].nunique()
df['column'].value_counts()
df['column'].quantile(0.25)
df['column'].cumsum()
df['column'].cumprod()
df['column'].diff()
df['column'].pct_change()

# Multiple aggregations
df.agg(['sum', 'mean', 'min', 'max'])
```

## Window Functions

```python
# Rolling window
df['rolling_mean'] = df['value'].rolling(window=3).mean()
df['rolling_sum'] = df['value'].rolling(window=5).sum()

# Expanding window
df['cumulative_mean'] = df['value'].expanding().mean()

# Exponential weighted
df['ewm'] = df['value'].ewm(span=10).mean()

# Shift
df['previous'] = df['value'].shift(1)
df['next'] = df['value'].shift(-1)

# Rank
df['rank'] = df['value'].rank()
df['rank_percent'] = df['value'].rank(pct=True)
```

## Performance Tips

```python
# Use vectorized operations instead of loops
# Bad
for i in range(len(df)):
    df.loc[i, 'new'] = df.loc[i, 'a'] + df.loc[i, 'b']

# Good
df['new'] = df['a'] + df['b']

# Use appropriate dtypes
df['category_col'] = df['category_col'].astype('category')
df['int_col'] = df['int_col'].astype('int32')

# Use query for filtering
df.query('age > 25 and city == "NYC"')

# Use eval for complex operations
df.eval('d = a + b + c')

# Chunk large files
for chunk in pd.read_csv('large.csv', chunksize=10000):
    process(chunk)
```

## Summary

| Operation | Method |
|-----------|--------|
| Read CSV | `pd.read_csv()` |
| Write CSV | `df.to_csv()` |
| View data | `df.head()`, `df.info()` |
| Select columns | `df['col']`, `df[['col1', 'col2']]` |
| Select rows | `df.loc[]`, `df.iloc[]` |
| Filter | `df[df['col'] > value]` |
| Sort | `df.sort_values()` |
| Group | `df.groupby()` |
| Merge | `pd.merge()` |
| Pivot | `pd.pivot_table()` |
| Handle NaN | `df.fillna()`, `df.dropna()` |
| Apply function | `df.apply()` |
| Aggregate | `df.agg()` |
