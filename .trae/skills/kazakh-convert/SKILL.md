---
name: "kazakh-convert"
description: "Converts Kazakh text between Cyrillic and Arabic scripts. Invoke when user needs to translate Kazakh text between different writing systems."
---

# Kazakh Convert Skill

## 技能信息

- **名称**: kazakh-convert
- **版本**: 2.0.0
- **描述**: 哈萨克文字转换工具，支持阿拉伯文和西里尔文之间的双向转换
- **作者**: 阿依丁·艾哈提
- **联系**: ayden_ahat@163.com
- **标签**: kazakh, language, converter, cyrillic, arabic, translation
- **图标**: 🇰🇿

## 功能介绍

该技能提供哈萨克语阿拉伯文和西里尔文之间的双向转换功能，支持特殊字符处理和用户词库管理。

### 核心功能

- ✅ 阿拉伯文转西里尔文
- ✅ 西里尔文转阿拉伯文
- ✅ 支持哈萨克语特殊字符
- ✅ 自动语法修正
- ✅ 用户词库管理

## 安装要求

- **环境**: Node.js 12.0.0 或更高版本
- **依赖**: 无（仅使用 Node.js 内置模块）

## 使用方法

### 命令格式

```bash
# 1.0 版本兼容模式（推荐）
node cli.js [A|C] "文本"

# 2.0 版本扩展模式
node cli.js [选项]
```

### 参数说明

#### 1.0 版本兼容模式
- `A`: 转换为阿拉伯文
- `C`: 转换为西里尔文
- `文本`: 要转换的哈萨克语文本（用引号包裹）

#### 2.0 版本扩展模式
- `-m, --mode`: 转换模式（arabic 或 cyrillic）
- `-t, --text`: 要转换的文本
- `-a, --action`: 动作（convert, add, remove, update, show）
- `-d, --dict-type`: 词库类型（cyrillic 或 arabic）
- `-k, --dict-key`: 词库键
- `-v, --dict-value`: 词库值
- `-h, --help`: 显示帮助信息

### 使用示例

#### 基本转换
```bash
# 西里尔文转阿拉伯文
node cli.js A "сәлем"

# 阿拉伯文转西里尔文
node cli.js C "قالايسىز؟"
```

#### 词库管理
```bash
# 显示词库
node cli.js --action show

# 添加词语
node cli.js --action add --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# 更新词语
node cli.js --action update --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"

# 删除词语
node cli.js --action remove --dict-type arabic --dict-key "پايىز"
```

## 支持的特殊字符

- **西里尔文**: ә, і, ү, ө, ң, ғ, ұ, қ, һ
- **阿拉伯文**: ە, ى, ۇ, و, ڭ, ع, ۇ, ق, ھ

## 词库格式

用户词库文件 `user.dic` 使用简单的格式：

```
[arabic]
word1 = replacement1
word2 = replacement2

[cyrillic]
word1 = replacement1
word2 = replacement2
```

## 技术实现

- **字符映射**: 完整的哈萨克语字母映射表
- **语法修正**: 自动处理特殊组合（如 ю→يۋ, ё→يو 等）
- **多行支持**: 批量转换段落
- **词库管理**: 用户定义的词语映射，提高转换准确性
- **错误处理**: 健壮的错误处理机制

## 相关技能

- `kazakh-image-gen` - 哈萨克传统图案 AI 生成
- `edge-tts` - 哈萨克语文本转语音
- `whisper-asr` - 哈萨克语语音识别

## 许可证

MIT
