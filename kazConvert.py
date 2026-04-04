#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
哈萨克文字转换工具 - Python版本 2.0
支持阿拉伯文和西里尔文之间的转换
支持用户词典管理
与1.0版本兼容
"""

import os
import re
import sys

# 确保在Windows环境中正确处理Unicode输出
if os.name == 'nt':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

# 字符映射表
char_maps = {
    # 阿拉伯文字符映射表
    'arabic_char_map': {
        # 小写字母映射
        'q': 'چ', 'w': 'ۋ', 'e': 'ء', 'r': 'ر', 't': 'ت', 'y': 'ي', 'u': 'ۇ', 'i': 'ڭ', 'o': 'و', 'p': 'پ',
        '[': ']', ']': '[', 'a': 'ھ', 's': 'س', 'd': 'د', 'f': 'ا', 'g': 'ە', 'h': 'ى', 'j': 'ق',
        'k': 'ك', 'l': 'ل', ';': '؛', "'": "'", 'z': 'ز', 'x': 'ش', 'c': 'ع', 'v': 'ۆ', 'b': 'ب', 'n': 'ن',
        'm': 'م', ',': '،',
        # 大写字母映射
        'Q': 'چ', 'W': 'ۋ', 'E': 'ء', 'R': 'ر', 'T': 'ت', 'Y': 'ي', 'U': 'ٷ', 'I': 'ڭ', 'O': 'ٶ', 'P': 'پ',
        '{': '}', '}': '{', 'A': 'ٵ', 'S': 'س', 'D': 'د', 'F': 'ف', 'G': 'گ', 'H': 'ح', 'J': 'ج',
        'K': 'ك', 'L': 'ل', ':': ':', '"': '"', 'Z': 'ز', 'X': 'ع', 'C': 'ۆ', 'V': 'ب', 'B': 'ن', 'N': 'م',
        'M': 'م', '<': '»', '>': '«', '?': '؟'
    },

    # 西里尔文字符映射表
    'cyrillic_char_map': {
        # 小写字母映射
        'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г', 'i': 'ш', 'o': 'щ', 'p': 'з',
        '[': 'х', ']': 'ъ', 'a': 'ф', 's': 'ы', 'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о',
        'k': 'л', 'l': 'д', ';': 'ж', "'": 'э', 'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и', 'n': 'т',
        'm': 'ь', ',': 'б', '.': 'ю', '/': 'ё',
        # 大写字母映射
        'Q': 'Й', 'W': 'Ц', 'E': 'У', 'R': 'К', 'T': 'Е', 'Y': 'Н', 'U': 'Г', 'I': 'Ш', 'O': 'Щ', 'P': 'З',
        '{': 'Х', '}': 'Ъ', 'A': 'Ф', 'S': 'Ы', 'D': 'В', 'F': 'А', 'G': 'П', 'H': 'Р', 'J': 'О',
        'K': 'Л', 'L': 'Д', ':': 'Ж', '"': 'Э', 'Z': 'Я', 'X': 'Ч', 'C': 'С', 'V': 'М', 'B': 'И', 'N': 'Т',
        'M': 'Ь', '<': 'Б', '>': 'ю',
        # 特殊字符映射
        '2': 'ә', '@': 'Ә', '3': 'і', '#': 'І', '4': 'ң', '$': 'Ң', '5': 'ғ', '%': 'Ғ',
        '6': ',', '^': ':', '7': '.', '&': ';', '8': 'ү', '*': 'Ү', '9': 'ұ', '(': 'Ұ',
        '0': 'қ', ')': 'Қ', '-': 'ө', '_': 'Ө', '=': 'һ', '+': 'Һ'
    },

    # 西里尔文到阿拉伯文的映射表
    'cyrillic_to_arabic_map': {
        # 符合字映射表
        'ю': 'يۋ', 'ё': 'يو', 'щ': 'شش', 'ц': 'تس', 'я': 'يا', 'ә': 'ءا', 'і': 'ءى', 'ү': 'ءۇ', 'ө': 'ءو',
        # 基本字符映射
        'й': 'ي', 'у': 'ۋ', 'к': 'ك', 'е': 'ە', 'н': 'ن', 'г': 'گ', 'ш': 'ش', 'з': 'ز',
        'х': 'ح', 'ф': 'ف', 'ы': 'ى', 'в': 'ۆ', 'а': 'ا', 'п': 'پ', 'р': 'ر', 'о': 'و',
        'л': 'ل', 'д': 'د', 'ж': 'ج', 'э': 'ە', 'ч': 'چ', 'с': 'س', 'м': 'م', 'и': 'ي', 'т': 'ت',
        'ь': '', 'б': 'ب', 'ң': 'ڭ', 'ғ': 'ع', 'ұ': 'ۇ', 'қ': 'ق', 'һ': 'ھ',
        # 特殊字符映射
        ';': '؛', ',': '،', '?': '؟',
    },

    # 阿拉伯文到西里尔文的映射表
    'arabic_to_cyrillic_map': {}
}

# 创建阿拉伯文到西里尔文的反向映射表
for cyrillic, arabic in char_maps['cyrillic_to_arabic_map'].items():
    if arabic != '':
        char_maps['arabic_to_cyrillic_map'][arabic] = cyrillic

# 用户词库
user_dict = {
    'cyrillic': {},
    'arabic': {}
}

# 词库文件路径
dict_file_path = os.path.join(os.path.dirname(__file__), 'user.dic')


def load_user_dict():
    """
    加载用户词库
    """
    try:
        if os.path.exists(dict_file_path):
            with open(dict_file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                lines = content.split('\n')
                current_section = None

                for line in lines:
                    line = line.strip()
                    if line.startswith('[') and line.endswith(']'):
                        current_section = line[1:-1]
                    elif current_section and '=' in line:
                        key, value = line.split('=', 1)
                        key = key.strip()
                        value = value.strip()
                        if key and value:
                            user_dict[current_section][key] = value
    except Exception as e:
        print(f'加载词库时出错: {e}', file=sys.stderr)


def save_user_dict():
    """
    保存用户词库
    """
    try:
        content = ''

        # 保存阿拉伯文词库
        content += '[arabic]\n'
        for key, value in user_dict['arabic'].items():
            content += f'{key} = {value}\n'
        content += '\n'

        # 保存西里尔文词库
        content += '[cyrillic]\n'
        for key, value in user_dict['cyrillic'].items():
            content += f'{key} = {value}\n'

        with open(dict_file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    except Exception as e:
        print(f'保存词库时出错: {e}', file=sys.stderr)
        return False


def apply_user_dict(text, mode):
    """
    应用用户词库修正
    :param text: 转换后的文本
    :param mode: 当前模式 ('arabic' 或 'cyrillic')
    :return: 修正后的文本
    """
    if not text or not isinstance(text, str):
        return text
    
    # 根据模式选择对应的词库
    # arabic模式（阿拉伯文转西里尔文）：使用cyrillic词库修正西里尔文
    # cyrillic模式（西里尔文转阿拉伯文）：使用arabic词库修正阿拉伯文
    dict_to_use = user_dict['arabic'] if mode == 'cyrillic' else user_dict['cyrillic']
    
    # 按照长度排序，优先替换较长的词语
    words = sorted(dict_to_use.keys(), key=len, reverse=True)
    
    result = text
    
    for word in words:
        replacement = dict_to_use[word]
        
        # 使用正则表达式进行全局替换
        escaped_word = re.escape(word)
        result = re.sub(escaped_word, replacement, result)
    
    return result


def convert_cyrillic_to_arabic(text):
    """
    西里尔文转阿拉伯文
    :param text: 西里尔文文本
    :return: 阿拉伯文文本
    """
    try:
        if not isinstance(text, str):
            raise ValueError('输入必须是字符串')

        text = text.lower()
        result = ''
        i = 0

        while i < len(text):
            found_match = False
            char = text[i]
            
            if char in char_maps['cyrillic_to_arabic_map']:
                result += char_maps['cyrillic_to_arabic_map'][char]
                found_match = True

            if not found_match:
                result += char

            i += 1

        return result
    except Exception as e:
        print(f'西里尔文转阿拉伯文时出错: {e}', file=sys.stderr)
        return text


def convert_arabic_to_cyrillic(text):
    """
    阿拉伯文转西里尔文
    :param text: 阿拉伯文文本
    :return: 西里尔文文本
    """
    try:
        if not isinstance(text, str):
            raise ValueError('输入必须是字符串')

        result = text
        arabic_chars = sorted(char_maps['arabic_to_cyrillic_map'].keys(), key=len, reverse=True)

        for arabic_char in arabic_chars:
            try:
                escaped_char = re.escape(arabic_char)
                result = re.sub(escaped_char, char_maps['arabic_to_cyrillic_map'][arabic_char], result)
            except Exception as regex_error:
                print(f'正则表达式错误，跳过字符: {arabic_char} {regex_error}', file=sys.stderr)
                continue

        return result
    except Exception as e:
        print(f'阿拉伯文转西里尔时出错: {e}', file=sys.stderr)
        return text


def cyrillic_grammar(text):
    """
    西里尔文语法处理
    :param text: 西里尔文文本
    :return: 处理后的文本
    """
    try:
        if not isinstance(text, str):
            raise ValueError('输入必须是字符串')

        lines = text.split('\n')

        processed_lines = []
        for line in lines:
            words = line.split()

            processed_words = []
            for word in words:
                if 'к' in word or 'г' in word or 'э' in word or 'ء' in word:
                    new_word = ''
                    for char in word:
                        if char == 'а':
                            new_word += 'ә'
                        elif char == 'о':
                            new_word += 'ө'
                        elif char == 'ұ':
                            new_word += 'ү'
                        elif char == 'ы':
                            new_word += 'і'
                        else:
                            new_word += char
                    word = new_word

                word = word.replace('ء', '')
                word = word.replace('Ь', '')
                processed_words.append(word)

            processed_lines.append(' '.join(processed_words))

        return '\n'.join(processed_lines)
    except Exception as e:
        print(f'西里尔文语法处理时出错: {e}', file=sys.stderr)
        return text


def arabic_grammar(text):
    """
    阿拉伯文语法处理
    :param text: 阿拉伯文文本
    :return: 处理后的文本
    """
    try:
        if not isinstance(text, str):
            raise ValueError('输入必须是字符串')

        lines = text.split('\n')

        processed_lines = []
        for line in lines:
            words = line.split()

            processed_words = []
            for word in words:
                if 'ء' in word:
                    if 'ك' in word or 'گ' in word or 'ە' in word:
                        word = word.replace('ء', '')
                    else:
                        if len(word) > 2:
                            word = 'ء' + word.replace('ء', '')
                            first_two = word[:2]
                            rest = word[2:].replace('ء', '')
                            word = first_two + rest

                processed_words.append(word)

            processed_lines.append(' '.join(processed_words))

        return '\n'.join(processed_lines)
    except Exception as e:
        print(f'阿拉伯文语法处理时出错: {e}', file=sys.stderr)
        return text


def convert_text(text, mode):
    """
    根据模式转换文本
    :param text: 输入文本
    :param mode: 模式 ('arabic' 或 'cyrillic')
    :return: 转换后的文本
    """
    if mode == 'cyrillic':
        result = convert_cyrillic_to_arabic(text)
        result = arabic_grammar(result)
        # 应用用户词库修正
        result = apply_user_dict(result, mode)
        return result
    else:
        result = convert_arabic_to_cyrillic(text)
        result = cyrillic_grammar(result)
        # 应用用户词库修正
        result = apply_user_dict(result, mode)
        return result


def add_word(type_, key, value):
    """
    添加词语到词库
    :param type_: 词库类型 ('cyrillic' 或 'arabic')
    :param key: 键
    :param value: 值
    :return: 是否成功
    """
    if type_ not in ['cyrillic', 'arabic']:
        print('无效的词库类型', file=sys.stderr)
        return False

    if not key or not value:
        print('键和值不能为空', file=sys.stderr)
        return False

    user_dict[type_][key] = value
    return save_user_dict()


def remove_word(type_, key):
    """
    删除词库中的词语
    :param type_: 词库类型 ('cyrillic' 或 'arabic')
    :param key: 键
    :return: 是否成功
    """
    if type_ not in ['cyrillic', 'arabic']:
        print('无效的词库类型', file=sys.stderr)
        return False

    if not key:
        print('键不能为空', file=sys.stderr)
        return False

    if key in user_dict[type_]:
        del user_dict[type_][key]
        return save_user_dict()
    else:
        print('词语不存在', file=sys.stderr)
        return False


def update_word(type_, key, value):
    """
    更新词库中的词语
    :param type_: 词库类型 ('cyrillic' 或 'arabic')
    :param key: 键
    :param value: 新值
    :return: 是否成功
    """
    if type_ not in ['cyrillic', 'arabic']:
        print('无效的词库类型', file=sys.stderr)
        return False

    if not key or not value:
        print('键和值不能为空', file=sys.stderr)
        return False

    if key in user_dict[type_]:
        user_dict[type_][key] = value
        return save_user_dict()
    else:
        print('词语不存在', file=sys.stderr)
        return False


def show_dict():
    """
    显示词库内容
    """
    print('=== 用户词库 ===')
    
    print('\n[阿拉伯文词库]')
    if not user_dict['arabic']:
        print('  空')
    else:
        for key, value in user_dict['arabic'].items():
            print(f'  {key} = {value}')
    
    print('\n[西里尔文词库]')
    if not user_dict['cyrillic']:
        print('  空')
    else:
        for key, value in user_dict['cyrillic'].items():
            print(f'  {key} = {value}')


def parse_args():
    """
    命令行参数解析
    :return: 解析后的参数
    """
    args = sys.argv[1:]
    options = {
        'mode': 'arabic',  # 默认模式：阿拉伯文
        'text': '',
        'action': 'convert',  # 默认动作：转换
        'dict_type': '',
        'dict_key': '',
        'dict_value': ''
    }

    # 检查是否为1.0版本的参数格式
    if len(args) >= 2 and args[0] in ['A', 'C']:
        # 1.0版本格式：python kazConvert.py A "сәлем" 或 python kazConvert.py C "قالايسىز؟"
        options['mode'] = 'cyrillic' if args[0] == 'A' else 'arabic'
        options['text'] = ' '.join(args[1:])
        options['action'] = 'convert'
        return options

    # 2.0版本的长参数格式
    i = 0
    while i < len(args):
        arg = args[i]
        
        if arg in ['-m', '--mode']:
            if i + 1 < len(args):
                options['mode'] = args[i + 1]
                i += 2
            else:
                print('缺少模式参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-t', '--text']:
            if i + 1 < len(args):
                options['text'] = args[i + 1]
                i += 2
            else:
                print('缺少文本参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-a', '--action']:
            if i + 1 < len(args):
                options['action'] = args[i + 1]
                i += 2
            else:
                print('缺少动作参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-d', '--dict-type']:
            if i + 1 < len(args):
                options['dict_type'] = args[i + 1]
                i += 2
            else:
                print('缺少词库类型参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-k', '--dict-key']:
            if i + 1 < len(args):
                options['dict_key'] = args[i + 1]
                i += 2
            else:
                print('缺少词库键参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-v', '--dict-value']:
            if i + 1 < len(args):
                options['dict_value'] = args[i + 1]
                i += 2
            else:
                print('缺少词库值参数', file=sys.stderr)
                sys.exit(1)
        elif arg in ['-h', '--help']:
            show_help()
            sys.exit(0)
        else:
            print(f'未知参数: {arg}', file=sys.stderr)
            show_help()
            sys.exit(1)

    return options


def show_help():
    """
    显示帮助信息
    """
    print('哈萨克文字转换工具 - Python版本 2.0')
    print('支持阿拉伯文和西里尔文之间的双向转换')
    print('')
    print('=== 1.0版本兼容模式 ===')
    print('用法: python kazConvert.py [A|C] "文本"')
    print('')
    print('参数:')
    print('  A    转换为阿拉伯文')
    print('  C    转换为西里尔文')
    print('  文本 要转换的哈萨克语文本（用引号包裹）')
    print('')
    print('1.0版本示例:')
    print('  西里尔文转阿拉伯文: python kazConvert.py A "сәлем"')
    print('  阿拉伯文转西里尔文: python kazConvert.py C "قالايسىز؟"')
    print('')
    print('=== 2.0版本扩展模式 ===')
    print('用法: python kazConvert.py [选项]')
    print('')
    print('选项:')
    print('  -m, --mode <mode>          转换模式: arabic (阿拉伯文→西里尔文) 或 cyrillic (西里尔文→阿拉伯文)')
    print('  -t, --text <text>          要转换的文本')
    print('  -a, --action <action>      动作: convert (转换), add (添加词语), remove (删除词语), update (更新词语), show (显示词库)')
    print('  -d, --dict-type <type>     词库类型: cyrillic (西里尔文) 或 arabic (阿拉伯文)')
    print('  -k, --dict-key <key>       词库键')
    print('  -v, --dict-value <value>   词库值')
    print('  -h, --help                 显示帮助信息')
    print('')
    print('2.0版本示例:')
    print('  转换文本: python kazConvert.py --mode arabic --text "مرحبا"')
    print('  添加词语: python kazConvert.py --action add --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"')
    print('  删除词语: python kazConvert.py --action remove --dict-type arabic --dict-key "پايىز"')
    print('  更新词语: python kazConvert.py --action update --dict-type cyrillic --dict-key "көмсөмөл" --dict-value "комсомол"')
    print('  显示词库: python kazConvert.py --action show')


def main():
    """
    主函数
    """
    # 加载用户词库
    load_user_dict()

    # 解析命令行参数
    options = parse_args()

    if options['action'] == 'convert':
        if not options['text']:
            print('转换动作需要提供文本参数', file=sys.stderr)
            show_help()
            sys.exit(1)
        result = convert_text(options['text'], options['mode'])
        print('转换结果:')
        print(result)
    elif options['action'] == 'add':
        if not options['dict_type'] or not options['dict_key'] or not options['dict_value']:
            print('添加词语动作需要提供词库类型、键和值', file=sys.stderr)
            show_help()
            sys.exit(1)
        if add_word(options['dict_type'], options['dict_key'], options['dict_value']):
            print('词语添加成功')
        else:
            print('词语添加失败')
    elif options['action'] == 'remove':
        if not options['dict_type'] or not options['dict_key']:
            print('删除词语动作需要提供词库类型和键', file=sys.stderr)
            show_help()
            sys.exit(1)
        if remove_word(options['dict_type'], options['dict_key']):
            print('词语删除成功')
        else:
            print('词语删除失败')
    elif options['action'] == 'update':
        if not options['dict_type'] or not options['dict_key'] or not options['dict_value']:
            print('更新词语动作需要提供词库类型、键和值', file=sys.stderr)
            show_help()
            sys.exit(1)
        if update_word(options['dict_type'], options['dict_key'], options['dict_value']):
            print('词语更新成功')
        else:
            print('词语更新失败')
    elif options['action'] == 'show':
        show_dict()
    else:
        print(f'未知动作: {options["action"]}', file=sys.stderr)
        show_help()
        sys.exit(1)


if __name__ == '__main__':
    main()
