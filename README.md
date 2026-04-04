# Kazakh Convert - Kazakh Text Converter 2.0

Bidirectional text converter for Kazakh language between Cyrillic and Arabic scripts. Version 2.0 extends the functionality while maintaining compatibility with version 1.0.

## Features

- ✅ **Bidirectional conversion** (Cyrillic ↔ Arabic)
- ✅ **Full Kazakh special character support**
- ✅ **Multi-line text processing**
- ✅ **Automatic syntax correction**
- ✅ **Windows PowerShell compatible**
- ✅ **User dictionary management** (new in v2.0)
- ✅ **1.0 version compatibility**
- ✅ **Dual implementation** (Node.js and Python)
- ✅ **Cross-platform support**

## Installation

### Prerequisites
- **Node.js version**: Node.js 12.0.0 or higher
- **Python version**: Python 3.6.0 or higher

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/ayden-omega/kazakh-convert.git
   cd kazakh-convert
   ```

2. No additional dependencies required - uses only built-in modules for both Node.js and Python implementations.

## Usage

### 1.0 Version Compatibility Mode

This mode maintains compatibility with the original Python version syntax.

#### Node.js Version
```bash
# Cyrillic to Arabic
node cli.js A "сәлем"
# Output: سالەم

# Arabic to Cyrillic
node cli.js C "قالايسىز؟"
# Output: қалайсыз？
```

#### Python Version
```bash
# Cyrillic to Arabic
python kazConvert.py A "сәлем"
# Output: سالەم

# Arabic to Cyrillic
python kazConvert.py C "قالايسىز؟"
# Output: қалайсыз？
```

### 2.0 Version Extended Mode

This mode adds new functionality including dictionary management.

#### Node.js Version
```bash
# Cyrillic to Arabic
node cli.js --mode cyrillic --text "қазақша"

# Arabic to Cyrillic
node cli.js --mode arabic --text "قازاقشا"

# Show dictionary
node cli.js --action show

# Add word
node cli.js --action add --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# Update word
node cli.js --action update --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# Remove word
node cli.js --action remove --dict-type arabic --dict-key "پايىز"
```

#### Python Version
```bash
# Cyrillic to Arabic
python kazConvert.py --mode cyrillic --text "қазақша"

# Arabic to Cyrillic
python kazConvert.py --mode arabic --text "قازاقشا"

# Show dictionary
python kazConvert.py --action show

# Add word
python kazConvert.py --action add --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# Update word
python kazConvert.py --action update --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# Remove word
python kazConvert.py --action remove --dict-type arabic --dict-key "پايىز"
```

## Parameters

### 1.0 Mode Parameters
| Parameter | Description |
|-----------|-------------|
| `A` | Convert to Arabic script |
| `C` | Convert to Cyrillic script |
| `text` | Kazakh text to convert (wrap in quotes) |

### 2.0 Mode Parameters
| Parameter | Description |
|-----------|-------------|
| `-m, --mode` | Conversion mode: `arabic` (Arabic→Cyrillic) or `cyrillic` (Cyrillic→Arabic) |
| `-t, --text` | Text to convert |
| `-a, --action` | Action: `convert`, `add`, `remove`, `update`, `show` |
| `-d, --dict-type` | Dictionary type: `cyrillic` or `arabic` |
| `-k, --dict-key` | Dictionary key |
| `-v, --dict-value` | Dictionary value |
| `-h, --help` | Show help information |

## Examples

### Example 1: Greeting
```bash
# 1.0 mode (Node.js)
node cli.js A "Қалың қалай?"
# Output: قالىڭ قالاي؟

# 1.0 mode (Python)
python kazConvert.py A "Қалың қалай?"
# Output: قالىڭ قالاي؟

# 2.0 mode (Node.js)
node cli.js --mode cyrillic --text "Қалың қалай?"
# Output: قالىڭ قالاي؟

# 2.0 mode (Python)
python kazConvert.py --mode cyrillic --text "Қалың қалай?"
# Output: قالىڭ قالاي؟
```

### Example 2: Self Introduction
```bash
# 1.0 mode (Node.js)
node cli.js C "مەنىڭ اتىم ومەگا"
# Output: Менің атым Омега

# 1.0 mode (Python)
python kazConvert.py C "مەنىڭ اتىم ومەگا"
# Output: Менің атым Омега

# 2.0 mode (Node.js)
node cli.js --mode arabic --text "مەنىڭ اتىم ومەگا"
# Output: Менің атым Омега

# 2.0 mode (Python)
python kazConvert.py --mode arabic --text "مەنىڭ اتىم ومەگا"
# Output: Менің атым Омега
```

### Example 3: Multi-line Text
```bash
# Node.js
node cli.js A "Сәлем! Мен қазақпын. Алматыдан келдім."

# Python
python kazConvert.py A "Сәлем! Мен қазақпын. Алматыдан келдім."
```

## Windows PowerShell Tips

```powershell
# Method 1: Set environment variable (recommended)
$env:PYTHONIOENCODING="utf-8"; node cli.js A "сәлем"
$env:PYTHONIOENCODING="utf-8"; python kazConvert.py A "сәлем"

# Method 2: Change code page
chcp 65001; node cli.js A "сәлем"
chcp 65001; python kazConvert.py A "сәлем"
```

## Supported Special Characters

Handles all Kazakh-specific letters:
- **Cyrillic:** ә, і, ү, ө, ң, ғ, ұ, қ, һ
- **Arabic:** ە, ى, ۇ, و, ڭ, ع, ۇ, ق, ھ

## Technical Details

- **Character Mapping:** Complete Kazakh alphabet mapping table
- **Syntax Correction:** Automatic handling of special combinations (ю→يۋ, ё→يو, etc.)
- **Multi-line Support:** Batch conversion for paragraphs
- **Dictionary Management:** User-defined word mappings for improved accuracy
- **Error Handling:** Robust error handling for better reliability

## Files

### Node.js Implementation
- Main Script: `cli.js`

### Python Implementation
- Main Script: `kazConvert.py`

### Shared Files
- User Dictionary: `user.dic`
- Package Configuration: `package.json`
- Documentation: `README.md`
- Skill Definition: `SKILL.md`

## Dictionary Format

The user dictionary file (`user.dic`) uses a simple format:

```
[arabic]
word1 = replacement1
word2 = replacement2

[cyrillic]
word1 = replacement1
word2 = replacement2
```

## Related Skills

- `kazakh-image-gen` - Kazakh traditional pattern AI generation
- `edge-tts` - Kazakh text-to-speech
- `whisper-asr` - Kazakh speech recognition

---

*Author: 阿依丁·艾哈提*
*Version: 2.0.0*
*License: MIT*
