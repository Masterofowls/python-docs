---
sidebar_position: 1
---

# PyQt

PyQt is a set of Python bindings for Qt, allowing you to create cross-platform desktop applications.

## Installation

```bash
pip install PyQt6
# or for PyQt5
pip install PyQt5
```

## Basic Window

```python
import sys
from PyQt6.QtWidgets import QApplication, QMainWindow, QLabel

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("My App")
        self.setGeometry(100, 100, 400, 300)

        label = QLabel("Hello, PyQt!", self)
        label.move(150, 130)

if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = MainWindow()
    window.show()
    sys.exit(app.exec())
```

## Common Widgets

### Labels and Buttons

```python
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QWidget,
    QLabel, QPushButton, QVBoxLayout
)
from PyQt6.QtCore import Qt

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Widgets Demo")

        # Central widget with layout
        central = QWidget()
        self.setCentralWidget(central)
        layout = QVBoxLayout(central)

        # Label
        self.label = QLabel("Click the button!")
        self.label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        layout.addWidget(self.label)

        # Button
        button = QPushButton("Click Me")
        button.clicked.connect(self.on_button_click)
        layout.addWidget(button)

    def on_button_click(self):
        self.label.setText("Button clicked!")
```

### Input Widgets

```python
from PyQt6.QtWidgets import (
    QLineEdit, QTextEdit, QComboBox,
    QSpinBox, QCheckBox, QRadioButton,
    QSlider, QProgressBar
)
from PyQt6.QtCore import Qt

class InputDemo(QMainWindow):
    def __init__(self):
        super().__init__()
        layout = QVBoxLayout()
        central = QWidget()
        central.setLayout(layout)
        self.setCentralWidget(central)

        # Line edit (single line text)
        line_edit = QLineEdit()
        line_edit.setPlaceholderText("Enter text...")
        line_edit.textChanged.connect(self.on_text_change)
        layout.addWidget(line_edit)

        # Text edit (multi-line text)
        text_edit = QTextEdit()
        text_edit.setPlaceholderText("Enter multi-line text...")
        layout.addWidget(text_edit)

        # Combo box (dropdown)
        combo = QComboBox()
        combo.addItems(["Option 1", "Option 2", "Option 3"])
        combo.currentTextChanged.connect(self.on_combo_change)
        layout.addWidget(combo)

        # Spin box (number input)
        spin = QSpinBox()
        spin.setRange(0, 100)
        spin.setValue(50)
        spin.valueChanged.connect(self.on_spin_change)
        layout.addWidget(spin)

        # Checkbox
        checkbox = QCheckBox("Enable feature")
        checkbox.stateChanged.connect(self.on_checkbox_change)
        layout.addWidget(checkbox)

        # Radio buttons
        radio1 = QRadioButton("Option A")
        radio2 = QRadioButton("Option B")
        radio1.setChecked(True)
        layout.addWidget(radio1)
        layout.addWidget(radio2)

        # Slider
        slider = QSlider(Qt.Orientation.Horizontal)
        slider.setRange(0, 100)
        slider.setValue(50)
        slider.valueChanged.connect(self.on_slider_change)
        layout.addWidget(slider)

        # Progress bar
        self.progress = QProgressBar()
        self.progress.setValue(50)
        layout.addWidget(self.progress)

    def on_text_change(self, text):
        print(f"Text: {text}")

    def on_combo_change(self, text):
        print(f"Selected: {text}")

    def on_spin_change(self, value):
        print(f"Value: {value}")

    def on_checkbox_change(self, state):
        print(f"Checked: {state == 2}")

    def on_slider_change(self, value):
        self.progress.setValue(value)
```

## Layouts

### Box Layouts

```python
from PyQt6.QtWidgets import QHBoxLayout, QVBoxLayout

# Vertical layout
vbox = QVBoxLayout()
vbox.addWidget(button1)
vbox.addWidget(button2)
vbox.addWidget(button3)

# Horizontal layout
hbox = QHBoxLayout()
hbox.addWidget(button1)
hbox.addWidget(button2)
hbox.addWidget(button3)

# Nested layouts
main_layout = QVBoxLayout()
main_layout.addLayout(hbox)  # Add horizontal layout to vertical
main_layout.addWidget(button4)
```

### Grid Layout

```python
from PyQt6.QtWidgets import QGridLayout

grid = QGridLayout()
# addWidget(widget, row, column, rowspan, colspan)
grid.addWidget(button1, 0, 0)          # Row 0, Col 0
grid.addWidget(button2, 0, 1)          # Row 0, Col 1
grid.addWidget(button3, 1, 0, 1, 2)    # Row 1, spans 2 columns
```

### Form Layout

```python
from PyQt6.QtWidgets import QFormLayout

form = QFormLayout()
form.addRow("Name:", QLineEdit())
form.addRow("Email:", QLineEdit())
form.addRow("Age:", QSpinBox())
```

## Dialogs

### Message Boxes

```python
from PyQt6.QtWidgets import QMessageBox

# Information
QMessageBox.information(self, "Info", "This is information")

# Warning
QMessageBox.warning(self, "Warning", "This is a warning")

# Error
QMessageBox.critical(self, "Error", "An error occurred")

# Question
result = QMessageBox.question(
    self, "Confirm", "Are you sure?",
    QMessageBox.StandardButton.Yes | QMessageBox.StandardButton.No
)
if result == QMessageBox.StandardButton.Yes:
    print("User clicked Yes")
```

### File Dialogs

```python
from PyQt6.QtWidgets import QFileDialog

# Open file
file_path, _ = QFileDialog.getOpenFileName(
    self, "Open File", "",
    "Text Files (*.txt);;All Files (*)"
)

# Save file
file_path, _ = QFileDialog.getSaveFileName(
    self, "Save File", "",
    "Text Files (*.txt);;All Files (*)"
)

# Open directory
dir_path = QFileDialog.getExistingDirectory(self, "Select Directory")

# Multiple files
files, _ = QFileDialog.getOpenFileNames(
    self, "Open Files", "",
    "Images (*.png *.jpg);;All Files (*)"
)
```

### Input Dialogs

```python
from PyQt6.QtWidgets import QInputDialog

# Text input
text, ok = QInputDialog.getText(self, "Input", "Enter your name:")
if ok and text:
    print(f"Name: {text}")

# Integer input
number, ok = QInputDialog.getInt(self, "Input", "Enter a number:", 0, 0, 100)

# Choice input
items = ["Option 1", "Option 2", "Option 3"]
item, ok = QInputDialog.getItem(self, "Select", "Choose:", items, 0, False)
```

## Menus and Toolbars

```python
from PyQt6.QtWidgets import QMainWindow, QMenuBar, QToolBar
from PyQt6.QtGui import QAction, QIcon

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()

        # Menu bar
        menubar = self.menuBar()

        # File menu
        file_menu = menubar.addMenu("&File")

        new_action = QAction("&New", self)
        new_action.setShortcut("Ctrl+N")
        new_action.triggered.connect(self.new_file)
        file_menu.addAction(new_action)

        open_action = QAction("&Open", self)
        open_action.setShortcut("Ctrl+O")
        open_action.triggered.connect(self.open_file)
        file_menu.addAction(open_action)

        file_menu.addSeparator()

        exit_action = QAction("E&xit", self)
        exit_action.setShortcut("Ctrl+Q")
        exit_action.triggered.connect(self.close)
        file_menu.addAction(exit_action)

        # Edit menu
        edit_menu = menubar.addMenu("&Edit")

        # Toolbar
        toolbar = QToolBar("Main Toolbar")
        self.addToolBar(toolbar)
        toolbar.addAction(new_action)
        toolbar.addAction(open_action)
        toolbar.addSeparator()

    def new_file(self):
        print("New file")

    def open_file(self):
        print("Open file")
```

## Tables

```python
from PyQt6.QtWidgets import QTableWidget, QTableWidgetItem

class TableDemo(QMainWindow):
    def __init__(self):
        super().__init__()

        table = QTableWidget()
        table.setRowCount(3)
        table.setColumnCount(3)
        table.setHorizontalHeaderLabels(["Name", "Age", "City"])

        # Add data
        data = [
            ("Alice", "30", "New York"),
            ("Bob", "25", "London"),
            ("Charlie", "35", "Paris"),
        ]

        for row, (name, age, city) in enumerate(data):
            table.setItem(row, 0, QTableWidgetItem(name))
            table.setItem(row, 1, QTableWidgetItem(age))
            table.setItem(row, 2, QTableWidgetItem(city))

        # Cell clicked signal
        table.cellClicked.connect(self.on_cell_click)

        self.setCentralWidget(table)

    def on_cell_click(self, row, column):
        print(f"Clicked: row {row}, column {column}")
```

## Lists and Trees

```python
from PyQt6.QtWidgets import QListWidget, QTreeWidget, QTreeWidgetItem

# List widget
list_widget = QListWidget()
list_widget.addItems(["Item 1", "Item 2", "Item 3"])
list_widget.itemClicked.connect(lambda item: print(item.text()))

# Tree widget
tree = QTreeWidget()
tree.setHeaderLabels(["Name", "Type"])

# Root items
root1 = QTreeWidgetItem(tree, ["Documents", "Folder"])
root2 = QTreeWidgetItem(tree, ["Pictures", "Folder"])

# Child items
child1 = QTreeWidgetItem(root1, ["report.pdf", "PDF"])
child2 = QTreeWidgetItem(root1, ["notes.txt", "Text"])
child3 = QTreeWidgetItem(root2, ["photo.jpg", "Image"])

tree.expandAll()
```

## Signals and Slots

```python
from PyQt6.QtCore import pyqtSignal, QObject

class CustomSignals(QObject):
    # Define custom signals
    progress = pyqtSignal(int)
    message = pyqtSignal(str)
    data = pyqtSignal(dict)

class Worker(QObject):
    finished = pyqtSignal()
    progress = pyqtSignal(int)

    def __init__(self):
        super().__init__()

    def run(self):
        for i in range(100):
            self.progress.emit(i + 1)
        self.finished.emit()

# Usage
worker = Worker()
worker.progress.connect(progress_bar.setValue)
worker.finished.connect(lambda: print("Done!"))
```

## Threading

```python
from PyQt6.QtCore import QThread, pyqtSignal

class WorkerThread(QThread):
    progress = pyqtSignal(int)
    result = pyqtSignal(str)

    def __init__(self, data):
        super().__init__()
        self.data = data

    def run(self):
        # Long-running task
        for i in range(100):
            self.progress.emit(i + 1)
            self.msleep(50)  # Sleep 50ms
        self.result.emit("Completed!")

class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        # ... setup UI ...

    def start_task(self):
        self.thread = WorkerThread("data")
        self.thread.progress.connect(self.progress_bar.setValue)
        self.thread.result.connect(self.on_complete)
        self.thread.finished.connect(self.thread.deleteLater)
        self.thread.start()

    def on_complete(self, result):
        print(result)
```

## Styling with CSS

```python
# Apply styles to widgets
button.setStyleSheet("""
    QPushButton {
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        font-size: 14px;
    }
    QPushButton:hover {
        background-color: #45a049;
    }
    QPushButton:pressed {
        background-color: #3d8b40;
    }
""")

# Apply to entire application
app.setStyleSheet("""
    QMainWindow {
        background-color: #f0f0f0;
    }
    QLabel {
        font-size: 12px;
        color: #333;
    }
    QLineEdit {
        border: 1px solid #ccc;
        border-radius: 4px;
        padding: 5px;
    }
    QLineEdit:focus {
        border-color: #4CAF50;
    }
""")
```

## Complete Example: Todo App

```python
import sys
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QWidget, QVBoxLayout,
    QHBoxLayout, QLineEdit, QPushButton, QListWidget,
    QListWidgetItem, QMessageBox
)
from PyQt6.QtCore import Qt

class TodoApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Todo App")
        self.setGeometry(100, 100, 400, 500)

        central = QWidget()
        self.setCentralWidget(central)
        layout = QVBoxLayout(central)

        # Input area
        input_layout = QHBoxLayout()
        self.input = QLineEdit()
        self.input.setPlaceholderText("Enter a task...")
        self.input.returnPressed.connect(self.add_task)
        input_layout.addWidget(self.input)

        add_btn = QPushButton("Add")
        add_btn.clicked.connect(self.add_task)
        input_layout.addWidget(add_btn)
        layout.addLayout(input_layout)

        # Task list
        self.task_list = QListWidget()
        self.task_list.itemDoubleClicked.connect(self.toggle_task)
        layout.addWidget(self.task_list)

        # Buttons
        btn_layout = QHBoxLayout()

        delete_btn = QPushButton("Delete Selected")
        delete_btn.clicked.connect(self.delete_task)
        btn_layout.addWidget(delete_btn)

        clear_btn = QPushButton("Clear Completed")
        clear_btn.clicked.connect(self.clear_completed)
        btn_layout.addWidget(clear_btn)

        layout.addLayout(btn_layout)

    def add_task(self):
        text = self.input.text().strip()
        if text:
            item = QListWidgetItem(text)
            item.setFlags(item.flags() | Qt.ItemFlag.ItemIsUserCheckable)
            item.setCheckState(Qt.CheckState.Unchecked)
            self.task_list.addItem(item)
            self.input.clear()

    def toggle_task(self, item):
        if item.checkState() == Qt.CheckState.Checked:
            item.setCheckState(Qt.CheckState.Unchecked)
        else:
            item.setCheckState(Qt.CheckState.Checked)

    def delete_task(self):
        current = self.task_list.currentRow()
        if current >= 0:
            self.task_list.takeItem(current)

    def clear_completed(self):
        for i in range(self.task_list.count() - 1, -1, -1):
            item = self.task_list.item(i)
            if item.checkState() == Qt.CheckState.Checked:
                self.task_list.takeItem(i)

if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = TodoApp()
    window.show()
    sys.exit(app.exec())
```

## Summary

| Widget | Description |
|--------|-------------|
| `QLabel` | Display text/images |
| `QPushButton` | Clickable button |
| `QLineEdit` | Single-line text input |
| `QTextEdit` | Multi-line text input |
| `QComboBox` | Dropdown selection |
| `QCheckBox` | Checkbox toggle |
| `QRadioButton` | Radio button selection |
| `QSlider` | Slider control |
| `QTableWidget` | Table display |
| `QListWidget` | List display |
| `QTreeWidget` | Tree/hierarchy display |
| `QVBoxLayout` | Vertical layout |
| `QHBoxLayout` | Horizontal layout |
| `QGridLayout` | Grid layout |
